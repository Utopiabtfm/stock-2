import { useState, useEffect } from 'react';
import { ApiService } from '../services/api';

export interface StockQuote {
  symbol: string;
  current_price: number;
  change: number;
  change_percent: number;
  volume: number;
  market_cap?: number;
  high_52w?: number;
  low_52w?: number;
  name?: string;
}

export interface StockHistory {
  symbol: string;
  date: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export interface PortfolioItem {
  id: number;
  symbol: string;
  quantity: number;
  purchase_price: number;
  purchase_date: string;
}

export const useStocks = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const searchStocks = async (query: string) => {
    try {
      setLoading(true);
      setError(null);
      const stocks = await ApiService.searchStocks(query);
      return stocks;
    } catch (err) {
      setError('주식 검색 중 오류가 발생했습니다.');
      console.error('Search stocks error:', err);
      return [];
    } finally {
      setLoading(false);
    }
  };

  const getStockQuote = async (symbol: string): Promise<StockQuote | null> => {
    try {
      setLoading(true);
      setError(null);
      const quote = await ApiService.getStockQuote(symbol);
      return quote;
    } catch (err) {
      setError('주식 정보를 가져오는 중 오류가 발생했습니다.');
      console.error('Get stock quote error:', err);
      return null;
    } finally {
      setLoading(false);
    }
  };

  const getStockHistory = async (symbol: string, period: string = '1mo'): Promise<StockHistory[]> => {
    try {
      setLoading(true);
      setError(null);
      const history = await ApiService.getStockHistory(symbol, period);
      return history;
    } catch (err) {
      setError('주식 히스토리를 가져오는 중 오류가 발생했습니다.');
      console.error('Get stock history error:', err);
      return [];
    } finally {
      setLoading(false);
    }
  };

  return {
    searchStocks,
    getStockQuote,
    getStockHistory,
    loading,
    error,
  };
};

export const usePortfolio = () => {
  const [portfolio, setPortfolio] = useState<PortfolioItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchPortfolio = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await ApiService.getPortfolio();
      setPortfolio(data);
    } catch (err) {
      setError('포트폴리오를 가져오는 중 오류가 발생했습니다.');
      console.error('Fetch portfolio error:', err);
    } finally {
      setLoading(false);
    }
  };

  const addToPortfolio = async (symbol: string, quantity: number, purchasePrice: number) => {
    try {
      setLoading(true);
      setError(null);
      await ApiService.addToPortfolio(symbol, quantity, purchasePrice);
      await fetchPortfolio(); // 포트폴리오 새로고침
    } catch (err) {
      setError('포트폴리오에 추가하는 중 오류가 발생했습니다.');
      console.error('Add to portfolio error:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const removeFromPortfolio = async (portfolioId: number) => {
    try {
      setLoading(true);
      setError(null);
      await ApiService.removeFromPortfolio(portfolioId);
      await fetchPortfolio(); // 포트폴리오 새로고침
    } catch (err) {
      setError('포트폴리오에서 제거하는 중 오류가 발생했습니다.');
      console.error('Remove from portfolio error:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPortfolio();
  }, []);

  return {
    portfolio,
    fetchPortfolio,
    addToPortfolio,
    removeFromPortfolio,
    loading,
    error,
  };
};
