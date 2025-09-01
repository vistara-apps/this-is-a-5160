import React from 'react';
import { MessageSquare, TrendingUp, Search, Zap } from 'lucide-react';

const actions = [
  {
    id: 'chat',
    title: 'Ask AI Assistant',
    description: 'Get market insights and trading advice',
    icon: MessageSquare,
    color: 'bg-blue-500',
  },
  {
    id: 'trade',
    title: 'Quick Trade',
    description: 'Execute a trade in seconds',
    icon: TrendingUp,
    color: 'bg-green-500',
  },
  {
    id: 'research',
    title: 'Market Research',
    description: 'Deep dive into market analysis',
    icon: Search,
    color: 'bg-purple-500',
  },
  {
    id: 'alerts',
    title: 'Set Price Alert',
    description: 'Get notified on price movements',
    icon: Zap,
    color: 'bg-yellow-500',
  },
];

export const QuickActions = () => {
  return (
    <div className="bg-surface rounded-lg p-6 shadow-card">
      <h2 className="text-xl font-semibold mb-6">Quick Actions</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {actions.map((action) => {
          const Icon = action.icon;
          return (
            <button
              key={action.id}
              className="bg-gray-800 hover:bg-gray-700 rounded-lg p-4 transition-colors text-left group"
            >
              <div className={`w-10 h-10 ${action.color} rounded-lg flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                <Icon className="w-5 h-5 text-white" />
              </div>
              <h3 className="font-medium mb-1">{action.title}</h3>
              <p className="text-sm text-gray-400">{action.description}</p>
            </button>
          );
        })}
      </div>
    </div>
  );
};