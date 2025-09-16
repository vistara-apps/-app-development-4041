import { useEffect, useRef, useState } from 'react';

export default function VisualEffectRenderer({ mood, variant = 'gradient' }) {
  const canvasRef = useRef(null);
  const [particles, setParticles] = useState([]);

  const moodColors = {
    happy: ['#FFD700', '#FFA500', '#FF6347'],
    sad: ['#4682B4', '#1E90FF', '#87CEEB'],
    excited: ['#9370DB', '#DA70D6', '#FF69B4'],
    love: ['#FF1493', '#FF69B4', '#FFB6C1'],
    calm: ['#20B2AA', '#48D1CC', '#AFEEEE'],
    energetic: ['#FF4500', '#FFD700', '#FFFF00'],
    peaceful: ['#4B0082', '#8A2BE2', '#9932CC'],
    neutral: ['#808080', '#A9A9A9', '#D3D3D3'],
  };

  useEffect(() => {
    if (variant === 'particle' && mood) {
      initializeParticles();
    }
  }, [mood, variant]);

  const initializeParticles = () => {
    const newParticles = [];
    const colors = moodColors[mood.id] || moodColors.neutral;
    
    for (let i = 0; i < 20; i++) {
      newParticles.push({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        color: colors[Math.floor(Math.random() * colors.length)],
        size: Math.random() * 6 + 2,
        speed: Math.random() * 2 + 0.5,
        direction: Math.random() * 360,
      });
    }
    setParticles(newParticles);
  };

  const renderGradient = () => {
    if (!mood) return null;
    
    const colors = moodColors[mood.id] || moodColors.neutral;
    const gradientStyle = {
      background: `linear-gradient(135deg, ${colors[0]}, ${colors[1]}, ${colors[2]})`,
      backgroundSize: '400% 400%',
    };

    return (
      <div 
        className="absolute inset-0 rounded-xl gradient-bg opacity-30"
        style={gradientStyle}
      />
    );
  };

  const renderParticles = () => {
    return particles.map((particle) => (
      <div
        key={particle.id}
        className="mood-particle"
        style={{
          left: `${particle.x}%`,
          top: `${particle.y}%`,
          backgroundColor: particle.color,
          width: `${particle.size}px`,
          height: `${particle.size}px`,
          animationDelay: `${particle.id * 0.1}s`,
        }}
      />
    ));
  };

  const renderAnimatedBG = () => {
    if (!mood) return null;
    
    const colors = moodColors[mood.id] || moodColors.neutral;
    
    return (
      <div className="absolute inset-0 overflow-hidden rounded-xl">
        <div 
          className="absolute inset-0 opacity-20"
          style={{
            background: `radial-gradient(circle at 20% 50%, ${colors[0]} 0%, transparent 50%),
                         radial-gradient(circle at 80% 20%, ${colors[1]} 0%, transparent 50%),
                         radial-gradient(circle at 40% 80%, ${colors[2]} 0%, transparent 50%)`,
            animation: 'float 4s ease-in-out infinite',
          }}
        />
      </div>
    );
  };

  if (!mood) {
    return (
      <div className="h-32 bg-surface rounded-xl flex items-center justify-center border border-white/10">
        <p className="text-text-secondary">Select a mood to see visual effects</p>
      </div>
    );
  }

  return (
    <div className="relative h-32 bg-surface rounded-xl overflow-hidden border border-white/10">
      {variant === 'gradient' && renderGradient()}
      {variant === 'particle' && (
        <>
          {renderGradient()}
          {renderParticles()}
        </>
      )}
      {variant === 'animatedBG' && renderAnimatedBG()}
      
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 mx-auto mb-2 rounded-full bg-white/20 flex items-center justify-center">
            <mood.icon className="w-6 h-6 text-white" />
          </div>
          <p className="text-white font-medium text-sm">{mood.label}</p>
        </div>
      </div>
    </div>
  );
}