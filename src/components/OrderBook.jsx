import React from 'react';

const generateOrderBookData = () => {
  const basePrice = 42500;
  const bids = [];
  const asks = [];

  for (let i = 0; i < 10; i++) {
    bids.push({
      price: basePrice - (i + 1) * 10,
      amount: Math.random() * 2 + 0.1,
      total: 0,
    });
    asks.push({
      price: basePrice + (i + 1) * 10,
      amount: Math.random() * 2 + 0.1,
      total: 0,
    });
  }

  // Calculate cumulative totals
  let bidTotal = 0;
  let askTotal = 0;
  
  bids.forEach(bid => {
    bidTotal += bid.amount;
    bid.total = bidTotal;
  });
  
  asks.forEach(ask => {
    askTotal += ask.amount;
    ask.total = askTotal;
  });

  return { bids, asks };
};

export const OrderBook = ({ selectedMarket }) => {
  const { bids, asks } = generateOrderBookData();

  return (
    <div className="bg-surface rounded-lg p-4 shadow-card">
      <h3 className="text-lg font-semibold mb-4">Order Book</h3>
      
      <div className="space-y-4">
        {/* Asks (Sell Orders) */}
        <div>
          <div className="text-xs text-gray-400 grid grid-cols-3 gap-2 mb-2">
            <span>Price</span>
            <span>Amount</span>
            <span>Total</span>
          </div>
          <div className="space-y-1">
            {asks.slice(0, 5).reverse().map((ask, index) => (
              <div 
                key={index}
                className="text-xs grid grid-cols-3 gap-2 py-1 hover:bg-gray-700 rounded"
              >
                <span className="text-red-400">${ask.price.toLocaleString()}</span>
                <span className="text-gray-300">{ask.amount.toFixed(4)}</span>
                <span className="text-gray-400">{ask.total.toFixed(4)}</span>
              </div>
            ))}
          </div>
        </div>
        
        {/* Spread */}
        <div className="border-t border-gray-600 pt-2">
          <div className="text-center text-sm">
            <div className="text-white font-medium">42,500.00</div>
            <div className="text-xs text-gray-400">Spread: $20.00</div>
          </div>
        </div>
        
        {/* Bids (Buy Orders) */}
        <div>
          <div className="space-y-1">
            {bids.slice(0, 5).map((bid, index) => (
              <div 
                key={index}
                className="text-xs grid grid-cols-3 gap-2 py-1 hover:bg-gray-700 rounded"
              >
                <span className="text-green-400">${bid.price.toLocaleString()}</span>
                <span className="text-gray-300">{bid.amount.toFixed(4)}</span>
                <span className="text-gray-400">{bid.total.toFixed(4)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};