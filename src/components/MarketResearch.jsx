import React, { useState } from 'react';
import { Search, TrendingUp, AlertCircle, BookOpen, ExternalLink } from 'lucide-react';
import { useMarketData } from '../contexts/MarketDataContext';

const researchCategories = [
  { id: 'technical', label: 'Technical Analysis', icon: TrendingUp },
  { id: 'fundamental', label: 'Fundamental Analysis', icon: BookOpen },
  { id: 'sentiment', label: 'Market Sentiment', icon: AlertCircle },
];

const mockResearchData = {
  technical: [
    {
      id: 1,
      title: 'Bitcoin RSI Indicates Oversold Conditions',
      summary: 'RSI has dropped below 30, historically a bullish reversal signal. Support at $41,500.',
      confidence: 0.82,
      market: 'BTC/USD',
      timestamp: new Date(),
    },
    {
      id: 2,
      title: 'Ethereum Breaking Above 200-Day MA',
      summary: 'ETH showing strength with volume confirmation. Next resistance at $2,800.',
      confidence: 0.75,
      market: 'ETH/USD',
      timestamp: new Date(),
    },
  ],
  fundamental: [
    {
      id: 3,
      title: 'Major Institution Increases Bitcoin Holdings',
      summary: 'MicroStrategy announces additional $500M Bitcoin purchase, signaling institutional confidence.',
      confidence: 0.90,
      market: 'BTC/USD',
      timestamp: new Date(),
    },
  ],
  sentiment: [
    {
      id: 4,
      title: 'Social Sentiment Turns Bullish on Solana',
      summary: 'Twitter mentions and positive sentiment increasing 40% over past 24h.',
      confidence: 0.68,
      market: 'SOL/USD',
      timestamp: new Date(),
    },
  ],
};

export const MarketResearch = () => {
  const [activeCategory, setActiveCategory] = useState('technical');
  const [searchQuery, setSearchQuery] = useState('');
  const { markets } = useMarketData();

  const currentResearch = mockResearchData[activeCategory] || [];

  return (
    <div className="h-full bg-bg">
      <div className="bg-surface border-b border-gray-700 px-6 py-4">
        <h1 className="text-xl font-semibold">Market Research</h1>
        <p className="text-sm text-gray-400">AI-powered market analysis and insights</p>
      </div>

      <div className="p-6">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Sidebar */}
          <div className="lg:w-64 space-y-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search research..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-gray-800 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div className="space-y-2">
              <h3 className="text-sm font-medium text-gray-400 uppercase tracking-wide">Categories</h3>
              {researchCategories.map((category) => {
                const Icon = category.icon;
                return (
                  <button
                    key={category.id}
                    onClick={() => setActiveCategory(category.id)}
                    className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ${
                      activeCategory === category.id
                        ? 'bg-primary text-white'
                        : 'text-gray-300 hover:bg-gray-700'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="text-sm">{category.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="space-y-2">
              <h3 className="text-sm font-medium text-gray-400 uppercase tracking-wide">Markets</h3>
              {markets.slice(0, 5).map((market) => (
                <div key={market.marketId} className="flex items-center justify-between py-1">
                  <span className="text-sm">{market.symbol}</span>
                  <span className={`text-xs ${
                    market.change24h >= 0 ? 'text-green-400' : 'text-red-400'
                  }`}>
                    {market.change24h.toFixed(2)}%
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1 space-y-6">
            <div className="bg-surface rounded-lg p-6 shadow-card">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold capitalize">{activeCategory} Analysis</h2>
                <button className="text-sm text-primary hover:text-blue-400 transition-colors">
                  Generate New Insights
                </button>
              </div>

              <div className="space-y-4">
                {currentResearch.map((research) => (
                  <div key={research.id} className="bg-gray-800 rounded-lg p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <h3 className="font-medium mb-2">{research.title}</h3>
                        <div className="flex items-center space-x-3 text-sm text-gray-400 mb-2">
                          <span>{research.market}</span>
                          <span>•</span>
                          <span>Confidence: {Math.round(research.confidence * 100)}%</span>
                          <span>•</span>
                          <span>{research.timestamp.toLocaleTimeString()}</span>
                        </div>
                      </div>
                      <button className="text-gray-400 hover:text-white transition-colors">
                        <ExternalLink className="w-4 h-4" />
                      </button>
                    </div>
                    
                    <p className="text-gray-300 text-sm leading-relaxed mb-3">
                      {research.summary}
                    </p>
                    
                    <div className="flex items-center space-x-2">
                      <div className="h-2 bg-gray-700 rounded-full flex-1">
                        <div 
                          className="h-2 bg-accent rounded-full transition-all duration-300"
                          style={{ width: `${research.confidence * 100}%` }}
                        />
                      </div>
                      <span className="text-xs text-gray-400">
                        {Math.round(research.confidence * 100)}% confidence
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {currentResearch.length === 0 && (
                <div className="text-center py-8 text-gray-400">
                  <BookOpen className="w-12 h-12 mx-auto mb-2 opacity-50" />
                  <p>No research available for this category</p>
                  <p className="text-sm">Check back later for new insights</p>
                </div>
              )}
            </div>

            {/* Quick Market Overview */}
            <div className="bg-surface rounded-lg p-6 shadow-card">
              <h3 className="text-lg font-semibold mb-4">Market Overview</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {markets.slice(0, 3).map((market) => (
                  <div key={market.marketId} className="bg-gray-800 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium">{market.symbol}</span>
                      <span className={`text-sm ${
                        market.change24h >= 0 ? 'text-green-400' : 'text-red-400'
                      }`}>
                        {market.change24h.toFixed(2)}%
                      </span>
                    </div>
                    <div className="text-lg font-bold mb-1">${market.price.toLocaleString()}</div>
                    <div className="text-sm text-gray-400">
                      Vol: {market.volume} • MC: {market.marketCap}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};