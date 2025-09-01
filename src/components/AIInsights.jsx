import React from 'react';
import { Brain, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { useMarketData } from '../contexts/MarketDataContext';

export const AIInsights = () => {
  const { insights } = useMarketData();

  const getInsightIcon = (type) => {
    switch (type) {
      case 'BULLISH':
        return <TrendingUp className="w-4 h-4 text-green-400" />;
      case 'BEARISH':
        return <TrendingDown className="w-4 h-4 text-red-400" />;
      default:
        return <Minus className="w-4 h-4 text-yellow-400" />;
    }
  };

  const getInsightColor = (type) => {
    switch (type) {
      case 'BULLISH':
        return 'border-green-400';
      case 'BEARISH':
        return 'border-red-400';
      default:
        return 'border-yellow-400';
    }
  };

  return (
    <div className="bg-surface rounded-lg p-6 shadow-card">
      <div className="flex items-center space-x-2 mb-6">
        <Brain className="w-5 h-5 text-accent" />
        <h2 className="text-xl font-semibold">AI Insights</h2>
      </div>
      
      <div className="space-y-4">
        {insights.map((insight) => (
          <div 
            key={insight.insightId} 
            className={`border-l-4 ${getInsightColor(insight.type)} bg-gray-800 p-4 rounded-r-lg`}
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center space-x-2">
                {getInsightIcon(insight.type)}
                <span className="font-medium">{insight.type}</span>
              </div>
              <div className="flex items-center space-x-1">
                <span className="text-xs text-gray-400">Confidence:</span>
                <span className="text-sm font-medium">
                  {Math.round(insight.confidenceScore * 100)}%
                </span>
              </div>
            </div>
            <p className="text-sm text-gray-300 leading-relaxed">
              {insight.summary}
            </p>
            <div className="text-xs text-gray-500 mt-2">
              {new Date(insight.generatedAt).toLocaleTimeString()}
            </div>
          </div>
        ))}
        
        <button className="w-full py-2 bg-primary hover:bg-blue-600 rounded-lg transition-colors text-sm font-medium">
          Generate New Insights
        </button>
      </div>
    </div>
  );
};