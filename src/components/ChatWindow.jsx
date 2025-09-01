import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Loader, Zap, RefreshCw, Sparkles } from 'lucide-react';
import { generateAIResponse, generateTradingStrategy } from '../services/openai';
import { useMarketData } from '../contexts/MarketDataContext';
import { useUser } from '../contexts/UserContext';

export const ChatWindow = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'bot',
      content: 'Hello! I\'m your AI trading assistant powered by real-time market data. I can help you with market analysis, trading strategies, and portfolio management. What would you like to know?',
      timestamp: new Date(),
      source: 'ai',
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [useCrewAI, setUseCrewAI] = useState(false);
  const messagesEndRef = useRef(null);
  const { markets, dexPairs, refreshMarketData, searchMarkets } = useMarketData();
  const { user } = useUser();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputValue.trim() || isLoading) return;

    const userMessage = {
      id: Date.now(),
      type: 'user',
      content: inputValue,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    try {
      // Check if the user is asking for market data
      const isMarketQuery = inputValue.toLowerCase().includes('market') || 
                           inputValue.toLowerCase().includes('price') || 
                           inputValue.toLowerCase().includes('token') ||
                           inputValue.toLowerCase().includes('coin');
      
      // If it's a market query, refresh the market data first
      if (isMarketQuery) {
        await refreshMarketData();
      }
      
      // Check if the user is searching for a specific token/coin
      const searchTerms = inputValue.match(/(?:about|for|on|of)\s+([a-zA-Z0-9]+)/i);
      let relevantMarketData = [...markets];
      
      if (searchTerms && searchTerms[1]) {
        const searchResults = searchMarkets(searchTerms[1]);
        if (searchResults.length > 0) {
          relevantMarketData = searchResults;
        }
      }
      
      // Combine market data with DEX pairs for context
      const combinedMarketData = {
        centralizedExchanges: markets.slice(0, 10),
        decentralizedExchanges: dexPairs.slice(0, 10),
        userQuery: inputValue,
      };
      
      // Generate AI response with enhanced context
      const aiResponse = await generateAIResponse(inputValue, {
        markets: relevantMarketData,
        dexPairs: dexPairs.slice(0, 5),
        userPreferences: user.preferences,
        combinedMarketData,
      }, useCrewAI);

      const botMessage = {
        id: Date.now() + 1,
        type: 'bot',
        content: aiResponse,
        timestamp: new Date(),
        source: useCrewAI ? 'crewai' : 'ai',
      };

      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.error('Error generating AI response:', error);
      const errorMessage = {
        id: Date.now() + 1,
        type: 'bot',
        content: 'I apologize, but I\'m having trouble processing your request right now. Please try again in a moment.',
        timestamp: new Date(),
        source: 'error',
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleGenerateStrategy = async () => {
    if (isLoading) return;
    
    setIsLoading(true);
    
    try {
      const userMessage = {
        id: Date.now(),
        type: 'user',
        content: 'Generate a personalized trading strategy for me based on current market conditions.',
        timestamp: new Date(),
      };
      
      setMessages(prev => [...prev, userMessage]);
      
      // Refresh market data to ensure we have the latest information
      await refreshMarketData();
      
      // Generate a personalized trading strategy
      const strategyResponse = await generateTradingStrategy(user.preferences, {
        markets: markets.slice(0, 10),
        dexPairs: dexPairs.slice(0, 5),
      });
      
      const botMessage = {
        id: Date.now() + 1,
        type: 'bot',
        content: strategyResponse,
        timestamp: new Date(),
        source: 'strategy',
      };
      
      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.error('Error generating trading strategy:', error);
      const errorMessage = {
        id: Date.now() + 1,
        type: 'bot',
        content: 'I apologize, but I\'m having trouble generating a trading strategy right now. Please try again in a moment.',
        timestamp: new Date(),
        source: 'error',
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="flex flex-col h-full bg-bg">
      <div className="bg-surface border-b border-gray-700 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-semibold">AI Trading Assistant</h1>
            <p className="text-sm text-gray-400">Powered by real-time market data and AI</p>
          </div>
          <div className="flex items-center space-x-2">
            <button 
              onClick={() => setUseCrewAI(!useCrewAI)}
              className={`flex items-center space-x-1 px-3 py-1 rounded-full text-xs transition-colors ${
                useCrewAI 
                  ? 'bg-accent text-black' 
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              }`}
            >
              <Sparkles className="w-3 h-3" />
              <span>{useCrewAI ? 'CrewAI: ON' : 'CrewAI: OFF'}</span>
            </button>
            <button 
              onClick={refreshMarketData}
              className="p-2 text-gray-400 hover:text-white rounded-full hover:bg-gray-700 transition-colors"
              title="Refresh market data"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4 scrollbar-hide">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex items-start space-x-3 ${
              message.type === 'user' ? 'justify-end' : 'justify-start'
            }`}
          >
            {message.type === 'bot' && (
              <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                message.source === 'crewai' ? 'bg-purple-500' : 
                message.source === 'strategy' ? 'bg-green-500' : 
                'bg-accent'
              }`}>
                {message.source === 'crewai' ? (
                  <Sparkles className="w-4 h-4 text-white" />
                ) : message.source === 'strategy' ? (
                  <Zap className="w-4 h-4 text-white" />
                ) : (
                  <Bot className="w-4 h-4 text-black" />
                )}
              </div>
            )}
            
            <div
              className={`max-w-lg rounded-lg px-4 py-3 ${
                message.type === 'user'
                  ? 'bg-primary text-white'
                  : message.source === 'crewai'
                  ? 'bg-purple-900/50 text-gray-100 border border-purple-700'
                  : message.source === 'strategy'
                  ? 'bg-green-900/50 text-gray-100 border border-green-700'
                  : 'bg-surface text-gray-100'
              }`}
            >
              {message.source === 'crewai' && (
                <div className="flex items-center space-x-1 mb-2 text-xs text-purple-400">
                  <Sparkles className="w-3 h-3" />
                  <span>CrewAI Enhanced Response</span>
                </div>
              )}
              
              {message.source === 'strategy' && (
                <div className="flex items-center space-x-1 mb-2 text-xs text-green-400">
                  <Zap className="w-3 h-3" />
                  <span>Personalized Trading Strategy</span>
                </div>
              )}
              
              <p className="text-sm leading-relaxed whitespace-pre-wrap">
                {message.content}
              </p>
              <div className="text-xs opacity-70 mt-2">
                {message.timestamp.toLocaleTimeString()}
              </div>
            </div>
            
            {message.type === 'user' && (
              <div className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center flex-shrink-0">
                <User className="w-4 h-4 text-white" />
              </div>
            )}
          </div>
        ))}
        
        {isLoading && (
          <div className="flex items-start space-x-3">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
              useCrewAI ? 'bg-purple-500' : 'bg-accent'
            }`}>
              {useCrewAI ? (
                <Sparkles className="w-4 h-4 text-white" />
              ) : (
                <Bot className="w-4 h-4 text-black" />
              )}
            </div>
            <div className="bg-surface rounded-lg px-4 py-3">
              <div className="flex items-center space-x-2">
                <Loader className="w-4 h-4 animate-spin" />
                <span className="text-sm text-gray-400">
                  {useCrewAI ? 'Analyzing with CrewAI...' : 'Thinking...'}
                </span>
              </div>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      <div className="bg-surface border-t border-gray-700 px-6 py-4">
        <div className="flex items-center space-x-3">
          <button
            onClick={handleGenerateStrategy}
            disabled={isLoading}
            className="bg-green-600 hover:bg-green-700 text-white px-3 py-2 rounded-lg flex items-center space-x-1 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            title="Generate a personalized trading strategy"
          >
            <Zap className="w-4 h-4" />
            <span className="text-sm">Strategy</span>
          </button>
          
          <div className="flex-1 relative">
            <textarea
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask me about markets, trading strategies, or portfolio management..."
              className="w-full bg-gray-800 text-white rounded-lg px-4 py-3 pr-12 resize-none focus:outline-none focus:ring-2 focus:ring-primary"
              rows={1}
              disabled={isLoading}
            />
            <button
              onClick={handleSendMessage}
              disabled={!inputValue.trim() || isLoading}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 p-2 text-gray-400 hover:text-white disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
        
        <div className="flex flex-wrap gap-2 mt-3">
          {[
            'What are the top trending tokens today?',
            'Analyze Bitcoin technical indicators',
            'Compare Ethereum and Solana',
            'What are the market risks right now?',
            'Show me trending DEX pairs',
            'Recommend low-cap gems',
          ].map((suggestion, index) => (
            <button
              key={index}
              onClick={() => setInputValue(suggestion)}
              className="px-3 py-1 bg-gray-700 hover:bg-gray-600 rounded-full text-xs text-gray-300 transition-colors"
            >
              {suggestion}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
