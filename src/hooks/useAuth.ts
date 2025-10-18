import { useState, useEffect, createContext, useContext, ReactNode } from 'react';
import { ApiService } from '../services/api';

interface User {
  id: number;
  email: string;
  username: string;
  created_at: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, username: string, password: string) => Promise<void>;
  logout: () => void;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 페이지 로드시 토큰 확인
    const token = localStorage.getItem('access_token');
    if (token) {
      // 토큰이 있으면 사용자 정보를 가져오거나 검증
      // 여기서는 간단히 토큰이 있으면 로그인된 것으로 처리
      setUser({ id: 1, email: 'user@example.com', username: 'user', created_at: new Date().toISOString() });
    }
    setLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    try {
      const response = await ApiService.login(email, password);
      localStorage.setItem('access_token', response.access_token);
      setUser({ id: 1, email, username: 'user', created_at: new Date().toISOString() });
    } catch (error) {
      console.error('Login failed:', error);
      throw error;
    }
  };

  const register = async (email: string, username: string, password: string) => {
    try {
      await ApiService.register(email, username, password);
      // 회원가입 후 자동 로그인
      await login(email, password);
    } catch (error) {
      console.error('Registration failed:', error);
      throw error;
    }
  };

  const logout = () => {
    localStorage.removeItem('access_token');
    setUser(null);
  };

  const value = {
    user,
    login,
    register,
    logout,
    loading,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
