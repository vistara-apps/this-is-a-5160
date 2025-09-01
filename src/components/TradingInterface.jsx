import React, { useState } from 'react';
import { TradingInputForm } from './TradingInputForm';
import { OrderBook } from './OrderBook';
import { TradingChart } from './TradingChart';
import { PositionManager } from './PositionManager';

export const TradingInterface = () => {
  const [selectedMarket, setSelectedMarket] = useState('BTC/USD');

  return (
    <div className="h-full bg-bg">
      <div className="bg-surface border-b border-gray-700 px-6 py-4">
        <h1 className="text-xl font-semibold">Trading Interface</h1>
        <p className="text-sm text-gray-400">Execute trades with real-time market data</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 p-6 h-full">
        <div className="lg:col-span-3 space-y-6">
          <TradingChart selectedMarket={selectedMarket} />
          <PositionManager />
        </div>
        
        <div className="space-y-6">
          <TradingInputForm 
            selectedMarket={selectedMarket}
            onMarketChange={setSelectedMarket}
          />
          <OrderBook selectedMarket={selectedMarket} />
        </div>
      </div>
    </div>
  );
};