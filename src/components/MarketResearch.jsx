import React, { useState, useEffect } from 'react';
import { Search, TrendingUp, AlertCircle, BookOpen, ExternalLink, RefreshCw, Loader, Zap, Sparkles } from 'lucide-react';
import { useMarketData } from '../contexts/MarketDataContext';
import { generateMarketInsight } from '../services/openai';
import { getTrendingCoins } from '../services/coingecko';
import { getTrendingPairsByChain } from '../services/dexscreener';

const researchCategories = [
  { id: 'technical', label: 'Technical Analysis', icon: TrendingUp },
  { id: 'fundamental', label: 'Fundamental Analysis', icon: BookOpen },
  { id: 'sentiment', label: 'Market Sentiment', icon: AlertCircle },
];

export const MarketResearch = () => {
  const [activeCategory, setActiveCategory] = useState('technical');
  const [searchQuery, setSearchQuery] = useState('');
  const [isGeneratingInsight, setIsGeneratingInsight] = useState(false);
  const [trendingCoins, setTrendingCoins] = useState([]);
  const [trendingDexPairs, setTrendingDexPairs] = useState([]);
  const [isLoadingTrending, setIsLoadingTrending] = useState(false);
  const { 
    markets, 
    dexPairs, 
    insights, 
    isLoading, 
    refreshMarketData, 
    generateInsightsForMarkets 
  } = useMarketData();

  // Filter research data based on active category and search query
  const filteredInsights = insights.filter(insight => {
    if (searchQuery) {
      const lowerQuery = searchQuery.toLowerCase();
      return (
        insight.summary.toLowerCase().includes(lowerQuery) ||
        insight.marketId.toLowerCase().includes(lowerQuery)
      );
    }
    
    // Map insight types to categories
    const categoryMap = {
      'BULLISH': 'technical',
      'BEARISH': 'technical',
      'NEUTRAL': 'technical',
      'FUNDAMENTAL': 'fundamental',
      'SENTIMENT': 'sentiment',
    };
    
    // Default to technical if type is not recognized
    const insightCategory = categoryMap[insight.type] || 'technical';
    return insightCategory === activeCategory;
  });

  // Fetch trending coins and DEX pairs
  const fetchTrendingData = async () => {
    setIsLoadingTrending(true);
    try {
      const [coinsData, ethPairs] = await Promise.all([
        getTrendingCoins(),
        getTrendingPairsByChain('ethereum'),
      ]);
      
      setTrendingCoins(coinsData);
      
      if (ethPairs && ethPairs.pairs) {
        setTrendingDexPairs(ethPairs.pairs.slice(0, 5));
      }
    } catch (error) {
      console.error('Error fetching trending data:', error);
    } finally {
      setIsLoadingTrending(false);
    }
  };

  // Generate new insights for the current category
  const handleGenerateNewInsights = async () => {
    setIsGeneratingInsight(true);
    try {
      // Select markets based on the active category
      let marketsToAnalyze = [];
      
      if (activeCategory === 'technical') {
        // For technical analysis, use the top markets by volume
        marketsToAnalyze = [...markets].sort((a, b) => {
          const volumeA = typeof a.volume === 'string' ? parseFloat(a.volume.replace(/[^0-9.]/g, '')) : a.volume;
          const volumeB = typeof b.volume === 'string' ? parseFloat(b.volume.replace(/[^0-9.]/g, '')) : b.volume;
          return volumeB - volumeA;
        }).slice(0, 3);
      } else if (activeCategory === 'fundamental') {
        // For fundamental analysis, use the top markets by market cap
        marketsToAnalyze = [...markets].sort((a, b) => {
          const mcapA = typeof a.marketCap === 'string' ? parseFloat(a.marketCap.replace(/[^0-9.]/g, '')) : a.marketCap;
          const mcapB = typeof b.marketCap === 'string' ? parseFloat(b.marketCap.replace(/[^0-9.]/g, '')) : b.marketCap;
          return mcapB - mcapA;
        }).slice(0, 3);
      } else if (activeCategory === 'sentiment') {
        // For sentiment analysis, use trending coins
        if (trendingCoins.length > 0) {
          const trendingMarkets = trendingCoins.slice(0, 3).map(coin => ({
            marketId: coin.item.id,
            symbol: coin.item.symbol.toUpperCase() + '/USD',
            name: coin.item.name,
            price: coin.item.price_btc * markets.find(m => m.symbol === 'BTC/USD')?.price || 0,
            change24h: 0, // We don't have this data from trending endpoint
            marketCap: coin.item.market_cap_rank,
          }));
          marketsToAnalyze = trendingMarkets;
        } else {
          // Fallback to regular markets if trending data is not available
          marketsToAnalyze = markets.slice(0, 3);
        }
      }
      
      // Generate insights for the selected markets
      await generateInsightsForMarkets(marketsToAnalyze);
    } catch (error) {
      console.error('Error generating insights:', error);
    } finally {
      setIsGeneratingInsight(false);
    }
  };

  // Fetch trending data on component mount
  useEffect(() => {
    fetchTrendingData();
    
    // Refresh trending data every 15 minutes
    const interval = setInterval(fetchTrendingData, 15 * 60 * 1000);
    
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="h-full bg-bg">
      <div className="bg-surface border-b border-gray-700 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-semibold">Market Research</h1>
            <p className="text-sm text-gray-400">AI-powered market analysis and insights</p>
          </div>
          <button 
            onClick={refreshMarketData}
            disabled={isLoading}
            className="p-2 text-gray-400 hover:text-white rounded-full hover:bg-gray-700 transition-colors disabled:opacity-50"
            title="Refresh market data"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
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
              <h3 className="text-sm font-medium text-gray-400 uppercase tracking-wide">Top Markets</h3>
              {markets.slice(0, 5).map((market) => (
                <div key={market.marketId} className="flex items-center justify-between py-1">
                  <span className="text-sm">{market.symbol}</span>
                  <span className={`text-xs ${
                    market.change24h >= 0 ? 'text-green-400' : 'text-red-400'
                  }`}>
                    {typeof market.change24h === 'number' ? market.change24h.toFixed(2) : market.change24h}%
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
                <button 
                  onClick={handleGenerateNewInsights}
                  disabled={isGeneratingInsight}
                  className="flex items-center space-x-1 text-sm text-primary hover:text-blue-400 transition-colors disabled:opacity-50"
                >
                  {isGeneratingInsight ? (
                    <>
                      <Loader className="w-3 h-3 animate-spin" />
                      <span>Generating...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-3 h-3" />
                      <span>Generate New Insights</span>
                    </>
                  )}
                </button>
              </div>

              <div className="space-y-4">
                {filteredInsights.map((insight) => {
                  // Find the corresponding market for this insight
                  const market = markets.find(m => m.marketId === insight.marketId) || {
                    symbol: insight.marketId.toUpperCase(),
                    name: insight.marketId,
                  };
                  
                  return (
                    <div key={insight.insightId} className="bg-gray-800 rounded-lg p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <h3 className="font-medium mb-2">
                            {insight.type === 'BULLISH' && '🟢 '}
                            {insight.type === 'BEARISH' && '🔴 '}
                            {insight.type === 'NEUTRAL' && '🟡 '}
                            {market.name} {insight.type.charAt(0) + insight.type.slice(1).toLowerCase()} Signal
                          </h3>
                          <div className="flex items-center space-x-3 text-sm text-gray-400 mb-2">
                            <span>{market.symbol}</span>
                            <span>•</span>
                            <span>Confidence: {Math.round(insight.confidenceScore * 100)}%</span>
                            <span>•</span>
                            <span>{new Date(insight.generatedAt).toLocaleTimeString()}</span>
                          </div>
                        </div>
                      </div>
                      
                      <p className="text-gray-300 text-sm leading-relaxed mb-3">
                        {insight.summary}
                      </p>
                      
                      <div className="flex items-center space-x-2">
                        <div className="h-2 bg-gray-700 rounded-full flex-1">
                          <div 
                            className={`h-2 rounded-full transition-all duration-300 ${
                              insight.type === 'BULLISH' ? 'bg-green-500' :
                              insight.type === 'BEARISH' ? 'bg-red-500' :
                              'bg-yellow-500'
                            }`}
                            style={{ width: `${insight.confidenceScore * 100}%` }}
                          />
                        </div>
                        <span className="text-xs text-gray-400">
                          {Math.round(insight.confidenceScore * 100)}% confidence
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {filteredInsights.length === 0 && (
                <div className="text-center py-8 text-gray-400">
                  <BookOpen className="w-12 h-12 mx-auto mb-2 opacity-50" />
                  <p>No research available for this category</p>
                  <button 
                    onClick={handleGenerateNewInsights}
                    disabled={isGeneratingInsight}
                    className="mt-4 px-4 py-2 bg-primary text-white rounded-lg hover:bg-blue-600 transition-colors disabled:opacity-50"
                  >
                    {isGeneratingInsight ? 'Generating...' : 'Generate Insights'}
                  </button>
                </div>
              )}
            </div>

            {/* Market Overview */}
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
                        {typeof market.change24h === 'number' ? market.change24h.toFixed(2) : market.change24h}%
                      </span>
                    </div>
                    <div className="text-lg font-bold mb-1">${typeof market.price === 'number' ? market.price.toLocaleString(undefined, { maximumFractionDigits: 2 }) : market.price}</div>
                    <div className="text-sm text-gray-400">
                      Vol: {market.volume} • MC: {market.marketCap}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* DEX Pairs */}
            {dexPairs.length > 0 && (
              <div className="bg-surface rounded-lg p-6 shadow-card">
                <div className="flex items-center space-x-2 mb-4">
                  <h3 className="text-lg font-semibold">DEX Trading Pairs</h3>
                  <span className="px-2 py-1 bg-purple-900/50 text-purple-300 text-xs rounded-full border border-purple-700">
                    DexScreener
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {dexPairs.slice(0, 4).map((pair, index) => (
                    <div key={index} className="bg-gray-800 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium">{pair.symbol}</span>
                        <span className={`text-sm ${
                          pair.change24h >= 0 ? 'text-green-400' : 'text-red-400'
                        }`}>
                          {typeof pair.change24h === 'number' ? pair.change24h.toFixed(2) : pair.change24h}%
                        </span>
                      </div>
                      <div className="text-lg font-bold mb-1">${typeof pair.price === 'number' ? pair.price.toLocaleString(undefined, { maximumFractionDigits: 6 }) : pair.price}</div>
                      <div className="flex justify-between text-sm text-gray-400">
                        <span>Vol: {pair.volume}</span>
                        <span>Liq: {pair.liquidity}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

