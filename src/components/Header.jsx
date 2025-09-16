import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Crown, Sparkles } from 'lucide-react';

const Header = ({ subscriptionStatus }) => {
  return (
    <header className="border-b border-gray-800 bg-surface/50 backdrop-blur-sm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-3">
            <div className="relative">
              <Sparkles className="w-8 h-8 text-accent" />
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-secondary rounded-full animate-pulse"></div>
            </div>
            <div>
              <h1 className="text-xl font-bold text-text-primary">FantasyForge</h1>
              <p className="text-xs text-text-secondary">AI-Powered NFT Lore</p>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            {subscriptionStatus === 'pro' && (
              <div className="flex items-center space-x-2 bg-secondary/20 text-secondary px-3 py-1 rounded-full text-sm font-medium">
                <Crown className="w-4 h-4" />
                <span>Pro</span>
              </div>
            )}
            
            <ConnectButton
              chainStatus="icon"
              accountStatus={{
                smallScreen: 'avatar',
                largeScreen: 'full',
              }}
              showBalance={{
                smallScreen: false,
                largeScreen: true,
              }}
            />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;