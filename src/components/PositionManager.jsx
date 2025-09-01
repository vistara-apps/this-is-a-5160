import React from 'react';
import { TrendingUp, TrendingDown, X } from 'lucide-react';
import { useUser } from '../contexts/UserContext';

export const PositionManager = () => {
  const { trades, updateTrade } = useUser();
  const openTrades = trades.filter(trade => trade.status === 'OPEN');

  const handleCloseTrade = (tradeId) => {
    updateTrade(tradeId, { 
      status: 'CLOSED',
      exitPrice: Math.random() * 50000 + 40000 // Mock exit price
    });
  };

  if (openTrades.length === 0) {
    return (
      <div className="bg-surface rounded-lg p-6 shadow-card">
        <h3 className="text-lg font-semibold mb-4">Open Positions</h3>
        <div className="text-center py-8 text-gray-400">
          <TrendingUp className="w-12 h-12 mx-auto mb-2 opacity-50" />
          <p>No open positions</p>
          <p className="text-sm">Execute your first trade to see positions here</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-surface rounded-lg p-6 shadow-card">
      <h3 className="text-lg font-semibold mb-4">Open Positions</h3>
      
      <div className="space-y-3">
        {openTrades.map((trade) => {
          const currentPrice = Math.random() * 50000 + 40000; // Mock current price
          const pnl = trade.type === 'BUY' 
            ? currentPrice - trade.entryPrice 
            : trade.entryPrice - currentPrice;
          const pnlPercent = (pnl / trade.entryPrice) * 100;

          return (
            <div key={trade.tradeId} className="bg-gray-800 rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-2">
                  {trade.type === 'BUY' ? (
                    <TrendingUp className="w-4 h-4 text-green-400" />
                  ) : (
                    <TrendingDown className="w-4 h-4 text-red-400" />
                  )}
                  <span className="font-medium">{trade.market}</span>
                  <span className={`px-2 py-1 rounded text-xs ${
                    trade.type === 'BUY' ? 'bg-green-400/10 text-green-400' : 'bg-red-400/10 text-red-400'
                  }`}>
                    {trade.type}
                  </span>
                </div>
                
                <button
                  onClick={() => handleCloseTrade(trade.tradeId)}
                  className="p-1 hover:bg-gray-700 rounded transition-colors"
                >
                  <X className="w-4 h-4 text-gray-400" />
                </button>
              </div>
              
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-gray-400">Entry Price:</span>
                  <div className="font-medium">${trade.entryPrice.toLocaleString()}</div>
                </div>
                <div>
                  <span className="text-gray-400">Current Price:</span>
                  <div className="font-medium">${currentPrice.toLocaleString()}</div>
                </div>
                <div>
                  <span className="text-gray-400">P&L:</span>
                  <div className={`font-medium ${pnl >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                    ${pnl.toFixed(2)} ({pnlPercent.toFixed(2)}%)
                  </div>
                </div>
                <div>
                  <span className="text-gray-400">Duration:</span>
                  <div className="font-medium">
                    {Math.floor((Date.now() - new Date(trade.timestamp).getTime()) / 3600000)}h
                  </div>
                </div>
              </div>
              
              <button
                onClick={() => handleCloseTrade(trade.tradeId)}
                className="w-full mt-3 py-2 bg-red-600 hover:bg-red-700 text-white rounded-md text-sm font-medium transition-colors"
              >
                Close Position
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};