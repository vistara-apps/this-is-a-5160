import React, { createContext, useContext, useState, useEffect } from 'react';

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

  // Simulate real-time price updates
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

  const getInsightsForMarket = (marketId) => {
    return insights.filter(insight => insight.marketId === marketId);
  };

  return (
    <MarketDataContext.Provider value={{
      markets,
      setMarkets,
      insights,
      setInsights,
      getMarketBySymbol,
      getInsightsForMarket,
    }}>
      {children}
    </MarketDataContext.Provider>
  );
};