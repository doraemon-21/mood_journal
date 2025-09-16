import { useState } from 'react';
import { MOODS, type Mood } from '@/types/mood';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

interface MoodSelectorProps {
  onMoodSelect: (mood: Mood) => void;
  selectedMood: Mood | null;
}

const MoodSelector = ({ onMoodSelect, selectedMood }: MoodSelectorProps) => {
  const [hoveredMood, setHoveredMood] = useState<Mood | null>(null);

  return (
    <div className="w-full max-w-4xl mx-auto p-6">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold mb-2 text-foreground">How are you feeling today?</h2>
        <p className="text-muted-foreground text-lg">Choose your current vibe and let the magic begin</p>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {MOODS.map((mood) => (
          <Card
            key={mood.id}
            className={`mood-card group cursor-pointer transition-all duration-300 hover:scale-105 ${
              selectedMood?.id === mood.id 
                ? 'ring-2 ring-primary ring-offset-2 ring-offset-background' 
                : ''
            }`}
            style={{
              '--current-gradient': mood.gradient,
            } as React.CSSProperties}
            onMouseEnter={() => setHoveredMood(mood)}
            onMouseLeave={() => setHoveredMood(null)}
            onClick={() => onMoodSelect(mood)}
          >
            <div className="text-center p-4">
              <div className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-300">
                {mood.emoji}
              </div>
              <h3 className="font-semibold text-lg mb-1 text-foreground group-hover:text-primary transition-colors">
                {mood.name}
              </h3>
            </div>
            
            {/* Hover effect overlay */}
            <div 
              className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-10 transition-opacity duration-300"
              style={{ background: mood.gradient }}
            />
          </Card>
        ))}
      </div>
      
      {selectedMood && (
        <div className="mt-8 text-center">
          <Button
            variant="colorful"
            size="lg"
            className="px-8 py-3 text-lg font-semibold animate-pulse-glow"
            onClick={() => onMoodSelect(selectedMood)}
          >
            Capture This Vibe ✨
          </Button>
        </div>
      )}
    </div>
  );
};

export default MoodSelector;