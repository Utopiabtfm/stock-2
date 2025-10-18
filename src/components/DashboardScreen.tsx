import { useState } from 'react';
import { Search, TrendingUp, TrendingDown, Bell } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts';

export function DashboardScreen() {
  const [selectedStock, setSelectedStock] = useState('삼성전자');
  const [selectedPeriod, setSelectedPeriod] = useState('1일');
  const [showNotifications, setShowNotifications] = useState(false);
  
  const priceData = [
    { time: '09:00', price: 71000 },
    { time: '10:00', price: 70800 },
    { time: '11:00', price: 71200 },
    { time: '12:00', price: 71500 },
    { time: '13:00', price: 71800 },
    { time: '14:00', price: 72000 },
    { time: '15:00', price: 71600 },
  ];

  const volumeData = [
    { time: '09:00', buy: 120, sell: -80 },
    { time: '10:00', buy: 150, sell: -100 },
    { time: '11:00', buy: 90, sell: -110 },
    { time: '12:00', buy: 180, sell: -70 },
    { time: '13:00', buy: 140, sell: -90 },
    { time: '14:00', buy: 160, sell: -120 },
    { time: '15:00', buy: 100, sell: -130 },
  ];

  const relatedWords = [
    { text: 'AI반도체', size: 28, x: 40, y: 25 },
    { text: 'HBM', size: 24, x: 65, y: 30 },
    { text: '실적발표', size: 20, x: 25, y: 55 },
    { text: '메모리', size: 22, x: 70, y: 60 },
    { text: '투자확대', size: 18, x: 15, y: 75 },
    { text: '엔비디아', size: 21, x: 50, y: 70 },
    { text: '영업이익', size: 16, x: 80, y: 80 },
  ];

  const marketNews = [
    { title: '삼성전자, AI 반도체 수주 확대로 3분기 영업이익 15% 증가 전망', time: '10분 전' },
    { title: 'SK하이닉스 HBM3E 양산 본격화', time: '35분 전' },
  ];

  return (
    <div className="min-h-screen bg-black text-white pb-20">
      {/* Header */}
      <div className="p-4 border-b border-zinc-800">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-xl">홈</h1>
          <button 
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative"
          >
            <Bell className="w-5 h-5 text-zinc-400 hover:text-white transition-colors" />
            <div className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full" />
          </button>
        </div>
        
        {/* Current Stock Card */}
        <div className="bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-2xl p-4 border border-blue-500/20">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 rounded-full bg-blue-500 flex items-center justify-center">
              <span className="text-lg">삼</span>
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-lg">{selectedStock}</span>
                <span className="text-xs text-zinc-500">005930</span>
              </div>
              <div className="text-xs text-zinc-400">코스피 · 전기전자</div>
            </div>
          </div>
          
          <div className="flex items-end justify-between">
            <div>
              <div className="text-2xl mb-1">72,000원</div>
              <div className="flex items-center gap-2">
                <span className="text-red-500 flex items-center gap-1 text-sm">
                  <TrendingUp className="w-4 h-4" />
                  +2,000원
                </span>
                <span className="text-red-500 text-sm">+2.8%</span>
              </div>
            </div>
            <div className="text-right text-xs text-zinc-500">
              <div>2025.10.17</div>
              <div>15:30 기준</div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Market News */}
      <div className="p-4 border-b border-zinc-800">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm text-zinc-400">실시간 시황</h3>
          <button className="text-xs text-blue-500 hover:text-blue-400">
            더보기
          </button>
        </div>
        <div className="space-y-2">
          {marketNews.map((news, index) => (
            <button 
              key={index} 
              className="w-full bg-zinc-900 rounded-xl p-3 text-sm hover:bg-zinc-800 transition-colors text-left"
            >
              <div className="mb-1">{news.title}</div>
              <div className="text-xs text-zinc-500">{news.time}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Price Chart */}
      <div className="p-4 border-b border-zinc-800">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm text-zinc-400">주가 추이</h3>
          <div className="flex gap-1">
            {['1일', '1주', '1개월', '3개월', '1년'].map((period) => (
              <button
                key={period}
                onClick={() => setSelectedPeriod(period)}
                className={`text-xs px-2.5 py-1 rounded-lg transition-colors ${
                  selectedPeriod === period
                    ? 'bg-blue-500 text-white'
                    : 'bg-zinc-800 text-zinc-400 hover:bg-zinc-700'
                }`}
              >
                {period}
              </button>
            ))}
          </div>
        </div>
        
        <div className="bg-zinc-900 rounded-2xl p-4">
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={priceData}>
                <XAxis 
                  dataKey="time" 
                  stroke="#71717a"
                  tick={{ fill: '#71717a', fontSize: 12 }}
                />
                <YAxis 
                  stroke="#71717a"
                  tick={{ fill: '#71717a', fontSize: 12 }}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#18181b', 
                    border: '1px solid #3f3f46',
                    borderRadius: '8px',
                    color: '#fff'
                  }}
                />
                <Line 
                  type="monotone" 
                  dataKey="price" 
                  stroke="#3b82f6" 
                  strokeWidth={2}
                  dot={{ fill: '#3b82f6', r: 3 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Volume Chart */}
      <div className="p-4 border-b border-zinc-800">
        <h3 className="text-sm text-zinc-400 mb-4">거래량 분석</h3>
        <div className="bg-zinc-900 rounded-2xl p-4">
          <div className="h-40">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={volumeData}>
                <XAxis 
                  dataKey="time" 
                  stroke="#71717a"
                  tick={{ fill: '#71717a', fontSize: 12 }}
                />
                <Bar dataKey="buy" fill="#10b981" radius={[4, 4, 0, 0]} />
                <Bar dataKey="sell" fill="#ef4444" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="flex items-center justify-center gap-4 mt-3 text-xs">
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded bg-green-500" />
              <span className="text-zinc-400">매수</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded bg-red-500" />
              <span className="text-zinc-400">매도</span>
            </div>
          </div>
        </div>
      </div>

      {/* Word Map */}
      <div className="p-4 border-b border-zinc-800">
        <h3 className="text-sm text-zinc-400 mb-4">연관 키워드</h3>
        <div className="bg-zinc-900 rounded-2xl p-6 relative" style={{ height: '200px' }}>
          {relatedWords.map((word, index) => (
            <button
              key={index}
              onClick={() => alert(`"${word.text}" 관련 뉴스를 확인합니다`)}
              className="absolute text-blue-400 hover:text-blue-300 hover:scale-110 cursor-pointer transition-all duration-200"
              style={{
                left: `${word.x}%`,
                top: `${word.y}%`,
                fontSize: `${word.size}px`,
                transform: 'translate(-50%, -50%)',
              }}
            >
              {word.text}
            </button>
          ))}
        </div>
        <p className="text-xs text-zinc-500 mt-2 text-center">
          클릭하면 해당 키워드 관련 뉴스를 확인할 수 있습니다
        </p>
      </div>

      {/* Related Stocks */}
      <div className="p-4">
        <h3 className="text-sm text-zinc-400 mb-4">연관 종목</h3>
        <div className="space-y-2">
          {[
            { name: 'SK하이닉스', code: '000660', price: '125,000', change: '+3.2%', positive: true },
            { name: 'LG전자', code: '066570', price: '98,500', change: '-1.5%', positive: false },
            { name: '네이버', code: '035420', price: '210,000', change: '+0.8%', positive: true },
          ].map((stock) => (
            <div key={stock.code} className="bg-zinc-900 rounded-xl p-4 flex items-center justify-between hover:bg-zinc-800 transition-colors cursor-pointer">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  stock.positive ? 'bg-red-500/20 text-red-500' : 'bg-blue-500/20 text-blue-500'
                }`}>
                  {stock.name.charAt(0)}
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-0.5">
                    <span>{stock.name}</span>
                    <span className="text-xs text-zinc-500">{stock.code}</span>
                  </div>
                  <span className="text-sm text-zinc-400">{stock.price}원</span>
                </div>
              </div>
              <span className={`text-sm ${stock.positive ? 'text-red-500' : 'text-blue-500'}`}>
                {stock.change}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
