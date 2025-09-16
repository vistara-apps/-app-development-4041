import { useAccount } from 'wagmi';
import { User, Award, Zap } from 'lucide-react';

export default function ProfileHeader({ variant = 'withReputation' }) {
  const { address, isConnected } = useAccount();
  
  const mockStats = {
    reputation: 85,
    totalPosts: 42,
    tokensEarned: 156,
  };

  if (!isConnected) {
    return (
      <div className="bg-surface rounded-xl p-6 border border-white/10 text-center">
        <User className="w-12 h-12 mx-auto mb-4 text-text-secondary" />
        <p className="text-text-secondary">Connect your wallet to view profile</p>
      </div>
    );
  }

  return (
    <div className={`
      bg-surface rounded-xl p-6 border border-white/10
      ${variant === 'compact' ? 'space-y-3' : 'space-y-4'}
    `}>
      <div className="flex items-center space-x-4">
        <div className="w-16 h-16 bg-gradient-to-br from-accent to-primary rounded-full flex items-center justify-center">
          <User className="w-8 h-8 text-white" />
        </div>
        
        <div className="flex-1">
          <h3 className="text-lg font-bold text-text-primary">
            {address ? `${address.slice(0, 6)}...${address.slice(-4)}` : 'Anonymous'}
          </h3>
          <p className="text-text-secondary">Web3 Mood Explorer</p>
          
          {variant === 'withReputation' && (
            <div className="flex items-center space-x-2 mt-2">
              <Award className="w-4 h-4 text-accent" />
              <span className="text-sm text-accent font-medium">
                Reputation: {mockStats.reputation}
              </span>
            </div>
          )}
        </div>
      </div>

      {variant === 'withReputation' && (
        <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/10">
          <div className="text-center">
            <p className="text-2xl font-bold text-text-primary">{mockStats.totalPosts}</p>
            <p className="text-sm text-text-secondary">Posts</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-accent">{mockStats.tokensEarned}</p>
            <p className="text-sm text-text-secondary">Tokens</p>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center space-x-1">
              <Zap className="w-4 h-4 text-primary" />
              <p className="text-lg font-bold text-primary">{mockStats.reputation}</p>
            </div>
            <p className="text-sm text-text-secondary">Score</p>
          </div>
        </div>
      )}
    </div>
  );
}