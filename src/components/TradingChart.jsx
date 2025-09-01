import React from 'react';
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, ReferenceLine } from 'recharts';

const generateTradingData = () => {
  const data = [];
  let basePrice = 42500;
  
  for (let i = 0; i < 100; i++) {
    basePrice += (Math.random() - 0.5) * 200;
    data.push({
      time: i,
      price: basePrice,
      volume: Math.random() * 1000 + 500,
    });
  }
  return data;
};

export const TradingChart = ({ selectedMarket }) => {
  const data = generateTradingData();
  const currentPrice = data[data.length - 1]?.price || 42500;

  return (
    <div className="bg-surface rounded-lg p-6 shadow-card">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-semibold">{selectedMarket}</h2>
          <div className="flex items-center space-x-4 mt-1">
            <span className="text-2xl font-bold">${currentPrice.toLocaleString()}</span>
            <span className="text-green-400 text-sm">+2.45%</span>
          </div>
        </div>
        
        <div className="flex space-x-2">
          {['1m', '5m', '15m', '1h', '4h', '1d'].map((timeframe) => (
            <button
              key={timeframe}
              className="px-3 py-1 text-xs bg-gray-700 hover:bg-gray-600 rounded transition-colors"
            >
              {timeframe}
            </button>
          ))}
        </div>
      </div>
      
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <XAxis 
              dataKey="time" 
              axisLine={false} 
              tickLine={false}
              tick={{ fontSize: 12, fill: '#9CA3AF' }}
            />
            <YAxis 
              domain={['dataMin - 100', 'dataMax + 100']}
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: '#9CA3AF' }}
              tickFormatter={(value) => `$${value.toLocaleString()}`}
            />
            <ReferenceLine 
              y={currentPrice} 
              stroke="#F59E0B" 
              strokeDasharray="5 5"
              label={{ value: "Current", position: "insideTopRight" }}
            />
            <Line 
              type="monotone" 
              dataKey="price" 
              stroke="#3B82F6" 
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 4, fill: '#3B82F6' }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
      
      <div className="grid grid-cols-4 gap-4 mt-4 text-sm">
        <div>
          <span className="text-gray-400">24h High</span>
          <div className="font-medium">$43,250</div>
        </div>
        <div>
          <span className="text-gray-400">24h Low</span>
          <div className="font-medium">$41,800</div>
        </div>
        <div>
          <span className="text-gray-400">Volume</span>
          <div className="font-medium">1.2B</div>
        </div>
        <div>
          <span className="text-gray-400">Market Cap</span>
          <div className="font-medium">830B</div>
        </div>
      </div>
    </div>
  );
};