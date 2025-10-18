import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000';

// Axios 인스턴스 생성
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// 요청 인터셉터 - 토큰 자동 추가
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('access_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// 응답 인터셉터 - 에러 처리
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // 토큰 만료시 로그아웃
      localStorage.removeItem('access_token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// API 서비스 클래스
export class ApiService {
  // 인증 관련
  static async register(email: string, username: string, password: string) {
    const response = await api.post('/api/auth/register', {
      email,
      username,
      password,
    });
    return response.data;
  }

  static async login(email: string, password: string) {
    const response = await api.post('/api/auth/login', {
      email,
      password,
    });
    return response.data;
  }

  // 주식 관련
  static async searchStocks(query: string) {
    const response = await api.get(`/api/stocks/search?q=${encodeURIComponent(query)}`);
    return response.data;
  }

  static async getStockQuote(symbol: string) {
    const response = await api.get(`/api/stocks/${symbol}/quote`);
    return response.data;
  }

  static async getStockHistory(symbol: string, period: string = '1mo') {
    const response = await api.get(`/api/stocks/${symbol}/history?period=${period}`);
    return response.data;
  }

  // 포트폴리오 관련
  static async getPortfolio() {
    const response = await api.get('/api/portfolio');
    return response.data;
  }

  static async addToPortfolio(symbol: string, quantity: number, purchasePrice: number) {
    const response = await api.post('/api/portfolio', {
      symbol,
      quantity,
      purchase_price: purchasePrice,
    });
    return response.data;
  }

  static async removeFromPortfolio(portfolioId: number) {
    const response = await api.delete(`/api/portfolio/${portfolioId}`);
    return response.data;
  }

  // 뉴스 관련
  static async getNews(symbol?: string, limit: number = 20) {
    const params = new URLSearchParams();
    if (symbol) params.append('symbol', symbol);
    params.append('limit', limit.toString());
    
    const response = await api.get(`/api/news?${params.toString()}`);
    return response.data;
  }

  // 대시보드 관련
  static async getDashboardData() {
    const response = await api.get('/api/dashboard');
    return response.data;
  }
}

export default api;
