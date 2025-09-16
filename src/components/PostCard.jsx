import { useState } from 'react';
import { Heart, MessageCircle, Share2, MoreHorizontal } from 'lucide-react';
import VisualEffectRenderer from './VisualEffectRenderer';
import TipButton from './TipButton';

export default function PostCard({ post, variant = 'default' }) {
  const [isLiked, setIsLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(post.likes || 0);

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikeCount(prev => isLiked ? prev - 1 : prev + 1);
  };

  const timeAgo = (timestamp) => {
    const now = new Date();
    const time = new Date(timestamp);
    const diffInMinutes = Math.floor((now - time) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
    return `${Math.floor(diffInMinutes / 1440)}d ago`;
  };

  return (
    <div className={`
      bg-surface rounded-xl p-6 border border-white/10 hover:border-white/20 transition-all duration-200
      ${variant === 'withGlow' ? 'shadow-card hover:shadow-glow' : 'hover:shadow-md'}
    `}>
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-gradient-to-br from-accent to-primary rounded-full flex items-center justify-center">
            <span className="text-sm font-bold text-white">
              {post.isAnonymous ? '?' : post.user?.ensName?.[0] || 'A'}
            </span>
          </div>
          <div>
            <p className="font-medium text-text-primary">
              {post.isAnonymous ? 'Anonymous' : post.user?.ensName || 'Anonymous'}
            </p>
            <p className="text-sm text-text-secondary">
              {timeAgo(post.timestamp)}
            </p>
          </div>
        </div>
        
        <button className="p-2 text-text-secondary hover:text-text-primary rounded-lg hover:bg-white/5">
          <MoreHorizontal className="w-4 h-4" />
        </button>
      </div>

      {/* Visual Effect */}
      <div className="mb-4">
        <VisualEffectRenderer 
          mood={post.mood} 
          variant={post.visualEffect || 'gradient'} 
        />
      </div>

      {/* Content */}
      {post.content && (
        <div className="mb-4">
          <p className="text-text-primary">{post.content}</p>
        </div>
      )}

      {/* Actions */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button
            onClick={handleLike}
            className={`flex items-center space-x-2 px-3 py-1.5 rounded-lg transition-colors ${
              isLiked 
                ? 'text-red-500 bg-red-500/10' 
                : 'text-text-secondary hover:text-text-primary hover:bg-white/5'
            }`}
          >
            <Heart className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
            <span className="text-sm">{likeCount}</span>
          </button>
          
          <button className="flex items-center space-x-2 px-3 py-1.5 rounded-lg text-text-secondary hover:text-text-primary hover:bg-white/5 transition-colors">
            <MessageCircle className="w-4 h-4" />
            <span className="text-sm">{post.comments || 0}</span>
          </button>
          
          <button className="flex items-center space-x-2 px-3 py-1.5 rounded-lg text-text-secondary hover:text-text-primary hover:bg-white/5 transition-colors">
            <Share2 className="w-4 h-4" />
            <span className="text-sm">Share</span>
          </button>
        </div>

        <TipButton postId={post.id} recipientAddress={post.user?.walletAddress} />
      </div>
    </div>
  );
}