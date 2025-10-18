import { useState } from 'react';
import { Search, ArrowLeft, TrendingUp, TrendingDown, Clock } from 'lucide-react';
import { LineChart, Line, ResponsiveContainer, XAxis, YAxis, Tooltip } from 'recharts';

type TabType = 'price' | 'correlation' | 'keywords' | 'valuechain';

interface Stock {
  code: string;
  name: string;
  nameEn: string;
  market: string;
  price: number;
  change: number;
  changePercent: number;
}

export function SearchScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStock, setSelectedStock] = useState<Stock | null>(null);
  const [selectedTab, setSelectedTab] = useState<TabType>('price');
  const [showSearchResults, setShowSearchResults] = useState(false);

  const allStocks: Stock[] = [
    { code: '005930', name: '삼성전자', nameEn: 'Samsung Electronics', market: 'KOSPI', price: 74800, change: 2800, changePercent: 3.88 },
    { code: '000660', name: 'SK하이닉스', nameEn: 'SK hynix', market: 'KOSPI', price: 125000, change: 4000, changePercent: 3.31 },
    { code: '035420', name: '네이버', nameEn: 'NAVER', market: 'KOSPI', price: 210000, change: 1700, changePercent: 0.82 },
    { code: '035720', name: '카카오', nameEn: 'Kakao', market: 'KOSPI', price: 48500, change: -500, changePercent: -1.02 },
    { code: '051910', name: 'LG화학', nameEn: 'LG Chem', market: 'KOSPI', price: 385000, change: -2000, changePercent: -0.52 },
    { code: '006400', name: '삼성SDI', nameEn: 'Samsung SDI', market: 'KOSPI', price: 385000, change: 3000, changePercent: 0.78 },
  ];

  const filteredStocks = searchQuery
    ? allStocks.filter(stock => 
        stock.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        stock.nameEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
        stock.code.includes(searchQuery)
      )
    : allStocks;

  const handleStockSelect = (stock: Stock) => {
    setSelectedStock(stock);
    setSearchQuery('');
    setShowSearchResults(false);
    setSelectedTab('price');
  };

  const handleSearchFocus = () => {
    setShowSearchResults(true);
  };

  const handleClearSelection = () => {
    setSelectedStock(null);
    setSearchQuery('');
    setShowSearchResults(false);
  };

  // 주가 데이터
  const priceData = [
    { date: '10/01', price: 69500 },
    { date: '10/02', price: 70200 },
    { date: '10/03', price: 69800 },
    { date: '10/04', price: 71000 },
    { date: '10/07', price: 70500 },
    { date: '10/08', price: 71800 },
    { date: '10/09', price: 72500 },
    { date: '10/10', price: 72000 },
    { date: '10/11', price: 73200 },
    { date: '10/14', price: 72800 },
    { date: '10/15', price: 74100 },
    { date: '10/16', price: 73500 },
    { date: '10/17', price: 74800 },
  ];

  // 상관계수 데이터
  const correlationData = [
    { name: 'SK하이닉스', code: '000660', correlation: 0.87, price: '125,000원', change: '+3.2%', positive: true },
    { name: 'LG디스플레이', code: '034220', correlation: 0.72, price: '15,800원', change: '+1.8%', positive: true },
    { name: 'DB하이텍', code: '000990', correlation: 0.68, price: '45,600원', change: '+2.1%', positive: true },
    { name: '삼성SDI', code: '006400', correlation: 0.61, price: '385,000원', change: '-0.5%', positive: false },
    { name: 'LG전자', code: '066570', correlation: 0.58, price: '98,500원', change: '+0.9%', positive: true },
    { name: '현대차', code: '005380', correlation: 0.45, price: '215,000원', change: '-1.2%', positive: false },
  ];

  // 연관어 데이터
  const keywords = [
    { text: 'AI반도체', count: 1250, trend: 'up' },
    { text: 'HBM', count: 980, trend: 'up' },
    { text: '엔비디아', count: 856, trend: 'up' },
    { text: '실적발표', count: 734, trend: 'neutral' },
    { text: '메모리반도체', count: 621, trend: 'up' },
    { text: '파운드리', count: 543, trend: 'neutral' },
    { text: '삼성바이오', count: 432, trend: 'down' },
    { text: '투자확대', count: 389, trend: 'up' },
    { text: '시장점유율', count: 321, trend: 'neutral' },
    { text: '영업이익', count: 298, trend: 'up' },
  ];

  // 가치사슬 데이터
  const valueChainData = {
    upstream: [
      { name: '신에츠화학', category: '실리콘웨이퍼', relation: '원자재 공급' },
      { name: 'ASML', category: '노광장비', relation: '장비 공급' },
      { name: '도쿄일렉트론', category: '반도체장비', relation: '장비 공급' },
    ],
    related: [
      { name: 'SK하이닉스', category: '메모리반도체', relation: '경쟁사' },
      { name: '마이크론', category: '메모리반도체', relation: '경쟁사' },
    ],
    downstream: [
      { name: 'Apple', category: '전자기기', relation: '주요 고객' },
      { name: '엔비디아', category: 'GPU', relation: 'HBM 공급' },
      { name: '삼성전자DS', category: '완제품', relation: '자체 소비' },
    ]
  };

  // 종목 관련 뉴스
  const stockNews = [
    {
      title: '삼성전자, AI 반도체 수주 확대로 3분기 영업이익 15% 증가 전망',
      source: '매일경제',
      time: '10분 전',
      category: '실적'
    },
    {
      title: 'SK하이닉스 HBM3E 양산 본격화...삼성전자 추격 가속화',
      source: '한국경제',
      time: '35분 전',
      category: '산업'
    },
    {
      title: '삼성전자, 엔비디아향 HBM3E 공급 본격화...2025년 매출 전망 상향',
      source: '서울경제',
      time: '1시간 전',
      category: '실적'
    },
    {
      title: '삼성전자 파운드리 사업부, TSMC 추격 위한 신규 투자 발표',
      source: '연합뉴스',
      time: '2시간 전',
      category: '투자'
    },
    {
      title: '삼성전자, 차세대 3나노 공정 기술 개발 성공...2026년 양산 목표',
      source: 'IT조선',
      time: '3시간 전',
      category: '기술'
    },
  ];

  const tabs = [
    { id: 'price', label: '주가' },
    { id: 'correlation', label: '상관계수' },
    { id: 'keywords', label: '연관어' },
    { id: 'valuechain', label: '가치사슬' },
  ];

  const renderContent = () => {
    if (!selectedStock) {
      return (
        <div className="flex-1 flex items-center justify-center p-8">
          <div className="text-center">
            <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-zinc-900 flex items-center justify-center">
              <Search className="w-10 h-10 text-zinc-600" />
            </div>
            <h3 className="text-lg mb-2">종목을 검색해보세요</h3>
            <p className="text-sm text-zinc-500">
              종목명이나 종목코드를 입력하면<br/>
              상세한 분석 정보를 확인할 수 있습니다
            </p>
          </div>
        </div>
      );
    }

    switch (selectedTab) {
      case 'price':
        return (
          <div className="p-4 space-y-6">
            {/* 현재가 정보 */}
            <div className="bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-2xl p-6 border border-blue-500/20">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="text-zinc-400 text-sm mb-1">현재가</div>
                  <div className="text-3xl mb-2">{selectedStock.price.toLocaleString()}원</div>
                  <div className="flex items-center gap-2">
                    <span className={`flex items-center gap-1 ${selectedStock.changePercent > 0 ? 'text-red-500' : 'text-blue-500'}`}>
                      {selectedStock.changePercent > 0 ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                      {selectedStock.changePercent > 0 ? '+' : ''}{selectedStock.change.toLocaleString()}원
                    </span>
                    <span className={selectedStock.changePercent > 0 ? 'text-red-500' : 'text-blue-500'}>
                      {selectedStock.changePercent > 0 ? '+' : ''}{selectedStock.changePercent}%
                    </span>
                  </div>
                </div>
                <div className="text-right text-sm">
                  <div className="text-zinc-500">2025.10.17</div>
                  <div className="text-zinc-500">15:30 기준</div>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-zinc-700">
                <div>
                  <div className="text-zinc-500 text-sm">고가</div>
                  <div className="text-red-500">75,200원</div>
                </div>
                <div>
                  <div className="text-zinc-500 text-sm">저가</div>
                  <div className="text-blue-500">73,900원</div>
                </div>
                <div>
                  <div className="text-zinc-500 text-sm">거래량</div>
                  <div>15.2M</div>
                </div>
                <div>
                  <div className="text-zinc-500 text-sm">거래대금</div>
                  <div>1.13조</div>
                </div>
              </div>
            </div>

            {/* 차트 */}
            <div>
              <h3 className="text-sm text-zinc-400 mb-3">최근 2주 추이</h3>
              <div className="bg-zinc-900 rounded-2xl p-4">
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={priceData}>
                      <XAxis 
                        dataKey="date" 
                        stroke="#71717a"
                        tick={{ fill: '#71717a', fontSize: 12 }}
                      />
                      <YAxis 
                        stroke="#71717a"
                        tick={{ fill: '#71717a', fontSize: 12 }}
                        domain={['dataMin - 1000', 'dataMax + 1000']}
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
                        dot={{ fill: '#3b82f6', r: 4 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>
        );

      case 'correlation':
        return (
          <div className="p-4">
            <div className="mb-4">
              <h3 className="text-sm text-zinc-400 mb-2">상관계수 높은 종목</h3>
              <p className="text-xs text-zinc-500">{selectedStock.name}와 주가 움직임이 유사한 종목들입니다</p>
            </div>
            <div className="space-y-3">
              {correlationData.map((stock) => (
                <button
                  key={stock.code}
                  onClick={() => {
                    const newStock = allStocks.find(s => s.code === stock.code);
                    if (newStock) handleStockSelect(newStock);
                  }}
                  className="w-full bg-zinc-900 rounded-xl p-4 hover:bg-zinc-800 transition-colors"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1 text-left">
                      <div className="flex items-center gap-2 mb-1">
                        <span>{stock.name}</span>
                        <span className="text-xs text-zinc-500">{stock.code}</span>
                      </div>
                      <div className="text-sm text-zinc-400">{stock.price}</div>
                    </div>
                    <div className="text-right">
                      <div className={`text-sm ${stock.positive ? 'text-red-500' : 'text-blue-500'}`}>
                        {stock.change}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <div className="flex-1">
                      <div className="h-2 bg-zinc-800 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
                          style={{ width: `${stock.correlation * 100}%` }}
                        />
                      </div>
                    </div>
                    <div className="text-sm text-blue-400 font-mono">
                      {stock.correlation.toFixed(2)}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        );

      case 'keywords':
        return (
          <div className="p-4">
            <div className="mb-4">
              <h3 className="text-sm text-zinc-400 mb-2">최근 30일 연관 키워드</h3>
              <p className="text-xs text-zinc-500">뉴스, SNS에서 함께 언급된 키워드입니다</p>
            </div>
            <div className="space-y-2">
              {keywords.map((keyword, index) => (
                <div key={index} className="bg-zinc-900 rounded-xl p-4 flex items-center justify-between hover:bg-zinc-800 transition-colors cursor-pointer">
                  <div className="flex items-center gap-3">
                    <div className="text-zinc-500 text-sm w-6">{index + 1}</div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span>{keyword.text}</span>
                        {keyword.trend === 'up' && (
                          <div className="w-4 h-4 rounded bg-red-500/20 flex items-center justify-center">
                            <span className="text-red-500 text-xs">↑</span>
                          </div>
                        )}
                        {keyword.trend === 'down' && (
                          <div className="w-4 h-4 rounded bg-blue-500/20 flex items-center justify-center">
                            <span className="text-blue-500 text-xs">↓</span>
                          </div>
                        )}
                      </div>
                      <div className="text-xs text-zinc-500 mt-0.5">
                        언급 {keyword.count.toLocaleString()}회
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <div className="h-8 w-20 flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <div 
                          key={i}
                          className="w-1 bg-blue-500/50 mx-0.5 rounded-full"
                          style={{ 
                            height: `${Math.random() * 100}%`,
                          }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'valuechain':
        return (
          <div className="p-4 space-y-6">
            {/* Upstream */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-2 h-2 rounded-full bg-orange-500" />
                <h3 className="text-sm">상류 (공급업체)</h3>
              </div>
              <div className="space-y-2">
                {valueChainData.upstream.map((company, index) => (
                  <div key={index} className="bg-zinc-900 rounded-xl p-4 border-l-2 border-orange-500">
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="mb-1">{company.name}</div>
                        <div className="text-xs text-zinc-500">{company.category}</div>
                      </div>
                      <div className="text-xs bg-orange-500/20 text-orange-400 px-2 py-1 rounded">
                        {company.relation}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Related */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-2 h-2 rounded-full bg-blue-500" />
                <h3 className="text-sm">동일 산업 (경쟁사)</h3>
              </div>
              <div className="space-y-2">
                {valueChainData.related.map((company, index) => (
                  <div key={index} className="bg-zinc-900 rounded-xl p-4 border-l-2 border-blue-500">
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="mb-1">{company.name}</div>
                        <div className="text-xs text-zinc-500">{company.category}</div>
                      </div>
                      <div className="text-xs bg-blue-500/20 text-blue-400 px-2 py-1 rounded">
                        {company.relation}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Downstream */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-2 h-2 rounded-full bg-green-500" />
                <h3 className="text-sm">하류 (고객사)</h3>
              </div>
              <div className="space-y-2">
                {valueChainData.downstream.map((company, index) => (
                  <div key={index} className="bg-zinc-900 rounded-xl p-4 border-l-2 border-green-500">
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="mb-1">{company.name}</div>
                        <div className="text-xs text-zinc-500">{company.category}</div>
                      </div>
                      <div className="text-xs bg-green-500/20 text-green-400 px-2 py-1 rounded">
                        {company.relation}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-black text-white pb-20 flex flex-col">
      {/* Header */}
      <div className="sticky top-0 bg-black/95 backdrop-blur-sm border-b border-zinc-800 z-10">
        <div className="p-4">
          <h1 className="text-xl mb-4">종목 알아보기</h1>
          
          {/* Search Bar */}
          <div className="bg-zinc-900 rounded-xl p-3 flex items-center gap-3 mb-4">
            <Search className="w-5 h-5 text-zinc-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={handleSearchFocus}
              placeholder="종목명 또는 종목코드 검색"
              className="flex-1 bg-transparent border-none outline-none text-white placeholder:text-zinc-500"
            />
            {selectedStock && !showSearchResults && (
              <button
                onClick={handleClearSelection}
                className="text-zinc-500 hover:text-white"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
            )}
          </div>

          {/* Selected Stock */}
          {selectedStock && !showSearchResults && (
            <div className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-xl p-3 border border-blue-500/20 mb-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center">
                    {selectedStock.name.charAt(0)}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span>{selectedStock.name}</span>
                      <span className="text-xs text-zinc-500">{selectedStock.code}</span>
                    </div>
                    <div className="text-xs text-zinc-400">{selectedStock.market}</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Tabs */}
          {selectedStock && !showSearchResults && (
            <div className="flex gap-1 overflow-x-auto scrollbar-hide">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setSelectedTab(tab.id as TabType)}
                  className={`px-4 py-2 text-sm whitespace-nowrap transition-colors ${
                    selectedTab === tab.id
                      ? 'text-blue-500 border-b-2 border-blue-500'
                      : 'text-zinc-500 hover:text-zinc-300'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Search Results or Empty State */}
      {showSearchResults ? (
        <div className="flex-1 overflow-auto p-4">
          {filteredStocks.length > 0 ? (
            <div className="space-y-2">
              {filteredStocks.map((stock) => {
                const isPositive = stock.changePercent > 0;
                return (
                  <button
                    key={stock.code}
                    onClick={() => handleStockSelect(stock)}
                    className="w-full bg-zinc-900 rounded-xl p-4 flex items-center justify-between hover:bg-zinc-800 transition-colors"
                  >
                    <div className="flex items-center gap-3 flex-1 text-left">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        isPositive ? 'bg-red-500/20 text-red-500' : 'bg-blue-500/20 text-blue-500'
                      }`}>
                        {stock.name.charAt(0)}
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="truncate">{stock.name}</span>
                          <span className="text-xs text-zinc-500 shrink-0">{stock.code}</span>
                        </div>
                        <div className="text-xs text-zinc-500">{stock.market}</div>
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="text-sm mb-1">{stock.price.toLocaleString()}원</div>
                      <div className={`text-xs flex items-center justify-end gap-1 ${
                        isPositive ? 'text-red-500' : 'text-blue-500'
                      }`}>
                        {isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                        {isPositive ? '+' : ''}{stock.changePercent}%
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-zinc-500">검색 결과가 없습니다</p>
            </div>
          )}
        </div>
      ) : (
        <>
          {/* Content */}
          <div className="flex-1 overflow-auto">
            {renderContent()}
          </div>

          {/* Stock News Section */}
          {selectedStock && (
            <div className="border-t border-zinc-800 bg-zinc-900/50">
              <div className="p-4">
                <h3 className="text-sm text-zinc-400 mb-3">
                  {selectedStock.name} 관련 뉴스
                </h3>
                <div className="space-y-2">
                  {stockNews.map((news, index) => (
                    <button
                      key={index}
                      className="w-full bg-zinc-900 rounded-xl p-3 hover:bg-zinc-800 transition-colors text-left"
                    >
                      <div className="text-sm mb-2 leading-relaxed">{news.title}</div>
                      <div className="flex items-center gap-2 text-xs text-zinc-500">
                        <span className="px-2 py-0.5 bg-blue-500/20 text-blue-400 rounded">
                          {news.category}
                        </span>
                        <span>{news.source}</span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {news.time}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </>
      )}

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
