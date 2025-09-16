import React, { useState, useEffect } from 'react';
import { useAccount, useWalletClient } from 'wagmi';
import Header from './components/Header';
import Hero from './components/Hero';
import NFTSelector from './components/NFTSelector';
import StoryGenerator from './components/StoryGenerator';
import GeneratedStory from './components/GeneratedStory';
import SubscriptionModal from './components/SubscriptionModal';
import { usePaymentContext } from './hooks/usePaymentContext';

function App() {
  const { isConnected } = useAccount();
  const [selectedNFT, setSelectedNFT] = useState(null);
  const [generatedStory, setGeneratedStory] = useState(null);
  const [showSubscriptionModal, setShowSubscriptionModal] = useState(false);
  const [subscriptionStatus, setSubscriptionStatus] = useState('free'); // 'free' or 'pro'
  const [storiesGenerated, setStoriesGenerated] = useState(0);

  const handleNFTSelect = (nft) => {
    setSelectedNFT(nft);
    setGeneratedStory(null);
  };

  const handleStoryGenerated = (story) => {
    const newCount = storiesGenerated + 1;
    setStoriesGenerated(newCount);
    setGeneratedStory(story);
    
    // Check if user needs to upgrade (free tier allows 1 story per week)
    if (subscriptionStatus === 'free' && newCount >= 1) {
      // In a real app, you'd check if a week has passed since last generation
      // For demo purposes, we'll show modal after 2nd story attempt
    }
  };

  const handleUpgradeAttempt = () => {
    if (subscriptionStatus === 'free' && storiesGenerated >= 1) {
      setShowSubscriptionModal(true);
    }
  };

  const handleSubscriptionUpgrade = () => {
    setSubscriptionStatus('pro');
    setShowSubscriptionModal(false);
    setStoriesGenerated(0); // Reset counter for pro users
  };

  return (
    <div className="min-h-screen bg-bg">
      <Header subscriptionStatus={subscriptionStatus} />
      
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {!isConnected ? (
          <Hero />
        ) : (
          <div className="space-y-8">
            <div className="text-center">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-text-primary mb-4">
                Craft Unique Lore for Your NFTs
              </h1>
              <p className="text-lg text-text-secondary max-w-2xl mx-auto">
                Transform your NFT collection into legendary characters with AI-powered storytelling
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="space-y-6">
                <NFTSelector 
                  selectedNFT={selectedNFT} 
                  onNFTSelect={handleNFTSelect}
                />
                
                {selectedNFT && (
                  <StoryGenerator 
                    nft={selectedNFT}
                    onStoryGenerated={handleStoryGenerated}
                    onUpgradeAttempt={handleUpgradeAttempt}
                    subscriptionStatus={subscriptionStatus}
                    storiesGenerated={storiesGenerated}
                  />
                )}
              </div>

              <div>
                {generatedStory && (
                  <GeneratedStory story={generatedStory} />
                )}
              </div>
            </div>
          </div>
        )}
      </main>

      {showSubscriptionModal && (
        <SubscriptionModal
          onClose={() => setShowSubscriptionModal(false)}
          onUpgrade={handleSubscriptionUpgrade}
        />
      )}
    </div>
  );
}

export default App;