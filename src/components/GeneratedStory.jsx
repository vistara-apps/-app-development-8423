import React, { useState } from 'react';
import { Share2, Download, Copy, Check } from 'lucide-react';

const GeneratedStory = ({ story }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(story.content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text:', err);
    }
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `${story.nft.name} - FantasyForge Story`,
        text: story.content.substring(0, 200) + '...',
        url: window.location.href,
      });
    } else {
      handleCopy();
    }
  };

  return (
    <div className="card animate-slide-up">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-text-primary">Your Generated Story</h2>
        <div className="flex space-x-2">
          <button
            onClick={handleCopy}
            className="p-2 text-text-secondary hover:text-accent transition-colors duration-250"
            title="Copy to clipboard"
          >
            {copied ? <Check className="w-5 h-5 text-green-400" /> : <Copy className="w-5 h-5" />}
          </button>
          <button
            onClick={handleShare}
            className="p-2 text-text-secondary hover:text-accent transition-colors duration-250"
            title="Share story"
          >
            <Share2 className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Story Metadata */}
      <div className="bg-bg rounded-lg p-4 mb-4">
        <div className="flex items-center space-x-4 mb-3">
          <img
            src={story.nft.imageUrl}
            alt={story.nft.name}
            className="w-16 h-16 rounded-lg object-cover"
          />
          <div>
            <h3 className="font-semibold text-text-primary">{story.nft.name}</h3>
            <p className="text-sm text-text-secondary capitalize">
              {story.tone} • {new Date(story.createdAt).toLocaleDateString()}
            </p>
          </div>
        </div>
        
        {story.prompt && (
          <div className="border-t border-gray-700 pt-3">
            <p className="text-sm text-text-secondary">
              <span className="font-medium">Prompt:</span> {story.prompt}
            </p>
          </div>
        )}
      </div>

      {/* Story Content */}
      <div className="prose prose-invert max-w-none">
        <div className="bg-surface/50 rounded-lg p-6 border border-gray-700">
          <div className="text-text-primary leading-relaxed whitespace-pre-wrap">
            {story.content}
          </div>
        </div>
      </div>

      {/* Story Card Preview */}
      <div className="mt-6 bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg p-4">
        <h3 className="text-sm font-medium text-text-primary mb-3">Shareable Story Card</h3>
        <div className="bg-surface rounded-lg p-4 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10"></div>
          <div className="relative">
            <div className="flex items-center space-x-3 mb-3">
              <img
                src={story.nft.imageUrl}
                alt={story.nft.name}
                className="w-12 h-12 rounded-lg object-cover"
              />
              <div>
                <h4 className="font-semibold text-text-primary">{story.nft.name}</h4>
                <p className="text-xs text-text-secondary">FantasyForge Story</p>
              </div>
            </div>
            <p className="text-sm text-text-primary line-clamp-3">
              {story.content.substring(0, 150)}...
            </p>
            <div className="mt-3 flex items-center justify-between">
              <span className="text-xs text-accent capitalize">{story.tone} Tale</span>
              <span className="text-xs text-text-secondary">🔗 fantasyforge.app</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GeneratedStory;