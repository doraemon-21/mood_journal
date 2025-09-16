import { useEffect, useState } from 'react';
import { Mood, Song } from '@/types/mood';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { RefreshCw, Music, Quote, Play } from 'lucide-react';
import { useAudio } from '@/hooks/useAudio';

interface MoodResultProps {
  mood: Mood;
  song: Song;
  onNewEntry: () => void;
  onViewHistory: () => void;
}

const MoodResult = ({ mood, song, onNewEntry, onViewHistory }: MoodResultProps) => {
  const [currentQuote, setCurrentQuote] = useState('');
  const [currentSong, setCurrentSong] = useState<Song>(song);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    // Get random quote
    const randomQuote = mood.quotes[Math.floor(Math.random() * mood.quotes.length)];

    setCurrentQuote(randomQuote);
    setCurrentSong(song);
  }, [mood, song]);


  const getNewSuggestions = () => {
    setIsAnimating(true);
    
    setTimeout(() => {
      const randomQuote = mood.quotes[Math.floor(Math.random() * mood.quotes.length)];
      const randomSong = mood.songs[Math.floor(Math.random() * mood.songs.length)];
      
      setCurrentQuote(randomQuote);
      setCurrentSong(randomSong);
      setIsAnimating(false);
    }, 300);
  };

  return (
    <div className="w-full max-w-2xl mx-auto p-6 space-y-6">
      {/* Mood Confirmation */}
      <Card className="glass p-8 text-center animate-bounce-in">
        <div className="text-6xl mb-4">{mood.emoji}</div>
        <h2 className="text-3xl font-bold mb-2" style={{ color: `hsl(${mood.color})` }}>
          Feeling {mood.name}
        </h2>
        <p className="text-muted-foreground text-lg">
          Your vibe has been captured! Here's something special for you...
        </p>
      </Card>

      {/* Quote Card */}
      <Card className={`glass p-6 ${isAnimating ? 'opacity-50' : 'animate-fade-slide-up'}`}>
        <div className="flex items-start space-x-4">
          <div className="flex-shrink-0 p-3 rounded-full" style={{ backgroundColor: `hsl(${mood.color} / 0.2)` }}>
            <Quote className="w-6 h-6" style={{ color: `hsl(${mood.color})` }} />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-lg mb-2 text-foreground">Inspiration for You</h3>
            <blockquote className="text-muted-foreground italic text-lg leading-relaxed">
              "{currentQuote}"
            </blockquote>
          </div>
        </div>
      </Card>

      {/* Song Suggestion Card */}
      <Card className={`glass p-6 ${isAnimating ? 'opacity-50' : 'animate-fade-slide-up'}`} style={{ animationDelay: '0.2s' }}>
        <div className="flex items-start space-x-4">
          <div className="flex-shrink-0 p-3 rounded-full" style={{ backgroundColor: `hsl(${mood.color} / 0.2)` }}>
            <Music className="w-6 h-6" style={{ color: `hsl(${mood.color})` }} />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-lg mb-2 text-foreground">Perfect Soundtrack</h3>
            <p className="text-muted-foreground text-lg">
              🎵 <span className="font-medium">{currentSong.name}</span>
            </p>
            <audio
              src={currentSong.path}
              controls
              autoPlay
              className="w-full mt-2 rounded"
            />
            <p className="text-sm text-muted-foreground mt-2">
              This song matches your {mood.name.toLowerCase()} energy perfectly!
            </p>
          </div>
        </div>
      </Card>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 pt-4">
        <Button
          variant="outline"
          onClick={getNewSuggestions}
          disabled={isAnimating}
          className="flex-1 h-12"
        >
          <RefreshCw className={`w-4 h-4 mr-2 ${isAnimating ? 'animate-spin' : ''}`} />
          New Suggestions
        </Button>
        
        <Button
          onClick={onNewEntry}
          className="flex-1 h-12"
          style={{ 
            background: `hsl(${mood.color})`,
            color: 'white',
          }}
        >
          Record Another Mood
        </Button>
        
        <Button
          variant="outline"
          onClick={onViewHistory}
          className="flex-1 h-12"
        >
          View My Journey
        </Button>
      </div>
    </div>
  );
};

export default MoodResult;