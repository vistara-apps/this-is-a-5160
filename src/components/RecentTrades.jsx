import React from 'react';
import { Clock, TrendingUp, TrendingDown } from 'lucide-react';
import { useUser } from '../contexts/UserContext';

export const RecentTrades = () => {
  const { trades } = useUser();

  const getStatusColor = (status) => {
    switch (status) {
      case 'OPEN':
        return 'text-blue-400 bg-blue-400/10';
      case 'CLOSED':
        return 'text-green-400 bg-green-400/10';
      case 'CANCELLED':
        return 'text-red-400 bg-red-400/10';
      default:
        return 'text-gray-400 bg-gray-400/10';
    }
  };

  const getTypeIcon = (type) => {
    return type === 'BUY' ? (
      <TrendingUp className="w-4 h-4 text-green-400" />
    ) : (
      <TrendingDown className="w-4 h-4 text-red-400" />
    );
  };

  return (
    <div className="bg-surface rounded-lg p-6 shadow-card">
      <div className="flex items-center space-x-2 mb-6">
        <Clock className="w-5 h-5 text-accent" />
        <h2 className="text-xl font-semibold">Recent Trades</h2>
      </div>
      
      <div className="space-y-3">
        {trades.slice(0, 5).map((trade) => (
          <div key={trade.tradeId} className="bg-gray-800 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center space-x-2">
                {getTypeIcon(trade.type)}
                <span className="font-medium">{trade.market}</span>
              </div>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(trade.status)}`}>
                {trade.status}
              </span>
            </div>
            
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-gray-400">Entry:</span>
                <div className="font-medium">${trade.entryPrice.toLocaleString()}</div>
              </div>
              {trade.exitPrice && (
                <div>
                  <span className="text-gray-400">Exit:</span>
                  <div className="font-medium">${trade.exitPrice.toLocaleString()}</div>
                </div>
              )}
            </div>
            
            <div className="text-xs text-gray-500 mt-2">
              {new Date(trade.timestamp).toLocaleString()}
            </div>
          </div>
        ))}
      </div>
      
      <button className="w-full mt-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors text-sm">
        View All Trades
      </button>
    </div>
  );
};