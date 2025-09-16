import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useMoodStorage } from '@/hooks/useMoodStorage';
import { Calendar, TrendingUp, BookOpen } from 'lucide-react';
import heroBg from '@/assets/hero-bg.jpg';

interface HomePageProps {
  onStartJourney: () => void;
  onViewHistory: () => void;
}

const HomePage = ({ onStartJourney, onViewHistory }: HomePageProps) => {
  const { getTodaysEntries, getWeeklyStats } = useMoodStorage();
  const [todaysCount, setTodaysCount] = useState(0);
  const [weeklyStats, setWeeklyStats] = useState({ totalEntries: 0, mostFrequentMood: null });
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const inspirationalImages = [
    heroBg,
    '/src/assets/mood-happy.jpg',
    '/src/assets/mood-calm.jpg',
    '/src/assets/mood-grateful.jpg',
    '/src/assets/mood-peaceful.jpg',
  ];

  useEffect(() => {
    setTodaysCount(getTodaysEntries().length);
    setWeeklyStats(getWeeklyStats());
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % inspirationalImages.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [inspirationalImages.length]);

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Animated Background Images */}
      <div className="absolute inset-0 z-0">
        {inspirationalImages.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ${
              index === currentImageIndex ? 'opacity-30' : 'opacity-0'
            }`}
            style={{ backgroundImage: `url(${image})` }}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-br from-background/80 via-background/60 to-background/80" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen p-6">
        
        {/* Hero Section */}
        <div className="text-center mb-12 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-primary via-purple-500 to-pink-500 bg-clip-text text-transparent animate-fade-slide-up">
            MoodVibe Journal
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 animate-fade-slide-up" style={{ animationDelay: '0.2s' }}>
            Capture your emotions, discover inspiration, and track your journey through beautiful, dynamic experiences
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-slide-up" style={{ animationDelay: '0.4s' }}>
            <Button
              variant="colorful"
              size="lg"
              onClick={onStartJourney}
              className="px-8 py-4 text-lg font-semibold animate-pulse-glow hover:scale-105 transition-transform"
            >
              <BookOpen className="w-5 h-5 mr-2" />
              Start Your Journey
            </Button>
            
            <Button
              variant="soft"
              size="lg"
              onClick={onViewHistory}
              className="px-8 py-4 text-lg"    
            >
              <Calendar className="w-5 h-5 mr-2" />
              View My History
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl mx-auto animate-fade-slide-up" style={{ animationDelay: '0.6s' }}>
          <Card className="glass p-6 text-center hover:scale-105 transition-transform border-2 border-blue-200/50">
            <div className="text-3xl mb-2">📊</div>
            <h3 className="font-semibold text-lg mb-1 text-blue-800">Today's Entries</h3>
            <p className="text-2xl font-bold text-blue-600">{todaysCount}</p>
            <p className="text-sm text-blue-500">moods captured</p>
          </Card>

          <Card className="glass p-6 text-center hover:scale-105 transition-transform border-2 border-purple-200/50">
            <div className="text-3xl mb-2">📈</div>
            <h3 className="font-semibold text-lg mb-1 text-purple-800">This Week</h3>
            <p className="text-2xl font-bold text-purple-600">{weeklyStats.totalEntries}</p>
            <p className="text-sm text-purple-500">total vibes</p>
          </Card>

          <Card className="glass p-6 text-center hover:scale-105 transition-transform border-2 border-teal-200/50">
            <div className="text-3xl mb-2">🎯</div>
            <h3 className="font-semibold text-lg mb-1 text-teal-800">Top Mood</h3>
            <p className="text-lg font-bold text-teal-600">
              {weeklyStats.mostFrequentMood || 'None yet'}
            </p>
            <p className="text-sm text-teal-500">this week</p>
          </Card>
        </div>

        {/* Features Preview */}
        <div className="mt-16 w-full max-w-6xl mx-auto animate-fade-slide-up" style={{ animationDelay: '0.8s' }}>
          <h2 className="text-3xl font-bold text-center mb-8 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Experience Your Emotions</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                <span className="text-2xl">🎨</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Dynamic Backgrounds</h3>
              <p className="text-muted-foreground">Watch your environment transform with every mood, creating an immersive emotional experience</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-blue-500 to-teal-500 flex items-center justify-center">
                <span className="text-2xl">💭</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Curated Inspiration</h3>
              <p className="text-muted-foreground">Receive personalized quotes and music suggestions that perfectly match your current vibe</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-green-500 to-yellow-500 flex items-center justify-center">
                <span className="text-2xl">📱</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Smart Tracking</h3>
              <p className="text-muted-foreground">Monitor your emotional patterns and celebrate your journey with beautiful insights</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;