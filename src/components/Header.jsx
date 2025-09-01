import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Bell, Settings, User, Menu, Sun, Moon } from 'lucide-react';
import { useUser } from '../contexts/UserContext';
import { useTheme } from '../contexts/ThemeContext';
import { useToast } from '../components/common/Toast';

/**
 * Header component with navigation and user controls
 * 
 * @param {Object} props - Component props
 * @param {Function} props.onMenuToggle - Function to toggle mobile menu
 */
export const Header = ({ onMenuToggle }) => {
  const { user } = useUser();
  const { theme, toggleTheme } = useTheme();
  const toast = useToast();

  const handleNotificationClick = () => {
    toast.info('Notifications feature coming soon!');
  };

  const handleSettingsClick = () => {
    toast.info('Settings feature coming soon!');
  };

  return (
    <header className="bg-surface border-b border-gray-700 px-4 md:px-6 py-4 sticky top-0 z-10">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          {/* Mobile menu button - only visible on small screens */}
          <button 
            className="p-2 hover:bg-gray-700 rounded-lg transition-colors lg:hidden"
            onClick={onMenuToggle}
            aria-label="Toggle menu"
          >
            <Menu className="w-5 h-5 text-gray-300" />
          </button>
          
          <h1 className="text-xl md:text-2xl font-bold text-text-primary">AlphaFlow AI</h1>
          <span className="px-3 py-1 bg-accent text-black text-xs md:text-sm font-medium rounded-full">
            {user.subscriptionTier}
          </span>
        </div>
        
        <div className="flex items-center space-x-2 md:space-x-4">
          {/* Theme toggle */}
          <button 
            className="p-2 hover:bg-gray-700 rounded-lg transition-colors"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? (
              <Sun className="w-5 h-5 text-gray-300" />
            ) : (
              <Moon className="w-5 h-5 text-gray-300" />
            )}
          </button>
          
          {/* Notifications */}
          <button 
            className="p-2 hover:bg-gray-700 rounded-lg transition-colors"
            onClick={handleNotificationClick}
            aria-label="Notifications"
          >
            <Bell className="w-5 h-5 text-gray-300" />
          </button>
          
          {/* Settings - hidden on small screens */}
          <button 
            className="p-2 hover:bg-gray-700 rounded-lg transition-colors hidden md:block"
            onClick={handleSettingsClick}
            aria-label="Settings"
          >
            <Settings className="w-5 h-5 text-gray-300" />
          </button>
          
          {/* Wallet connect button */}
          <div className="hidden md:block">
            <ConnectButton />
          </div>
          
          {/* User profile */}
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <User className="w-4 h-4 text-white" />
            </div>
            <span className="text-sm font-medium hidden md:inline-block">{user.username}</span>
          </div>
        </div>
      </div>
    </header>
  );
};
