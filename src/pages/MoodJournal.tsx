import { useState } from 'react';
import { Mood, Song } from '@/types/mood';
import { useMoodStorage } from '@/hooks/useMoodStorage';
import MoodBackground from '@/components/MoodBackground';
import MoodSelector from '@/components/MoodSelector';
import MoodResult from '@/components/MoodResult';
import HomePage from '@/components/HomePage';
import HistoryPage from '@/components/HistoryPage';

type AppState = 'home' | 'journal' | 'result' | 'history';

const MoodJournal = () => {
  const [currentState, setCurrentState] = useState<AppState>('home');
  const [selectedMood, setSelectedMood] = useState<Mood | null>(null);
  const [selectedSong, setSelectedSong] = useState<Song | null>(null);
  const { addEntry } = useMoodStorage();

  const handleMoodSelect = (mood: Mood) => {
    setSelectedMood(mood);

    // Add to storage
    const randomQuote = mood.quotes[Math.floor(Math.random() * mood.quotes.length)];
    const randomSong = mood.songs[Math.floor(Math.random() * mood.songs.length)];
    setSelectedSong(randomSong);

    addEntry({
      moodId: mood.id,
      moodName: mood.name,
      emoji: mood.emoji,
      date: new Date().toISOString().split('T')[0],
      quote: randomQuote,
      song: randomSong,
    });

    // Show result
    setCurrentState('result');
  };

  const handleNewEntry = () => {
    setSelectedMood(null);
    setSelectedSong(null);
    setCurrentState('journal');
  };

  const handleStartJourney = () => {
    setCurrentState('journal');
  };

  const handleViewHistory = () => {
    setCurrentState('history');
  };

  const handleBackToHome = () => {
    setSelectedMood(null);
    setSelectedSong(null);
    setCurrentState('home');
  };

  const renderContent = () => {
    switch (currentState) {
      case 'home':
        return (
          <HomePage 
            onStartJourney={handleStartJourney}
            onViewHistory={handleViewHistory}
          />
        );
      
      case 'journal':
        return (
          <div className="min-h-screen flex items-center justify-center">
            <MoodSelector 
              onMoodSelect={handleMoodSelect}
              selectedMood={selectedMood}
            />
          </div>
        );
      
      case 'result':
        return selectedMood && selectedSong ? (
          <div className="min-h-screen flex items-center justify-center">
            <MoodResult
              mood={selectedMood}
              song={selectedSong}
              onNewEntry={handleNewEntry}
              onViewHistory={handleViewHistory}
            />
          </div>
        ) : null;
      
      case 'history':
        return <HistoryPage onBack={handleBackToHome} />;
      
      default:
        return null;
    }
  };

  return (
    <div className="relative min-h-screen">
      {/* Dynamic Background */}
      <MoodBackground 
        currentMood={selectedMood} 
        intensity={currentState === 'result' ? 0.6 : 0.3}
      />
      
      {/* Content */}
      <div className="relative z-10">
        {renderContent()}
      </div>
    </div>
  );
};

export default MoodJournal;
