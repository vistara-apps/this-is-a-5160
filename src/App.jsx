import React, { useState, useEffect, lazy, Suspense } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { UserProvider } from './contexts/UserContext';
import { MarketDataProvider } from './contexts/MarketDataContext';
import { ThemeProvider } from './contexts/ThemeContext';
import { ToastProvider } from './components/common/Toast';

// Lazy load components for better performance
const Dashboard = lazy(() => import('./components/Dashboard').then(module => ({ default: module.Dashboard })));
const ChatWindow = lazy(() => import('./components/ChatWindow').then(module => ({ default: module.ChatWindow })));
const TradingInterface = lazy(() => import('./components/TradingInterface').then(module => ({ default: module.TradingInterface })));
const MarketResearch = lazy(() => import('./components/MarketResearch').then(module => ({ default: module.MarketResearch })));

// Loading fallback component
const LoadingFallback = () => (
  <div className="flex items-center justify-center h-full w-full bg-bg">
    <div className="animate-pulse flex flex-col items-center">
      <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mb-4">
        <svg className="w-8 h-8 text-white animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
      </div>
      <p className="text-white text-lg font-medium">Loading...</p>
    </div>
  </div>
);

function App() {
  const [activeView, setActiveView] = useState('dashboard');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Close mobile menu when view changes
  useEffect(() => {
    if (isMobileMenuOpen) {
      setIsMobileMenuOpen(false);
    }
  }, [activeView]);

  // Handle window resize for responsive behavior
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024 && isMobileMenuOpen) {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [isMobileMenuOpen]);

  const renderContent = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard />;
      case 'chat':
        return <ChatWindow />;
      case 'trading':
        return <TradingInterface />;
      case 'research':
        return <MarketResearch />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <ThemeProvider>
      <UserProvider>
        <MarketDataProvider>
          <ToastProvider>
            <div className="flex h-screen bg-bg text-text-primary">
              {/* Mobile sidebar overlay */}
              {isMobileMenuOpen && (
                <div 
                  className="fixed inset-0 bg-black bg-opacity-50 z-20 lg:hidden"
                  onClick={() => setIsMobileMenuOpen(false)}
                />
              )}
              
              {/* Sidebar - hidden on mobile unless menu is open */}
              <div className={`
                lg:relative fixed inset-y-0 left-0 z-30
                transform ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
                transition-transform duration-250 ease-in-out
              `}>
                <Sidebar 
                  activeView={activeView} 
                  setActiveView={setActiveView} 
                />
              </div>
              
              {/* Main content */}
              <div className="flex-1 flex flex-col">
                <Header 
                  onMenuToggle={() => setIsMobileMenuOpen(!isMobileMenuOpen)} 
                />
                <main className="flex-1 overflow-auto">
                  <Suspense fallback={<LoadingFallback />}>
                    {renderContent()}
                  </Suspense>
                </main>
              </div>
            </div>
          </ToastProvider>
        </MarketDataProvider>
      </UserProvider>
    </ThemeProvider>
  );
}

export default App;
