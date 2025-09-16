import { useEffect, useState } from 'react';
import { Mood } from '@/types/mood';

interface MoodBackgroundProps {
  currentMood: Mood | null;
  intensity?: number;
}

const MoodBackground = ({ currentMood, intensity = 0.3 }: MoodBackgroundProps) => {
  const [particles, setParticles] = useState<Array<{ id: number; size: number; x: number; y: number; delay: number }>>([]);

  useEffect(() => {
    // Generate random particles
    const newParticles = Array.from({ length: 15 }, (_, i) => ({
      id: i,
      size: Math.random() * 8 + 4,
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: Math.random() * 6,
    }));
    setParticles(newParticles);
    
    // Apply mood class to body for adaptive text colors
    if (currentMood) {
      document.body.className = document.body.className.replace(/mood-\w+/g, '');
      document.body.classList.add(`mood-${currentMood.name.toLowerCase()}`);
    }
  }, [currentMood]);

  if (!currentMood) return null;

  return (
    <div className="mood-background">
      {/* Gradient Background */}
      <div 
        className="absolute inset-0 transition-all duration-1000 ease-in-out"
        style={{
          background: currentMood.gradient,
          opacity: intensity,
        }}
      />
      
      {/* Background Image Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-all duration-1000 ease-in-out"
        style={{
          backgroundImage: `url(${currentMood.backgroundImage})`,
          opacity: intensity * 0.5,
          filter: 'blur(2px)',
        }}
      />
      
      {/* Floating Particles */}
      <div className="particles">
        {particles.map((particle) => (
          <div
            key={particle.id}
            className="particle animate-float"
            style={{
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              background: `hsl(${currentMood.particles})`,
              animationDelay: `${particle.delay}s`,
              animationDuration: `${6 + Math.random() * 4}s`,
            }}
          />
        ))}
      </div>
      
      {/* Subtle gradient overlay for better readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/20" />
    </div>
  );
};

export default MoodBackground;