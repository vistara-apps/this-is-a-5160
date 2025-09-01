import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { Dashboard } from './components/Dashboard';
import { ChatWindow } from './components/ChatWindow';
import { TradingInterface } from './components/TradingInterface';
import { MarketResearch } from './components/MarketResearch';
import { UserProvider } from './contexts/UserContext';
import { MarketDataProvider } from './contexts/MarketDataContext';

function App() {
  const [activeView, setActiveView] = useState('dashboard');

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
    <UserProvider>
      <MarketDataProvider>
        <div className="flex h-screen bg-bg text-white">
          <Sidebar activeView={activeView} setActiveView={setActiveView} />
          <div className="flex-1 flex flex-col">
            <Header />
            <main className="flex-1 overflow-auto">
              {renderContent()}
            </main>
          </div>
        </div>
      </MarketDataProvider>
    </UserProvider>
  );
}

export default App;