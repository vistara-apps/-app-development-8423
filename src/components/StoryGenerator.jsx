import React, { useState } from 'react';
import { Wand2, Loader2, AlertCircle } from 'lucide-react';
import { generateStory } from '../services/openai';

const toneOptions = [
  { value: 'epic', label: 'Epic Adventure', description: 'Heroic and grand' },
  { value: 'mysterious', label: 'Mysterious', description: 'Dark and enigmatic' },
  { value: 'humorous', label: 'Humorous', description: 'Light and funny' },
  { value: 'romantic', label: 'Romantic', description: 'Love and passion' },
  { value: 'dark', label: 'Dark Fantasy', description: 'Gritty and intense' }
];

const StoryGenerator = ({ nft, onStoryGenerated, onUpgradeAttempt, subscriptionStatus, storiesGenerated }) => {
  const [prompt, setPrompt] = useState('');
  const [selectedTone, setSelectedTone] = useState('epic');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const canGenerate = subscriptionStatus === 'pro' || storiesGenerated < 1;

  const handleGenerate = async () => {
    if (!canGenerate) {
      onUpgradeAttempt();
      return;
    }

    if (!prompt.trim()) {
      setError('Please enter a story prompt');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const story = await generateStory(nft, prompt, selectedTone);
      onStoryGenerated({
        id: Date.now(),
        content: story,
        prompt,
        tone: selectedTone,
        nft: nft,
        createdAt: new Date().toISOString()
      });
    } catch (err) {
      setError('Failed to generate story. Please try again.');
      console.error('Story generation error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h2 className="text-xl font-semibold text-text-primary mb-4">Generate Your Story</h2>
      
      <div className="space-y-6">
        {/* NFT Summary */}
        <div className="bg-bg rounded-lg p-4">
          <h3 className="font-medium text-text-primary mb-2">Selected NFT: {nft.name}</h3>
          <div className="grid grid-cols-2 gap-2 text-sm">
            {Object.entries(nft.traits).map(([key, value]) => (
              <div key={key}>
                <span className="text-text-secondary">{key}:</span>
                <span className="text-accent ml-1">{value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Story Prompt */}
        <div>
          <label className="block text-sm font-medium text-text-primary mb-2">
            Story Prompt
          </label>
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Describe the adventure you want your NFT to experience..."
            className="input-field w-full h-24 resize-none"
            maxLength={500}
          />
          <p className="text-xs text-text-secondary mt-1">
            {prompt.length}/500 characters
          </p>
        </div>

        {/* Tone Selection */}
        <div>
          <label className="block text-sm font-medium text-text-primary mb-2">
            Story Tone
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {toneOptions.map((tone) => (
              <label
                key={tone.value}
                className={`flex items-center space-x-3 p-3 rounded-lg border cursor-pointer transition-colors duration-250 ${
                  selectedTone === tone.value
                    ? 'border-accent bg-accent/10'
                    : 'border-gray-600 hover:border-accent/50'
                }`}
              >
                <input
                  type="radio"
                  name="tone"
                  value={tone.value}
                  checked={selectedTone === tone.value}
                  onChange={(e) => setSelectedTone(e.target.value)}
                  className="text-accent focus:ring-accent"
                />
                <div>
                  <div className="font-medium text-text-primary">{tone.label}</div>
                  <div className="text-xs text-text-secondary">{tone.description}</div>
                </div>
              </label>
            ))}
          </div>
        </div>

        {/* Usage Limits */}
        {subscriptionStatus === 'free' && (
          <div className="bg-secondary/10 border border-secondary/30 rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <AlertCircle className="w-5 h-5 text-secondary" />
              <span className="font-medium text-secondary">Free Tier Limits</span>
            </div>
            <p className="text-text-secondary text-sm">
              You have {Math.max(0, 1 - storiesGenerated)} story generation{Math.max(0, 1 - storiesGenerated) !== 1 ? 's' : ''} remaining this week.
              Upgrade to Pro for unlimited stories!
            </p>
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4">
            <p className="text-red-400">{error}</p>
          </div>
        )}

        {/* Generate Button */}
        <button
          onClick={handleGenerate}
          disabled={loading || !prompt.trim()}
          className={`w-full flex items-center justify-center space-x-2 py-3 px-6 rounded-lg font-semibold transition-all duration-250 ${
            canGenerate && prompt.trim()
              ? 'btn-primary hover:shadow-lg'
              : canGenerate
              ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
              : 'btn-secondary hover:shadow-lg'
          }`}
        >
          {loading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              <span>Forging Your Tale...</span>
            </>
          ) : (
            <>
              <Wand2 className="w-5 h-5" />
              <span>
                {canGenerate ? 'Generate Story' : 'Upgrade to Continue'}
              </span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default StoryGenerator;