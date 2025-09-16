import { useState } from 'react';
import { Smile, Frown, Meh, Heart, Zap, Cloud, Sun, Moon } from 'lucide-react';

const moods = [
  { id: 'happy', label: 'Happy', icon: Smile, color: 'from-yellow-400 to-orange-500' },
  { id: 'sad', label: 'Sad', icon: Frown, color: 'from-blue-400 to-blue-600' },
  { id: 'neutral', label: 'Neutral', icon: Meh, color: 'from-gray-400 to-gray-600' },
  { id: 'excited', label: 'Excited', icon: Zap, color: 'from-purple-400 to-pink-500' },
  { id: 'love', label: 'Love', icon: Heart, color: 'from-red-400 to-pink-500' },
  { id: 'calm', label: 'Calm', icon: Cloud, color: 'from-teal-400 to-cyan-500' },
  { id: 'energetic', label: 'Energetic', icon: Sun, color: 'from-orange-400 to-yellow-500' },
  { id: 'peaceful', label: 'Peaceful', icon: Moon, color: 'from-indigo-400 to-purple-500' },
];

export default function MoodSelector({ onMoodSelect, variant = 'simple' }) {
  const [selectedMood, setSelectedMood] = useState(null);
  const [isAnimating, setIsAnimating] = useState(false);

  const handleMoodSelect = (mood) => {
    setSelectedMood(mood);
    setIsAnimating(true);
    
    setTimeout(() => {
      setIsAnimating(false);
      onMoodSelect(mood);
    }, 500);
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-text-primary mb-2">
          How are you feeling?
        </h2>
        <p className="text-text-secondary">
          Express your current mood anonymously
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {moods.map((mood) => {
          const Icon = mood.icon;
          const isSelected = selectedMood?.id === mood.id;
          
          return (
            <button
              key={mood.id}
              onClick={() => handleMoodSelect(mood)}
              disabled={isAnimating}
              className={`
                relative p-6 rounded-xl transition-all duration-300 
                ${isSelected 
                  ? 'scale-105 shadow-lg glow-effect' 
                  : 'hover:scale-105 hover:shadow-md'
                }
                ${variant === 'animated' ? 'animate-float' : ''}
                bg-surface border border-white/10 hover:border-white/20
                disabled:pointer-events-none
              `}
            >
              <div className={`
                w-16 h-16 mx-auto mb-3 rounded-full bg-gradient-to-br ${mood.color}
                flex items-center justify-center
                ${isSelected && variant === 'animated' ? 'animate-pulse-glow' : ''}
              `}>
                <Icon className="w-8 h-8 text-white" />
              </div>
              
              <div className="text-center">
                <p className="font-medium text-text-primary">{mood.label}</p>
              </div>

              {isSelected && isAnimating && (
                <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-accent/20 to-primary/20 animate-pulse" />
              )}
            </button>
          );
        })}
      </div>

      {selectedMood && !isAnimating && (
        <div className="text-center p-4 bg-surface/50 rounded-lg border border-white/10">
          <p className="text-text-primary">
            Selected mood: <span className="font-semibold text-accent">{selectedMood.label}</span>
          </p>
        </div>
      )}
    </div>
  );
}