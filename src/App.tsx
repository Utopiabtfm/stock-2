import { useState } from 'react';
import { LoginScreen } from './components/LoginScreen';
import { SignupScreen } from './components/SignupScreen';
import { StockPickerScreen } from './components/StockPickerScreen';
import { DashboardScreen } from './components/DashboardScreen';
import { StockCastScreen } from './components/StockCastScreen';
import { PortfolioScreen } from './components/PortfolioScreen';
import { NewsScreen } from './components/NewsScreen';
import { SearchScreen } from './components/SearchScreen';
import { BottomNav } from './components/BottomNav';
import { AuthProvider, useAuth } from './hooks/useAuth';

function AppContent() {
  const [currentScreen, setCurrentScreen] = useState<'login' | 'signup' | 'stockpicker' | 'dashboard' | 'stockcast' | 'portfolio' | 'news' | 'search'>('login');
  const [userStocks, setUserStocks] = useState<any[]>([]);
  const { user, loading } = useAuth();

  const handleLogin = () => {
    setCurrentScreen('stockpicker');
  };

  const handleSignup = () => {
    setCurrentScreen('login');
  };

  const handleStockPickerComplete = (stocks: any[]) => {
    setUserStocks(stocks);
    setCurrentScreen('dashboard');
  };

  const handleStockPickerSkip = () => {
    setCurrentScreen('dashboard');
  };

  // 로딩 중이면 로딩 화면 표시
  if (loading) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p>로딩 중...</p>
        </div>
      </div>
    );
  }

  const renderScreen = () => {
    if (!user) {
      if (currentScreen === 'signup') {
        return <SignupScreen onBack={() => setCurrentScreen('login')} onSignup={handleSignup} />;
      }
      return <LoginScreen onLogin={handleLogin} onSignup={() => setCurrentScreen('signup')} />;
    }

    if (currentScreen === 'stockpicker') {
      return <StockPickerScreen onComplete={handleStockPickerComplete} onSkip={handleStockPickerSkip} />;
    }

    switch (currentScreen) {
      case 'stockcast':
        return <StockCastScreen />;
      case 'portfolio':
        return <PortfolioScreen />;
      case 'news':
        return <NewsScreen />;
      case 'search':
        return <SearchScreen />;
      default:
        return <DashboardScreen />;
    }
  };

  return (
    <div className="min-h-screen bg-black">
      <div className="mx-auto max-w-md h-screen flex flex-col">
        <div className="flex-1 overflow-auto">
          {renderScreen()}
        </div>
        {user && currentScreen !== 'stockpicker' && (
          <BottomNav currentScreen={currentScreen} onNavigate={setCurrentScreen} />
        )}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
