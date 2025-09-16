import React from 'react';
import { X, Crown, Check, Zap } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

const SubscriptionModal = ({ onClose, onUpgrade }) => {
  const { createSession } = usePaymentContext();

  const handleUpgrade = async () => {
    try {
      await createSession();
      onUpgrade();
    } catch (error) {
      console.error('Payment failed:', error);
      // In a real app, show error message to user
    }
  };

  const features = [
    'Unlimited story generations',
    'Advanced customization options',
    'Priority AI processing',
    'Export to multiple formats',
    'Early access to new features',
    'Premium support'
  ];

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center p-4 z-50">
      <div className="bg-surface rounded-xl max-w-md w-full shadow-modal animate-fade-in">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-secondary/20 rounded-lg">
                <Crown className="w-6 h-6 text-secondary" />
              </div>
              <h2 className="text-xl font-bold text-text-primary">Upgrade to Pro</h2>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-bg rounded-lg transition-colors duration-250"
            >
              <X className="w-5 h-5 text-text-secondary" />
            </button>
          </div>

          <div className="text-center mb-6">
            <div className="text-3xl font-bold text-text-primary mb-2">$0.001</div>
            <p className="text-text-secondary">per micro-transaction</p>
          </div>

          <div className="space-y-3 mb-6">
            {features.map((feature, index) => (
              <div key={index} className="flex items-center space-x-3">
                <Check className="w-5 h-5 text-accent flex-shrink-0" />
                <span className="text-text-primary">{feature}</span>
              </div>
            ))}
          </div>

          <div className="space-y-3">
            <button
              onClick={handleUpgrade}
              className="w-full btn-secondary flex items-center justify-center space-x-2"
            >
              <Zap className="w-5 h-5" />
              <span>Upgrade with Crypto</span>
            </button>

            <button
              onClick={onClose}
              className="w-full py-3 px-6 bg-transparent border border-gray-600 rounded-lg text-text-secondary hover:border-gray-500 transition-colors duration-250"
            >
              Maybe Later
            </button>
          </div>

          <p className="text-xs text-text-secondary text-center mt-4">
            Secure payments powered by Web3 wallets. Cancel anytime.
          </p>
        </div>
      </div>
    </div>
  );
};

export default SubscriptionModal;