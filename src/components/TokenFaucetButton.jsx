import { useState } from 'react';
import { Coins, Loader2 } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

export default function TokenFaucetButton({ variant = 'default' }) {
  const [isLoading, setIsLoading] = useState(false);
  const [claimed, setClaimed] = useState(false);
  const { createSession } = usePaymentContext();

  const handleClaim = async () => {
    setIsLoading(true);
    try {
      await createSession();
      setClaimed(true);
      setTimeout(() => setClaimed(false), 5000);
    } catch (error) {
      console.error('Claim failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const baseClasses = "inline-flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-all duration-200";
  const variantClasses = {
    default: claimed 
      ? "bg-green-500 text-white" 
      : "bg-primary hover:bg-primary/80 text-white",
    disabled: "bg-gray-500 text-gray-300 cursor-not-allowed",
  };

  if (claimed) {
    return (
      <div className={`${baseClasses} ${variantClasses.default}`}>
        <span>✨ Tokens claimed!</span>
      </div>
    );
  }

  return (
    <button
      onClick={handleClaim}
      disabled={isLoading || variant === 'disabled'}
      className={`${baseClasses} ${variantClasses[variant]} disabled:opacity-50 disabled:cursor-not-allowed`}
    >
      {isLoading ? (
        <Loader2 className="w-5 h-5 animate-spin" />
      ) : (
        <Coins className="w-5 h-5" />
      )}
      <span>
        {isLoading ? 'Claiming...' : 'Claim Free Tokens'}
      </span>
    </button>
  );
}