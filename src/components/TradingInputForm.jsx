import React, { useState } from 'react';
import { TrendingUp, TrendingDown, Wallet } from 'lucide-react';
import { useMarketData } from '../contexts/MarketDataContext';
import { useUser } from '../contexts/UserContext';
import { usePaymentContext } from '../hooks/usePaymentContext';

export const TradingInputForm = ({ selectedMarket, onMarketChange }) => {
  const [orderType, setOrderType] = useState('market');
  const [side, setSide] = useState('buy');
  const [amount, setAmount] = useState('');
  const [price, setPrice] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [paid, setPaid] = useState(false);
  
  const { markets, getMarketBySymbol } = useMarketData();
  const { addTrade } = useUser();
  const { createSession } = usePaymentContext();
  
  const currentMarket = getMarketBySymbol(selectedMarket);

  const handlePayment = async () => {
    try {
      await createSession();
      setPaid(true);
    } catch (error) {
      console.error('Payment failed:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!amount || (orderType === 'limit' && !price)) return;

    if (!paid) {
      await handlePayment();
      return;
    }

    setIsSubmitting(true);

    try {
      const trade = {
        market: selectedMarket,
        type: side.toUpperCase(),
        entryPrice: orderType === 'market' 
          ? currentMarket?.price 
          : parseFloat(price),
        status: 'OPEN',
        amount: parseFloat(amount),
      };

      addTrade(trade);
      
      // Reset form
      setAmount('');
      setPrice('');
      
      // Show success message (could be a toast)
      console.log('Trade executed successfully');
    } catch (error) {
      console.error('Trade execution failed:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!paid) {
    return (
      <div className="bg-surface rounded-lg p-6 shadow-card">
        <h3 className="text-lg font-semibold mb-4">Premium Trading Access</h3>
        <p className="text-gray-400 text-sm mb-4">
          Connect your wallet to access real-time trading with micro-payments for execution.
        </p>
        <button
          onClick={handlePayment}
          className="w-full py-3 bg-accent hover:bg-orange-500 text-black font-medium rounded-lg transition-colors flex items-center justify-center space-x-2"
        >
          <Wallet className="w-4 h-4" />
          <span>Connect & Pay to Trade</span>
        </button>
      </div>
    );
  }

  return (
    <div className="bg-surface rounded-lg p-6 shadow-card">
      <h3 className="text-lg font-semibold mb-4">Place Order</h3>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-2">Market</label>
          <select
            value={selectedMarket}
            onChange={(e) => onMarketChange(e.target.value)}
            className="w-full bg-gray-800 text-white px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
          >
            {markets.map((market) => (
              <option key={market.marketId} value={market.symbol}>
                {market.symbol} - ${market.price.toLocaleString()}
              </option>
            ))}
          </select>
        </div>

        <div className="flex space-x-2">
          <button
            onClick={() => setSide('buy')}
            className={`flex-1 py-2 rounded-md font-medium transition-colors ${
              side === 'buy'
                ? 'bg-green-600 text-white'
                : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
            }`}
          >
            <TrendingUp className="w-4 h-4 inline mr-1" />
            Buy
          </button>
          <button
            onClick={() => setSide('sell')}
            className={`flex-1 py-2 rounded-md font-medium transition-colors ${
              side === 'sell'
                ? 'bg-red-600 text-white'
                : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
            }`}
          >
            <TrendingDown className="w-4 h-4 inline mr-1" />
            Sell
          </button>
        </div>

        <div className="flex space-x-2">
          <button
            onClick={() => setOrderType('market')}
            className={`flex-1 py-2 rounded-md text-sm transition-colors ${
              orderType === 'market'
                ? 'bg-primary text-white'
                : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
            }`}
          >
            Market
          </button>
          <button
            onClick={() => setOrderType('limit')}
            className={`flex-1 py-2 rounded-md text-sm transition-colors ${
              orderType === 'limit'
                ? 'bg-primary text-white'
                : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
            }`}
          >
            Limit
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {orderType === 'limit' && (
            <div>
              <label className="block text-sm font-medium mb-2">Price</label>
              <input
                type="number"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="0.00"
                className="w-full bg-gray-800 text-white px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                step="0.01"
              />
            </div>
          )}

          <div>
            <label className="block text-sm font-medium mb-2">Amount</label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              className="w-full bg-gray-800 text-white px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              step="0.001"
              required
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting || !amount}
            className={`w-full py-3 rounded-md font-medium transition-colors ${
              side === 'buy'
                ? 'bg-green-600 hover:bg-green-700 text-white'
                : 'bg-red-600 hover:bg-red-700 text-white'
            } disabled:opacity-50 disabled:cursor-not-allowed`}
          >
            {isSubmitting ? 'Placing Order...' : `${side.toUpperCase()} ${selectedMarket}`}
          </button>
        </form>

        {currentMarket && (
          <div className="text-xs text-gray-400 space-y-1">
            <div>Current Price: ${currentMarket.price.toLocaleString()}</div>
            <div>24h Change: {currentMarket.change24h.toFixed(2)}%</div>
          </div>
        )}
      </div>
    </div>
  );
};