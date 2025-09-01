import React from 'react';
import { 
  BarChart3, 
  MessageSquare, 
  TrendingUp, 
  Search, 
  Wallet,
  Home,
  Settings,
  HelpCircle,
  LogOut
} from 'lucide-react';
import { useToast } from '../components/common/Toast';

const menuItems = [
  { id: 'dashboard', label: 'Dashboard', icon: Home },
  { id: 'chat', label: 'AI Chat', icon: MessageSquare },
  { id: 'trading', label: 'Trading', icon: TrendingUp },
  { id: 'research', label: 'Research', icon: Search },
  { id: 'portfolio', label: 'Portfolio', icon: Wallet, comingSoon: true },
  { id: 'analytics', label: 'Analytics', icon: BarChart3, comingSoon: true },
];

/**
 * Sidebar navigation component
 * 
 * @param {Object} props - Component props
 * @param {string} props.activeView - Currently active view
 * @param {Function} props.setActiveView - Function to set active view
 */
export const Sidebar = ({ activeView, setActiveView }) => {
  const toast = useToast();

  const handleComingSoonClick = (label) => {
    toast.info(`${label} feature coming soon!`);
  };

  const handleSettingsClick = () => {
    toast.info('Settings feature coming soon!');
  };

  const handleHelpClick = () => {
    toast.info('Help center coming soon!');
  };

  return (
    <div className="w-64 h-full bg-surface border-r border-gray-700 flex flex-col overflow-hidden">
      <div className="p-4 md:p-6">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
            <TrendingUp className="w-5 h-5 text-black" />
          </div>
          <span className="font-bold text-lg">AlphaFlow</span>
        </div>
      </div>
      
      <nav className="flex-1 px-4 overflow-y-auto scrollbar-custom">
        <ul className="space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.id}>
                <button
                  onClick={() => item.comingSoon ? handleComingSoonClick(item.label) : setActiveView(item.id)}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-lg transition-colors ${
                    activeView === item.id
                      ? 'bg-primary text-white'
                      : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                  }`}
                  aria-current={activeView === item.id ? 'page' : undefined}
                >
                  <div className="flex items-center space-x-3">
                    <Icon className="w-5 h-5" />
                    <span>{item.label}</span>
                  </div>
                  
                  {item.comingSoon && (
                    <span className="text-xs px-1.5 py-0.5 bg-gray-700 text-gray-300 rounded-full">Soon</span>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
        
        <div className="mt-6 mb-2">
          <h3 className="px-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">
            Support
          </h3>
        </div>
        
        <ul className="space-y-1">
          <li>
            <button
              onClick={handleHelpClick}
              className="w-full flex items-center space-x-3 px-3 py-2 text-gray-300 hover:bg-gray-700 hover:text-white rounded-lg transition-colors"
            >
              <HelpCircle className="w-5 h-5" />
              <span>Help Center</span>
            </button>
          </li>
        </ul>
      </nav>
      
      <div className="p-4 border-t border-gray-700 space-y-2">
        <button 
          className="w-full flex items-center space-x-3 px-3 py-2 text-gray-300 hover:bg-gray-700 hover:text-white rounded-lg transition-colors"
          onClick={handleSettingsClick}
        >
          <Settings className="w-5 h-5" />
          <span>Settings</span>
        </button>
        
        <button className="w-full flex items-center space-x-3 px-3 py-2 text-gray-300 hover:bg-error hover:text-white rounded-lg transition-colors">
          <LogOut className="w-5 h-5" />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );
};
