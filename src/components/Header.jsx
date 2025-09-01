import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Bell, Settings, User } from 'lucide-react';
import { useUser } from '../contexts/UserContext';

export const Header = () => {
  const { user } = useUser();

  return (
    <header className="bg-surface border-b border-gray-700 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <h1 className="text-2xl font-bold text-white">AlphaFlow AI</h1>
          <span className="px-3 py-1 bg-accent text-black text-sm font-medium rounded-full">
            {user.subscriptionTier}
          </span>
        </div>
        
        <div className="flex items-center space-x-4">
          <button className="p-2 hover:bg-gray-700 rounded-lg transition-colors">
            <Bell className="w-5 h-5 text-gray-300" />
          </button>
          <button className="p-2 hover:bg-gray-700 rounded-lg transition-colors">
            <Settings className="w-5 h-5 text-gray-300" />
          </button>
          <ConnectButton />
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <User className="w-4 h-4 text-white" />
            </div>
            <span className="text-sm font-medium">{user.username}</span>
          </div>
        </div>
      </div>
    </header>
  );
};