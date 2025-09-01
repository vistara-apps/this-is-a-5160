import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Loader, Sparkles, Copy, Check } from 'lucide-react';
import { generateAIResponse } from '../services/openai';
import { useMarketData } from '../contexts/MarketDataContext';
import { useUser } from '../contexts/UserContext';
import { useToast } from '../components/common/Toast';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { Textarea } from '../components/common/Input';
import { useDebouncedCallback } from '../hooks/useDebounce';

export const ChatWindow = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'bot',
      content: 'Hello! I\'m your AI trading assistant. I can help you with market analysis, trading strategies, and portfolio management. What would you like to know?',
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [copiedMessageId, setCopiedMessageId] = useState(null);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const { markets } = useMarketData();
  const { user } = useUser();
  const toast = useToast();

  // Auto-resize textarea based on content
  const autoResizeTextarea = () => {
    if (inputRef.current) {
      inputRef.current.style.height = 'auto';
      inputRef.current.style.height = `${Math.min(inputRef.current.scrollHeight, 150)}px`;
    }
  };

  // Debounced auto-resize to avoid performance issues
  const debouncedResize = useDebouncedCallback(autoResizeTextarea, 100);

  // Handle input change
  const handleInputChange = (e) => {
    setInputValue(e.target.value);
    debouncedResize();
  };

  // Scroll to bottom of messages
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Reset textarea height when input is cleared
  useEffect(() => {
    if (inputValue === '' && inputRef.current) {
      inputRef.current.style.height = 'auto';
    }
  }, [inputValue]);

  // Copy message content to clipboard
  const copyToClipboard = (content, messageId) => {
    navigator.clipboard.writeText(content)
      .then(() => {
        setCopiedMessageId(messageId);
        toast.success('Message copied to clipboard');
        
        // Reset copied state after 2 seconds
        setTimeout(() => {
          setCopiedMessageId(null);
        }, 2000);
      })
      .catch(() => {
        toast.error('Failed to copy message');
      });
  };

  // Send message to AI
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

    // Reset textarea height
    if (inputRef.current) {
      inputRef.current.style.height = 'auto';
    }

    try {
      const aiResponse = await generateAIResponse(inputValue, {
        markets,
        userPreferences: user.preferences,
      });

      const botMessage = {
        id: Date.now() + 1,
        type: 'bot',
        content: aiResponse,
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.error('Error generating AI response:', error);
      const errorMessage = {
        id: Date.now() + 1,
        type: 'bot',
        content: 'I apologize, but I\'m having trouble processing your request right now. Please try again in a moment.',
        timestamp: new Date(),
        isError: true,
      };
      setMessages(prev => [...prev, errorMessage]);
      toast.error('Failed to generate AI response');
    } finally {
      setIsLoading(false);
    }
  };

  // Handle Enter key press
  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  // Suggestion chips
  const suggestions = [
    'What are the top trending markets today?',
    'Analyze Bitcoin technical indicators',
    'Help me plan a diversified portfolio',
    'What are the market risks right now?',
    'Explain market sentiment analysis',
  ];

  return (
    <div className="flex flex-col h-full bg-bg">
      <div className="bg-surface border-b border-gray-700 px-4 sm:px-6 py-4">
        <div className="flex items-center space-x-2 mb-1">
          <Sparkles className="w-5 h-5 text-accent" />
          <h1 className="text-xl font-semibold">AI Trading Assistant</h1>
        </div>
        <p className="text-sm text-text-secondary">Ask me anything about markets, trading, or your portfolio</p>
      </div>

      <div className="flex-1 overflow-y-auto px-3 sm:px-6 py-4 space-y-4 scrollbar-custom">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex items-start space-x-3 ${
              message.type === 'user' ? 'justify-end' : 'justify-start'
            } animate-fade-in`}
          >
            {message.type === 'bot' && (
              <div className={`w-8 h-8 ${message.isError ? 'bg-error' : 'bg-accent'} rounded-full flex items-center justify-center flex-shrink-0`}>
                <Bot className="w-4 h-4 text-black" />
              </div>
            )}
            
            <div
              className={`max-w-lg rounded-lg px-4 py-3 group ${
                message.type === 'user'
                  ? 'bg-primary text-white'
                  : message.isError 
                    ? 'bg-error/10 border border-error/30 text-white' 
                    : 'bg-surface text-text-primary'
              }`}
            >
              <div className="flex justify-between items-start">
                <p className="text-sm leading-relaxed whitespace-pre-wrap break-words">
                  {message.content}
                </p>
                
                {message.type === 'bot' && (
                  <button
                    onClick={() => copyToClipboard(message.content, message.id)}
                    className="ml-2 p-1 opacity-0 group-hover:opacity-100 transition-opacity rounded hover:bg-gray-700"
                    aria-label="Copy message"
                  >
                    {copiedMessageId === message.id ? (
                      <Check className="w-4 h-4 text-success" />
                    ) : (
                      <Copy className="w-4 h-4 text-gray-400" />
                    )}
                  </button>
                )}
              </div>
              
              <div className="text-xs opacity-70 mt-2 flex justify-between items-center">
                <span>{message.timestamp.toLocaleTimeString()}</span>
                {message.type === 'bot' && !message.isError && (
                  <span className="text-accent text-xs">AlphaFlow AI</span>
                )}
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
          <div className="flex items-start space-x-3 animate-fade-in">
            <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
              <Bot className="w-4 h-4 text-black" />
            </div>
            <div className="bg-surface rounded-lg px-4 py-3">
              <div className="flex items-center space-x-2">
                <Loader className="w-4 h-4 animate-spin" />
                <span className="text-sm text-text-secondary">Thinking...</span>
              </div>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      <Card className="border-t border-gray-700 rounded-none px-4 sm:px-6 py-4">
        <div className="flex items-start space-x-3">
          <div className="flex-1 relative">
            <Textarea
              ref={inputRef}
              id="chat-input"
              value={inputValue}
              onChange={handleInputChange}
              onKeyDown={handleKeyPress}
              placeholder="Ask me about markets, trading strategies, or portfolio management..."
              className="form-input min-h-[44px] pr-12 resize-none"
              containerClassName="mb-0"
              disabled={isLoading}
              rows={1}
            />
            <Button
              onClick={handleSendMessage}
              disabled={!inputValue.trim() || isLoading}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 p-2 text-gray-400 hover:text-white disabled:opacity-50 disabled:cursor-not-allowed bg-transparent hover:bg-transparent"
              aria-label="Send message"
            >
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </div>
        
        <div className="flex flex-wrap gap-2 mt-3 overflow-x-auto pb-1">
          {suggestions.map((suggestion, index) => (
            <button
              key={index}
              onClick={() => {
                setInputValue(suggestion);
                if (inputRef.current) {
                  inputRef.current.focus();
                  debouncedResize();
                }
              }}
              className="px-3 py-1 bg-gray-700 hover:bg-gray-600 rounded-full text-xs text-gray-300 transition-colors whitespace-nowrap"
            >
              {suggestion}
            </button>
          ))}
        </div>
      </Card>
    </div>
  );
};
