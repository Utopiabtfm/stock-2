import yfinance as yf
import pandas as pd
from typing import List, Optional, Dict, Any
import requests
from datetime import datetime, timedelta
import json

class StockService:
    """주식 데이터 서비스"""
    
    def search_stocks(self, query: str) -> List[Dict[str, Any]]:
        """주식 검색"""
        try:
            # 간단한 검색 구현 (실제로는 더 정교한 검색 API 사용)
            # 여기서는 샘플 데이터 반환
            sample_stocks = [
                {"symbol": "AAPL", "name": "Apple Inc.", "exchange": "NASDAQ"},
                {"symbol": "GOOGL", "name": "Alphabet Inc.", "exchange": "NASDAQ"},
                {"symbol": "MSFT", "name": "Microsoft Corporation", "exchange": "NASDAQ"},
                {"symbol": "TSLA", "name": "Tesla Inc.", "exchange": "NASDAQ"},
                {"symbol": "AMZN", "name": "Amazon.com Inc.", "exchange": "NASDAQ"},
            ]
            
            # 쿼리로 필터링
            filtered = [stock for stock in sample_stocks 
                       if query.lower() in stock["symbol"].lower() or 
                          query.lower() in stock["name"].lower()]
            
            return filtered[:10]  # 최대 10개 반환
            
        except Exception as e:
            print(f"Error searching stocks: {e}")
            return []
    
    def get_stock_quote(self, symbol: str) -> Optional[Dict[str, Any]]:
        """주식 현재가 조회"""
        try:
            ticker = yf.Ticker(symbol)
            info = ticker.info
            
            # 현재가 정보 추출
            current_price = info.get('currentPrice', info.get('regularMarketPrice', 0))
            previous_close = info.get('previousClose', current_price)
            change = current_price - previous_close
            change_percent = (change / previous_close) * 100 if previous_close > 0 else 0
            
            return {
                "symbol": symbol,
                "current_price": round(current_price, 2),
                "change": round(change, 2),
                "change_percent": round(change_percent, 2),
                "volume": info.get('volume', 0),
                "market_cap": info.get('marketCap'),
                "high_52w": info.get('fiftyTwoWeekHigh'),
                "low_52w": info.get('fiftyTwoWeekLow'),
                "name": info.get('longName', symbol)
            }
            
        except Exception as e:
            print(f"Error getting stock quote for {symbol}: {e}")
            return None
    
    def get_stock_history(self, symbol: str, period: str = "1mo") -> List[Dict[str, Any]]:
        """주식 히스토리 조회"""
        try:
            ticker = yf.Ticker(symbol)
            hist = ticker.history(period=period)
            
            history = []
            for date, row in hist.iterrows():
                history.append({
                    "symbol": symbol,
                    "date": date.strftime("%Y-%m-%d"),
                    "open": round(row['Open'], 2),
                    "high": round(row['High'], 2),
                    "low": round(row['Low'], 2),
                    "close": round(row['Close'], 2),
                    "volume": int(row['Volume'])
                })
            
            return history
            
        except Exception as e:
            print(f"Error getting stock history for {symbol}: {e}")
            return []

class NewsService:
    """뉴스 서비스"""
    
    def get_news(self, symbol: Optional[str] = None, limit: int = 20) -> List[Dict[str, Any]]:
        """뉴스 조회"""
        try:
            # 실제로는 뉴스 API를 사용해야 함 (예: NewsAPI, Alpha Vantage 등)
            # 여기서는 샘플 뉴스 데이터 반환
            sample_news = [
                {
                    "id": 1,
                    "title": "주식 시장이 상승세를 보이고 있습니다",
                    "content": "최근 주식 시장이 긍정적인 신호를 보이고 있으며...",
                    "source": "Financial News",
                    "url": "https://example.com/news/1",
                    "published_at": datetime.now() - timedelta(hours=2),
                    "symbol": symbol,
                    "sentiment": "positive"
                },
                {
                    "id": 2,
                    "title": "기술주들이 주목받고 있습니다",
                    "content": "AI와 관련된 기술주들이 투자자들의 관심을 받고...",
                    "source": "Tech News",
                    "url": "https://example.com/news/2",
                    "published_at": datetime.now() - timedelta(hours=4),
                    "symbol": symbol,
                    "sentiment": "neutral"
                },
                {
                    "id": 3,
                    "title": "경제 지표가 예상보다 좋지 않습니다",
                    "content": "최근 발표된 경제 지표가 시장 예상보다 낮은 수치를...",
                    "source": "Economic Times",
                    "url": "https://example.com/news/3",
                    "published_at": datetime.now() - timedelta(hours=6),
                    "symbol": symbol,
                    "sentiment": "negative"
                }
            ]
            
            # 심볼이 지정된 경우 필터링
            if symbol:
                sample_news = [news for news in sample_news if news["symbol"] == symbol]
            
            return sample_news[:limit]
            
        except Exception as e:
            print(f"Error getting news: {e}")
            return []
