import { useState } from 'react';
import { useAccount } from 'wagmi';
import AppShell from './components/AppShell';
import MoodSelector from './components/MoodSelector';
import VisualEffectRenderer from './components/VisualEffectRenderer';
import PostCard from './components/PostCard';
import ProfileHeader from './components/ProfileHeader';
import TokenFaucetButton from './components/TokenFaucetButton';
import { Plus, Sparkles, TrendingUp } from 'lucide-react';

function App() {
  const { isConnected } = useAccount();
  const [selectedMood, setSelectedMood] = useState(null);
  const [showMoodSelector, setShowMoodSelector] = useState(false);
  const [posts, setPosts] = useState([
    {
      id: 1,
      mood: { id: 'happy', label: 'Happy', icon: () => '😊' },
      user: { ensName: 'alice.eth', walletAddress: '0x123...' },
      content: 'Feeling great today! The sun is shining and everything feels possible.',
      timestamp: new Date(Date.now() - 30 * 60 * 1000),
      likes: 12,
      comments: 3,
      isAnonymous: false,
      visualEffect: 'gradient'
    },
    {
      id: 2,
      mood: { id: 'excited', label: 'Excited', icon: () => '⚡' },
      user: { walletAddress: '0x456...' },
      content: 'Anonymous mood drop! Sometimes you just need to express without identity.',
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
      likes: 8,
      comments: 1,
      isAnonymous: true,
      visualEffect: 'particle'
    },
    {
      id: 3,
      mood: { id: 'calm', label: 'Calm', icon: () => '☁️' },
      user: { ensName: 'bob.eth', walletAddress: '0x789...' },
      content: 'Finding peace in the digital chaos. Meditation and Web3 can coexist beautifully.',
      timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000),
      likes: 15,
      comments: 5,
      isAnonymous: false,
      visualEffect: 'animatedBG'
    }
  ]);

  const handleMoodSelect = (mood) => {
    setSelectedMood(mood);
    // Create new post
    const newPost = {
      id: posts.length + 1,
      mood,
      user: { walletAddress: '0x123...', ensName: 'you.eth' },
      content: `Expressing my ${mood.label.toLowerCase()} mood anonymously on the blockchain.`,
      timestamp: new Date(),
      likes: 0,
      comments: 0,
      isAnonymous: true,
      visualEffect: 'gradient'
    };
    setPosts([newPost, ...posts]);
    setShowMoodSelector(false);
  };

  return (
    <AppShell>
      <div className="space-y-8">
        {/* Hero Section */}
        <div className="text-center space-y-4">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Sparkles className="w-8 h-8 text-accent" />
            <h1 className="text-4xl font-bold text-text-primary">Express Your Vibe</h1>
            <Sparkles className="w-8 h-8 text-accent" />
          </div>
          <p className="text-xl text-text-secondary max-w-2xl mx-auto">
            A decentralized platform for Web3 insiders to anonymously express their moods 
            with dynamic visuals and earn through a creator economy.
          </p>
          
          {!isConnected && (
            <div className="bg-accent/10 border border-accent/20 rounded-lg p-4 max-w-md mx-auto">
              <p className="text-accent font-medium">
                Connect your wallet to start expressing your mood and earning tokens!
              </p>
            </div>
          )}
        </div>

        {/* Quick Actions */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => setShowMoodSelector(!showMoodSelector)}
            disabled={!isConnected}
            className="inline-flex items-center space-x-2 px-6 py-3 bg-primary hover:bg-primary/80 text-white font-medium rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Plus className="w-5 h-5" />
            <span>Express Mood</span>
          </button>
          
          <TokenFaucetButton variant={isConnected ? 'default' : 'disabled'} />
        </div>

        {/* Profile Section */}
        {isConnected && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-1">
              <ProfileHeader variant="withReputation" />
            </div>
            
            <div className="lg:col-span-2">
              {selectedMood && (
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-text-primary">Your Current Vibe</h3>
                  <VisualEffectRenderer mood={selectedMood} variant="particle" />
                </div>
              )}
            </div>
          </div>
        )}

        {/* Mood Selector */}
        {showMoodSelector && (
          <div className="bg-surface rounded-xl p-6 border border-white/10">
            <MoodSelector onMoodSelect={handleMoodSelect} variant="animated" />
          </div>
        )}

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-surface rounded-xl p-6 border border-white/10 text-center">
            <TrendingUp className="w-8 h-8 mx-auto mb-3 text-primary" />
            <p className="text-2xl font-bold text-text-primary">1,234</p>
            <p className="text-text-secondary">Total Moods</p>
          </div>
          
          <div className="bg-surface rounded-xl p-6 border border-white/10 text-center">
            <Sparkles className="w-8 h-8 mx-auto mb-3 text-accent" />
            <p className="text-2xl font-bold text-text-primary">567</p>
            <p className="text-text-secondary">Active Users</p>
          </div>
          
          <div className="bg-surface rounded-xl p-6 border border-white/10 text-center">
            <div className="w-8 h-8 mx-auto mb-3 bg-gradient-to-br from-accent to-primary rounded-full flex items-center justify-center">
              <span className="text-white font-bold">Ξ</span>
            </div>
            <p className="text-2xl font-bold text-text-primary">89.5</p>
            <p className="text-text-secondary">ETH Distributed</p>
          </div>
        </div>

        {/* Feed Section */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-text-primary">Community Vibes</h2>
            <div className="flex items-center space-x-2 text-text-secondary">
              <TrendingUp className="w-4 h-4" />
              <span className="text-sm">Trending Now</span>
            </div>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {posts.map((post) => (
              <PostCard 
                key={post.id} 
                post={post} 
                variant={post.likes > 10 ? 'withGlow' : 'default'} 
              />
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="text-center py-8 border-t border-white/10">
          <p className="text-text-secondary">
            Built on Base • Powered by your vibes • Own your mood
          </p>
        </div>
      </div>
    </AppShell>
  );
}

export default App;