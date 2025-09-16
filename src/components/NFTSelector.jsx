import React, { useState, useEffect } from 'react';
import { useAccount } from 'wagmi';
import { Image, Loader2 } from 'lucide-react';

// Mock NFT data for demo purposes
const mockNFTs = [
  {
    tokenId: "1",
    contractAddress: "0x1234...",
    name: "Mystic Dragon #1",
    traits: {
      "Background": "Volcanic Cavern",
      "Species": "Ancient Dragon",
      "Element": "Fire",
      "Rarity": "Legendary",
      "Power Level": "9000"
    },
    imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop&auto=format"
  },
  {
    tokenId: "2",
    contractAddress: "0x1234...",
    name: "Shadow Warrior #42",
    traits: {
      "Background": "Moonlit Forest",
      "Class": "Assassin",
      "Weapon": "Shadow Blade",
      "Rarity": "Epic",
      "Stealth": "Master"
    },
    imageUrl: "https://images.unsplash.com/photo-1551269901-5c5e14c25df7?w=400&h=400&fit=crop&auto=format"
  },
  {
    tokenId: "3",
    contractAddress: "0x1234...",
    name: "Crystal Mage #777",
    traits: {
      "Background": "Crystal Sanctum",
      "Class": "Wizard",
      "Element": "Ice",
      "Rarity": "Rare",
      "Mana": "Infinite"
    },
    imageUrl: "https://images.unsplash.com/photo-1634666762134-2a3b93fa0ad1?w=400&h=400&fit=crop&auto=format"
  }
];

const NFTSelector = ({ selectedNFT, onNFTSelect }) => {
  const { address } = useAccount();
  const [nfts, setNfts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (address) {
      // Simulate API call to fetch NFTs
      setLoading(true);
      setTimeout(() => {
        setNfts(mockNFTs);
        setLoading(false);
      }, 1000);
    }
  }, [address]);

  if (loading) {
    return (
      <div className="card">
        <h2 className="text-xl font-semibold text-text-primary mb-4">Your NFT Collection</h2>
        <div className="flex items-center justify-center py-12">
          <Loader2 className="w-8 h-8 text-accent animate-spin" />
          <span className="ml-3 text-text-secondary">Loading your NFTs...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      <h2 className="text-xl font-semibold text-text-primary mb-4">Your NFT Collection</h2>
      
      {nfts.length === 0 ? (
        <div className="text-center py-12">
          <Image className="w-16 h-16 text-text-secondary mx-auto mb-4" />
          <p className="text-text-secondary">No NFTs found in your wallet</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {nfts.map((nft) => (
            <div
              key={`${nft.contractAddress}-${nft.tokenId}`}
              onClick={() => onNFTSelect(nft)}
              className={`p-4 rounded-lg border-2 cursor-pointer transition-all duration-250 hover:scale-105 ${
                selectedNFT?.tokenId === nft.tokenId
                  ? 'border-accent bg-accent/10'
                  : 'border-gray-600 hover:border-accent/50'
              }`}
            >
              <img
                src={nft.imageUrl}
                alt={nft.name}
                className="w-full aspect-square object-cover rounded-md mb-3"
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/400x400?text=NFT';
                }}
              />
              <h3 className="font-semibold text-text-primary mb-2">{nft.name}</h3>
              <div className="space-y-1">
                {Object.entries(nft.traits).slice(0, 2).map(([key, value]) => (
                  <div key={key} className="flex justify-between text-sm">
                    <span className="text-text-secondary">{key}:</span>
                    <span className="text-text-primary font-medium">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default NFTSelector;