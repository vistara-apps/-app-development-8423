import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Sparkles, Wand2, BookOpen, Share2 } from 'lucide-react';

const Hero = () => {
  const features = [
    {
      icon: Wand2,
      title: "AI Story Generation",
      description: "Transform NFT traits into epic fantasy tales"
    },
    {
      icon: BookOpen,
      title: "Custom Lore",
      description: "Personalized stories that match your vision"
    },
    {
      icon: Share2,
      title: "Share & Embed",
      description: "Create stunning story cards for social media"
    }
  ];

  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center text-center">
      <div className="relative mb-8">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20 blur-3xl rounded-full"></div>
        <Sparkles className="relative w-24 h-24 text-accent mx-auto" />
      </div>

      <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-text-primary mb-6 max-w-4xl">
        Craft Unique Lore for Your{' '}
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
          NFTs
        </span>
      </h1>

      <p className="text-xl text-text-secondary mb-12 max-w-2xl">
        Transform your NFT collection into legendary characters with AI-powered storytelling. 
        Connect your wallet to begin forging epic tales.
      </p>

      <div className="mb-12">
        <ConnectButton.Custom>
          {({
            account,
            chain,
            openConnectModal,
            authenticationStatus,
            mounted,
          }) => {
            const ready = mounted && authenticationStatus !== 'loading';
            const connected =
              ready &&
              account &&
              chain &&
              (!authenticationStatus ||
                authenticationStatus === 'authenticated');

            return (
              <div
                {...(!ready && {
                  'aria-hidden': true,
                  'style': {
                    opacity: 0,
                    pointerEvents: 'none',
                    userSelect: 'none',
                  },
                })}
              >
                {(() => {
                  if (!connected) {
                    return (
                      <button
                        onClick={openConnectModal}
                        className="btn-primary text-lg px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-250"
                      >
                        Connect Wallet to Start
                      </button>
                    );
                  }
                })()}
              </div>
            );
          }}
        </ConnectButton.Custom>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl">
        {features.map((feature, index) => (
          <div key={index} className="card text-center group hover:bg-surface/80 transition-colors duration-250">
            <feature.icon className="w-12 h-12 text-accent mx-auto mb-4 group-hover:scale-110 transition-transform duration-250" />
            <h3 className="text-lg font-semibold text-text-primary mb-2">{feature.title}</h3>
            <p className="text-text-secondary">{feature.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Hero;