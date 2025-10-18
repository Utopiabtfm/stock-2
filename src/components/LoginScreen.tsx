import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { useAuth } from '../hooks/useAuth';

interface LoginScreenProps {
  onLogin: () => void;
  onSignup: () => void;
}

export function LoginScreen({ onLogin, onSignup }: LoginScreenProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();

  const handleLogin = async () => {
    try {
      setError('');
      await login(email, password);
      onLogin();
    } catch (err) {
      setError('로그인에 실패했습니다. 이메일과 비밀번호를 확인해주세요.');
    }
  };

  return (
    <div className="min-h-screen bg-black text-white p-6 flex flex-col">
      <div className="flex-1 flex flex-col justify-center max-w-sm mx-auto w-full">
        {/* Logo */}
        <div className="mb-12 text-center">
          <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 flex items-center justify-center shadow-lg shadow-blue-500/30">
            <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M8 28L16 18L24 22L32 12" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M32 12V18M32 12H26" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <h1 className="text-3xl mb-2 tracking-tight">Stock Trend</h1>
          <p className="text-sm text-zinc-500">빅데이터 기반 마켓 인사이트</p>
        </div>

        {/* Form */}
        <div className="space-y-4 mb-6">
          <div className="bg-zinc-900 rounded-xl p-4">
            <label className="block text-sm text-zinc-400 mb-2">아이디</label>
            <input
              type="text"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-transparent border-none outline-none text-white"
              placeholder="아이디를 입력하세요"
            />
          </div>
          
          <div className="bg-zinc-900 rounded-xl p-4">
            <label className="block text-sm text-zinc-400 mb-2">비밀번호</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-transparent border-none outline-none text-white"
              placeholder="비밀번호를 입력하세요"
            />
          </div>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-900/20 border border-red-500/30 rounded-xl text-red-400 text-sm">
            {error}
          </div>
        )}

        <Button 
          onClick={handleLogin}
          className="w-full bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white rounded-xl py-6 mb-4 shadow-lg shadow-blue-500/30"
        >
          로그인
        </Button>

        <div className="text-center">
          <button 
            onClick={onSignup}
            className="text-sm text-zinc-400 hover:text-white"
          >
            회원가입이 <span className="text-blue-500">필요하신가요?</span>
          </button>
          <div className="mt-2">
            <button className="text-sm text-zinc-400 hover:text-white">
              아이디찾기
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
