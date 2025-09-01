import React from 'react';
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer } from 'recharts';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { useMarketData } from '../contexts/MarketDataContext';

const generateChartData = () => {
  const data = [];
  for (let i = 0; i < 24; i++) {
    data.push({
      time: i,
      value: 42000 + Math.random() * 2000 + Math.sin(i * 0.5) * 1000,
    });
  }
  return data;
};

export const MarketOverview = () => {
  const { markets } = useMarketData();
  const chartData = generateChartData();

  return (
    <div className="bg-surface rounded-lg p-6 shadow-card">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold">Market Overview</h2>
        <select className="bg-gray-700 text-white px-3 py-1 rounded-md text-sm">
          <option>24H</option>
          <option>7D</option>
          <option>30D</option>
        </select>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {markets.slice(0, 3).map((market) => (
          <div key={market.marketId} className="bg-gray-800 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="font-medium">{market.symbol}</span>
              <div className={`flex items-center space-x-1 ${
                market.change24h >= 0 ? 'text-green-400' : 'text-red-400'
              }`}>
                {market.change24h >= 0 ? (
                  <TrendingUp className="w-4 h-4" />
                ) : (
                  <TrendingDown className="w-4 h-4" />
                )}
                <span className="text-sm">{market.change24h.toFixed(2)}%</span>
              </div>
            </div>
            <div className="text-lg font-bold">${market.price.toLocaleString()}</div>
            <div className="text-sm text-gray-400">Vol: {market.volume}</div>
          </div>
        ))}
      </div>
      
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData}>
            <XAxis dataKey="time" axisLine={false} tickLine={false} />
            <YAxis hide />
            <Line 
              type="monotone" 
              dataKey="value" 
              stroke="hsl(30, 90%, 55%)" 
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};