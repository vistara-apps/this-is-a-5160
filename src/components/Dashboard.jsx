import React from 'react';
import { MarketOverview } from './MarketOverview';
import { PortfolioSummary } from './PortfolioSummary';
import { AIInsights } from './AIInsights';
import { RecentTrades } from './RecentTrades';
import { QuickActions } from './QuickActions';

export const Dashboard = () => {
  return (
    <div className="p-6 space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <MarketOverview />
        </div>
        <div>
          <PortfolioSummary />
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <AIInsights />
        <RecentTrades />
      </div>
      
      <QuickActions />
    </div>
  );
};