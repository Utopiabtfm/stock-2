from pydantic import BaseModel, EmailStr
from typing import Optional, List
from datetime import datetime

# 사용자 관련 스키마
class UserBase(BaseModel):
    email: EmailStr
    username: str

class UserCreate(UserBase):
    password: str

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class UserResponse(UserBase):
    id: int
    created_at: datetime
    
    class Config:
        from_attributes = True

# 주식 관련 스키마
class StockBase(BaseModel):
    symbol: str
    name: str
    exchange: Optional[str] = None
    sector: Optional[str] = None
    market_cap: Optional[float] = None

class StockCreate(StockBase):
    pass

class StockResponse(StockBase):
    id: int
    created_at: datetime
    
    class Config:
        from_attributes = True

# 포트폴리오 관련 스키마
class PortfolioBase(BaseModel):
    symbol: str
    quantity: float
    purchase_price: float

class PortfolioCreate(PortfolioBase):
    pass

class PortfolioResponse(PortfolioBase):
    id: int
    user_id: int
    purchase_date: datetime
    
    class Config:
        from_attributes = True

# 뉴스 관련 스키마
class NewsResponse(BaseModel):
    id: int
    title: str
    content: Optional[str] = None
    source: Optional[str] = None
    url: Optional[str] = None
    published_at: Optional[datetime] = None
    symbol: Optional[str] = None
    sentiment: Optional[str] = None
    created_at: datetime
    
    class Config:
        from_attributes = True

# 인증 관련 스키마
class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    email: Optional[str] = None

# 주식 시세 관련 스키마
class StockQuote(BaseModel):
    symbol: str
    current_price: float
    change: float
    change_percent: float
    volume: int
    market_cap: Optional[float] = None
    high_52w: Optional[float] = None
    low_52w: Optional[float] = None

class StockHistory(BaseModel):
    symbol: str
    date: str
    open: float
    high: float
    low: float
    close: float
    volume: int
