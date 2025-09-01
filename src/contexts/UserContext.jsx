import React, { createContext, useContext, useState } from 'react';

const UserContext = createContext();

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState({
    userId: 'user_1',
    username: 'trader_alpha',
    email: 'trader@alphaflow.ai',
    subscriptionTier: 'Pro',
    riskProfile: 'Moderate',
    preferences: ['Crypto', 'Tech Stocks'],
  });

  const [trades, setTrades] = useState([
    {
      tradeId: 'trade_1',
      userId: 'user_1',
      market: 'BTC/USD',
      type: 'BUY',
      entryPrice: 42500,
      exitPrice: null,
      status: 'OPEN',
      timestamp: new Date().toISOString(),
    },
    {
      tradeId: 'trade_2',
      userId: 'user_1',
      market: 'ETH/USD',
      type: 'BUY',
      entryPrice: 2650,
      exitPrice: 2720,
      status: 'CLOSED',
      timestamp: new Date(Date.now() - 86400000).toISOString(),
    },
  ]);

  const addTrade = (trade) => {
    const newTrade = {
      ...trade,
      tradeId: `trade_${Date.now()}`,
      userId: user.userId,
      timestamp: new Date().toISOString(),
    };
    setTrades(prev => [newTrade, ...prev]);
    return newTrade;
  };

  const updateTrade = (tradeId, updates) => {
    setTrades(prev => prev.map(trade => 
      trade.tradeId === tradeId ? { ...trade, ...updates } : trade
    ));
  };

  return (
    <UserContext.Provider value={{
      user,
      setUser,
      trades,
      setTrades,
      addTrade,
      updateTrade,
    }}>
      {children}
    </UserContext.Provider>
  );
};