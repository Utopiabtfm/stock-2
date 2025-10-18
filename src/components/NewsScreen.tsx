import { useState } from 'react';
import { Search, Clock } from 'lucide-react';

export function NewsScreen() {
  const [selectedCategory, setSelectedCategory] = useState('전체');
  
  const news = [
    {
      title: '삼성전자, AI 반도체 수주 확대로 3분기 영업이익 15% 증가 전망',
      source: '매일경제',
      time: '10분 전',
      category: '반도체'
    },
    {
      title: 'SK하이닉스 HBM3E 양산 본격화...엔비디아 공급 물량 2배 확대',
      source: '한국경제',
      time: '35분 전',
      category: '반도체'
    },
    {
      title: '코스피 2900선 돌파 임박, 외국인 매수세 이어져',
      source: '서울경제',
      time: '1시간 전',
      category: '시황'
    },
    {
      title: '테슬라 3분기 실적 발표, 전기차 판매량 예상치 상회',
      source: 'Bloomberg',
      time: '2시간 전',
      category: '해외'
    },
    {
      title: '카카오 AI 서비스 본격화...챗봇 월간 이용자 1000만 돌파',
      source: '연합뉴스',
      time: '3시간 전',
      category: 'IT'
    },
    {
      title: 'LG에너지솔루션, 북미 배터리 공장 증설 결정',
      source: '이데일리',
      time: '4시간 전',
      category: '2차전지'
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white pb-20">
      {/* Header */}
      <div className="p-4 border-b border-zinc-800">
        <div className="flex items-center justify-between mb-2">
          <h1 className="text-xl">뉴스</h1>
          <Search className="w-5 h-5 text-zinc-400" />
        </div>
        <p className="text-sm text-zinc-500 mb-4">실시간 금융 뉴스를 확인하세요</p>

        {/* Filter Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {['전체', '반도체', 'IT', '2차전지', '바이오', '금융', '자동차', '해외'].map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-1.5 rounded-full text-sm whitespace-nowrap transition-colors ${
                selectedCategory === category
                  ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/30' 
                  : 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* News List */}
      <div className="p-4 space-y-3">
        {news.map((item, index) => (
          <button 
            key={index} 
            onClick={() => alert('뉴스 상세 페이지로 이동합니다')}
            className="w-full bg-zinc-900 rounded-xl p-4 hover:bg-zinc-800 transition-colors text-left"
          >
            <div className="flex items-start gap-3">
              <div className="flex-1">
                <h3 className="text-sm mb-2 leading-relaxed">{item.title}</h3>
                <div className="flex items-center gap-2 text-xs text-zinc-500">
                  <span className="px-2 py-0.5 bg-blue-500/20 text-blue-400 rounded">{item.category}</span>
                  <span>{item.source}</span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {item.time}
                  </span>
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>

      <style>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}
