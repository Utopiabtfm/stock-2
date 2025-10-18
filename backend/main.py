from fastapi import FastAPI, HTTPException, Depends, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from sqlalchemy.orm import Session
import uvicorn
from typing import List, Optional
import os
from dotenv import load_dotenv

from database import get_db, engine, Base
from models import User, Stock, Portfolio, News
from schemas import (
    UserCreate, UserLogin, UserResponse,
    StockCreate, StockResponse,
    PortfolioCreate, PortfolioResponse,
    NewsResponse, Token
)
from auth import create_access_token, verify_token, get_password_hash, verify_password
from services import StockService, NewsService

load_dotenv()

# 데이터베이스 테이블 생성
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Stock Trend API",
    description="주식 트렌드 분석을 위한 API",
    version="1.0.0"
)

# CORS 설정
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

security = HTTPBearer()

# 의존성
def get_current_user(credentials: HTTPAuthorizationCredentials = Depends(security), db: Session = Depends(get_db)):
    token = credentials.credentials
    payload = verify_token(token)
    if payload is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid authentication credentials",
            headers={"WWW-Authenticate": "Bearer"},
        )
    user = db.query(User).filter(User.id == payload.get("sub")).first()
    if user is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="User not found"
        )
    return user

# 인증 관련 엔드포인트
@app.post("/api/auth/register", response_model=UserResponse)
def register(user: UserCreate, db: Session = Depends(get_db)):
    # 이메일 중복 확인
    if db.query(User).filter(User.email == user.email).first():
        raise HTTPException(
            status_code=400,
            detail="Email already registered"
        )
    
    # 사용자 생성
    hashed_password = get_password_hash(user.password)
    db_user = User(
        email=user.email,
        username=user.username,
        hashed_password=hashed_password
    )
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    
    return db_user

@app.post("/api/auth/login", response_model=Token)
def login(user: UserLogin, db: Session = Depends(get_db)):
    # 사용자 인증
    db_user = db.query(User).filter(User.email == user.email).first()
    if not db_user or not verify_password(user.password, db_user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    # JWT 토큰 생성
    access_token = create_access_token(data={"sub": str(db_user.id)})
    return {"access_token": access_token, "token_type": "bearer"}

# 주식 관련 엔드포인트
@app.get("/api/stocks/search")
def search_stocks(q: str, db: Session = Depends(get_db)):
    """주식 검색"""
    stock_service = StockService()
    return stock_service.search_stocks(q)

@app.get("/api/stocks/{symbol}/quote")
def get_stock_quote(symbol: str, db: Session = Depends(get_db)):
    """주식 현재가 조회"""
    stock_service = StockService()
    return stock_service.get_stock_quote(symbol)

@app.get("/api/stocks/{symbol}/history")
def get_stock_history(symbol: str, period: str = "1mo", db: Session = Depends(get_db)):
    """주식 히스토리 조회"""
    stock_service = StockService()
    return stock_service.get_stock_history(symbol, period)

# 포트폴리오 관련 엔드포인트
@app.get("/api/portfolio", response_model=List[PortfolioResponse])
def get_portfolio(current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    """사용자 포트폴리오 조회"""
    portfolios = db.query(Portfolio).filter(Portfolio.user_id == current_user.id).all()
    return portfolios

@app.post("/api/portfolio", response_model=PortfolioResponse)
def add_to_portfolio(
    portfolio: PortfolioCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """포트폴리오에 주식 추가"""
    # 기존 포트폴리오 확인
    existing = db.query(Portfolio).filter(
        Portfolio.user_id == current_user.id,
        Portfolio.symbol == portfolio.symbol
    ).first()
    
    if existing:
        existing.quantity += portfolio.quantity
        db.commit()
        db.refresh(existing)
        return existing
    
    # 새 포트폴리오 항목 생성
    db_portfolio = Portfolio(
        user_id=current_user.id,
        symbol=portfolio.symbol,
        quantity=portfolio.quantity,
        purchase_price=portfolio.purchase_price
    )
    db.add(db_portfolio)
    db.commit()
    db.refresh(db_portfolio)
    
    return db_portfolio

@app.delete("/api/portfolio/{portfolio_id}")
def remove_from_portfolio(
    portfolio_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """포트폴리오에서 주식 제거"""
    portfolio = db.query(Portfolio).filter(
        Portfolio.id == portfolio_id,
        Portfolio.user_id == current_user.id
    ).first()
    
    if not portfolio:
        raise HTTPException(status_code=404, detail="Portfolio item not found")
    
    db.delete(portfolio)
    db.commit()
    
    return {"message": "Portfolio item removed successfully"}

# 뉴스 관련 엔드포인트
@app.get("/api/news", response_model=List[NewsResponse])
def get_news(symbol: Optional[str] = None, limit: int = 20, db: Session = Depends(get_db)):
    """뉴스 조회"""
    news_service = NewsService()
    return news_service.get_news(symbol, limit)

# 대시보드 데이터
@app.get("/api/dashboard")
def get_dashboard_data(current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    """대시보드 데이터 조회"""
    # 포트폴리오 요약
    portfolios = db.query(Portfolio).filter(Portfolio.user_id == current_user.id).all()
    
    # 포트폴리오 총 가치 계산
    total_value = 0
    stock_service = StockService()
    
    for portfolio in portfolios:
        quote = stock_service.get_stock_quote(portfolio.symbol)
        if quote:
            current_price = quote.get('current_price', 0)
            total_value += current_price * portfolio.quantity
    
    return {
        "total_portfolio_value": total_value,
        "portfolio_count": len(portfolios),
        "portfolios": portfolios
    }

@app.get("/")
def root():
    return {"message": "Stock Trend API is running!"}

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
