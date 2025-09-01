import React, { createContext, useContext, useState, useEffect } from 'react';
import { getCoinsMarkets, formatCoinGeckoData } from '../services/coingecko';
import { getTrendingPairsByChain, formatDexScreenerData } from '../services/dexscreener';
import { generateMarketInsight } from '../services/openai';

const MarketDataContext = createContext();

export const useMarketData = () => {
  const context = useContext(MarketDataContext);
  if (!context) {
    throw new Error('useMarketData must be used within a MarketDataProvider');
  }
  return context;
};

export const MarketDataProvider = ({ children }) => {
  const [markets, setMarkets] = useState([
    {
      marketId: 'btc_usd',
      symbol: 'BTC/USD',
      name: 'Bitcoin',
      exchange: 'Coinbase',
      price: 42500,
      change24h: 3.2,
      volume: '1.2B',
      marketCap: '830B',
    },
    {
      marketId: 'eth_usd',
      symbol: 'ETH/USD',
      name: 'Ethereum',
      exchange: 'Coinbase',
      price: 2650,
      change24h: -1.5,
      volume: '800M',
      marketCap: '320B',
    },
    {
      marketId: 'sol_usd',
      symbol: 'SOL/USD',
      name: 'Solana',
      exchange: 'Coinbase',
      price: 95,
      change24h: 8.7,
      volume: '400M',
      marketCap: '42B',
    },
  ]);

  const [insights, setInsights] = useState([
    {
      insightId: 'insight_1',
      marketId: 'btc_usd',
      type: 'BULLISH',
      summary: 'Strong institutional buying pressure detected. RSI shows oversold conditions with potential for reversal.',
      confidenceScore: 0.85,
      generatedAt: new Date().toISOString(),
    },
    {
      insightId: 'insight_2',
      marketId: 'eth_usd',
      type: 'NEUTRAL',
      summary: 'Consolidation phase continues. Awaiting catalyst for next major move. Support at $2600.',
      confidenceScore: 0.72,
      generatedAt: new Date().toISOString(),
    },
  ]);

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);
  const [dexPairs, setDexPairs] = useState([]);

  // Fetch market data from CoinGecko
  const fetchCoinGeckoData = async () => {
    try {
      setIsLoading(true);
      setError(null);
      
      const coinsData = await getCoinsMarkets('usd', 1, 20);
      const formattedData = formatCoinGeckoData(coinsData);
      
      setMarkets(formattedData);
      setLastUpdated(new Date());
      
      // Generate insights for top coins
      const topCoins = formattedData.slice(0, 3);
      generateInsightsForMarkets(topCoins);
    } catch (error) {
      console.error('Error fetching CoinGecko data:', error);
      setError('Failed to fetch market data from CoinGecko');
    } finally {
      setIsLoading(false);
    }
  };

  // Fetch DEX data from DexScreener
  const fetchDexScreenerData = async () => {
    try {
      setIsLoading(true);
      
      // Fetch trending pairs from Ethereum, BSC, and Arbitrum
      const [ethPairs, bscPairs, arbPairs] = await Promise.all([
        getTrendingPairsByChain('ethereum'),
        getTrendingPairsByChain('bsc'),
        getTrendingPairsByChain('arbitrum'),
      ]);
      
      // Format and combine the data
      const formattedEthPairs = formatDexScreenerData(ethPairs);
      const formattedBscPairs = formatDexScreenerData(bscPairs);
      const formattedArbPairs = formatDexScreenerData(arbPairs);
      
      const combinedPairs = [
        ...formattedEthPairs.slice(0, 5),
        ...formattedBscPairs.slice(0, 5),
        ...formattedArbPairs.slice(0, 5),
      ];
      
      setDexPairs(combinedPairs);
      setLastUpdated(new Date());
    } catch (error) {
      console.error('Error fetching DexScreener data:', error);
      setError('Failed to fetch DEX data from DexScreener');
    } finally {
      setIsLoading(false);
    }
  };

  // Generate AI insights for markets
  const generateInsightsForMarkets = async (marketsToAnalyze) => {
    try {
      const newInsights = await Promise.all(
        marketsToAnalyze.map(async (market) => {
          const insightSummary = await generateMarketInsight(market);
          
          // Determine sentiment type based on keywords in the insight
          let type = 'NEUTRAL';
          if (insightSummary.toLowerCase().includes('bullish') || 
              insightSummary.toLowerCase().includes('uptrend') ||
              insightSummary.toLowerCase().includes('buy')) {
            type = 'BULLISH';
          } else if (insightSummary.toLowerCase().includes('bearish') || 
                     insightSummary.toLowerCase().includes('downtrend') ||
                     insightSummary.toLowerCase().includes('sell')) {
            type = 'BEARISH';
          }
          
          // Calculate a confidence score based on the length and specificity of the insight
          const confidenceScore = Math.min(0.5 + (insightSummary.length / 1000), 0.95);
          
          return {
            insightId: `insight_${market.marketId}_${Date.now()}`,
            marketId: market.marketId,
            type,
            summary: insightSummary,
            confidenceScore,
            generatedAt: new Date().toISOString(),
          };
        })
      );
      
      setInsights(prev => [...newInsights, ...prev].slice(0, 10)); // Keep only the 10 most recent insights
    } catch (error) {
      console.error('Error generating market insights:', error);
    }
  };

  // Fetch data on component mount
  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        await fetchCoinGeckoData();
        await fetchDexScreenerData();
      } catch (error) {
        console.error('Error fetching initial data:', error);
      }
    };
    
    fetchInitialData();
    
    // Set up interval to refresh data every 5 minutes
    const refreshInterval = setInterval(() => {
      fetchCoinGeckoData();
      fetchDexScreenerData();
    }, 5 * 60 * 1000);
    
    return () => clearInterval(refreshInterval);
  }, []);

  // Simulate real-time price updates between API calls
  useEffect(() => {
    const interval = setInterval(() => {
      setMarkets(prev => prev.map(market => ({
        ...market,
        price: market.price * (1 + (Math.random() - 0.5) * 0.001),
        change24h: market.change24h + (Math.random() - 0.5) * 0.1,
      })));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const getMarketBySymbol = (symbol) => {
    return markets.find(market => market.symbol === symbol);
  };

  const getMarketById = (marketId) => {
    return markets.find(market => market.marketId === marketId);
  };

  const getInsightsForMarket = (marketId) => {
    return insights.filter(insight => insight.marketId === marketId);
  };

  const refreshMarketData = async () => {
    await fetchCoinGeckoData();
    await fetchDexScreenerData();
  };

  const searchMarkets = (query) => {
    if (!query) return [];
    
    const lowerQuery = query.toLowerCase();
    
    // Search in both CoinGecko markets and DEX pairs
    const matchingMarkets = markets.filter(market => 
      market.name.toLowerCase().includes(lowerQuery) || 
      market.symbol.toLowerCase().includes(lowerQuery)
    );
    
    const matchingDexPairs = dexPairs.filter(pair => 
      pair.name.toLowerCase().includes(lowerQuery) || 
      pair.symbol.toLowerCase().includes(lowerQuery)
    );
    
    return [...matchingMarkets, ...matchingDexPairs];
  };

  return (
    <MarketDataContext.Provider value={{
      markets,
      setMarkets,
      insights,
      setInsights,
      dexPairs,
      isLoading,
      error,
      lastUpdated,
      getMarketBySymbol,
      getMarketById,
      getInsightsForMarket,
      refreshMarketData,
      searchMarkets,
      generateInsightsForMarkets,
    }}>
      {children}
    </MarketDataContext.Provider>
  );
};
