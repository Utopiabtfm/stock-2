import { useState } from 'react';
import { Button } from './ui/button';
import { ArrowLeft } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

interface SignupScreenProps {
  onBack: () => void;
  onSignup: () => void;
}

export function SignupScreen({ onBack, onSignup }: SignupScreenProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    verificationCode: '',
    interests: [] as string[]
  });
  const [error, setError] = useState('');
  const { register } = useAuth();

  const handleNext = async () => {
    if (step === 1) {
      // 회원가입 처리
      if (formData.password !== formData.confirmPassword) {
        setError('비밀번호가 일치하지 않습니다.');
        return;
      }
      if (formData.password.length < 6) {
        setError('비밀번호는 6자 이상이어야 합니다.');
        return;
      }
      try {
        setError('');
        await register(formData.email, formData.name, formData.password);
        onSignup();
      } catch (err) {
        setError('회원가입에 실패했습니다. 다시 시도해주세요.');
      }
    } else if (step < 3) {
      setStep(step + 1);
    } else {
      onSignup();
    }
  };

  const toggleInterest = (interest: string) => {
    setFormData(prev => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest]
    }));
  };

  const interests = [
    '가전제품', '가상화폐', '건설',
    '게임/미디어', '고급외식', '금융서비스',
    '기계/장비', '농업/어업', '담배',
    '레저/여행', '리츠', '바이오/제약',
    'IT하드웨어', '반도체', '방위산업',
    '부동산', '선박', '소매/유통'
  ];

  return (
    <div className="min-h-screen bg-black text-white p-6">
      <div className="max-w-sm mx-auto">
        {/* Header */}
        <button onClick={onBack} className="mb-8 text-zinc-400 hover:text-white">
          <ArrowLeft className="w-6 h-6" />
        </button>

        <h2 className="text-2xl mb-2">
          {step === 1 && '회원가입'}
          {step === 2 && '보유 종목 선택'}
          {step === 3 && '관심 종목 선택'}
        </h2>
        <p className="text-zinc-400 text-sm mb-8">
          {step === 1 && '아래 정보를 입력하여 회원가입을 진행하세요'}
          {step === 2 && '현재 보유 중인 종목을 선택하세요'}
          {step === 3 && '관심 있는 업종을 선택하세요'}
        </p>

        {step === 1 && (
          <div className="space-y-4">
            {error && (
              <div className="p-3 bg-red-900/20 border border-red-500/30 rounded-xl text-red-400 text-sm">
                {error}
              </div>
            )}
            
            <div className="bg-zinc-900 rounded-xl p-4">
              <label className="block text-sm text-zinc-400 mb-2">이름</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full bg-transparent border-none outline-none text-white"
                placeholder="이름을 입력하세요"
              />
            </div>
            
            <div className="bg-zinc-900 rounded-xl p-4">
              <label className="block text-sm text-zinc-400 mb-2">이메일</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="w-full bg-transparent border-none outline-none text-white"
                placeholder="example@email.com"
              />
            </div>

            <div className="bg-zinc-900 rounded-xl p-4">
              <label className="block text-sm text-zinc-400 mb-2">비밀번호</label>
              <input
                type="password"
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
                className="w-full bg-transparent border-none outline-none text-white"
                placeholder="6자 이상 입력하세요"
              />
            </div>

            <div className="bg-zinc-900 rounded-xl p-4">
              <label className="block text-sm text-zinc-400 mb-2">비밀번호 확인</label>
              <input
                type="password"
                value={formData.confirmPassword}
                onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
                className="w-full bg-transparent border-none outline-none text-white"
                placeholder="비밀번호를 다시 입력하세요"
              />
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <div className="bg-zinc-900 rounded-xl p-4">
              <input
                type="text"
                className="w-full bg-transparent border-none outline-none text-white"
                placeholder="종목명 또는 종목코드 검색"
              />
            </div>
            <div className="text-center text-zinc-500 py-12">
              보유 종목을 검색하여 추가하세요
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6">
            <div className="flex flex-wrap gap-2">
              {interests.map((interest) => (
                <button
                  key={interest}
                  onClick={() => toggleInterest(interest)}
                  className={`px-4 py-2 rounded-full text-sm transition-colors ${
                    formData.interests.includes(interest)
                      ? 'bg-blue-500 text-white'
                      : 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700'
                  }`}
                >
                  {interest}
                </button>
              ))}
            </div>
          </div>
        )}

        <Button 
          onClick={handleNext}
          className="w-full bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white rounded-xl py-6 mt-8 shadow-lg shadow-blue-500/30"
        >
          {step === 3 ? '완료' : '다음'}
        </Button>
      </div>
    </div>
  );
}
