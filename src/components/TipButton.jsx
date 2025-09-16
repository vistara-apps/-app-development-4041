import { useState } from 'react';
import { DollarSign, Loader2 } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

export default function TipButton({ postId, recipientAddress, variant = 'default' }) {
  const [isLoading, setIsLoading] = useState(false);
  const [tipSent, setTipSent] = useState(false);
  const { createSession } = usePaymentContext();

  const handleTip = async () => {
    setIsLoading(true);
    try {
      await createSession();
      setTipSent(true);
      setTimeout(() => setTipSent(false), 3000);
    } catch (error) {
      console.error('Tip failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const baseClasses = "inline-flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-200";
  const variantClasses = {
    default: "bg-accent hover:bg-accent/80 text-white font-medium",
  };

  if (tipSent) {
    return (
      <div className={`${baseClasses} bg-green-500 text-white`}>
        <span>✨ Tip sent!</span>
      </div>
    );
  }

  return (
    <button
      onClick={handleTip}
      disabled={isLoading}
      className={`${baseClasses} ${variantClasses[variant]} disabled:opacity-50 disabled:cursor-not-allowed`}
    >
      {isLoading ? (
        <Loader2 className="w-4 h-4 animate-spin" />
      ) : (
        <DollarSign className="w-4 h-4" />
      )}
      <span>{isLoading ? 'Sending...' : 'Tip 0.001 ETH'}</span>
    </button>
  );
}