import { useState } from 'react';
import { useMoodStorage } from '@/hooks/useMoodStorage';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { ArrowLeft, Calendar, Trash2, RotateCcw, Music, Quote } from 'lucide-react';
import { MoodEntry } from '@/types/mood';

interface HistoryPageProps {
  onBack: () => void;
}

const HistoryPage = ({ onBack }: HistoryPageProps) => {
  const { entries, deleteEntry, clearAllEntries } = useMoodStorage();
  const [selectedEntry, setSelectedEntry] = useState<MoodEntry | null>(null);

  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp);
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const formatRelativeTime = (timestamp: number) => {
    const now = Date.now();
    const diff = now - timestamp;
    const minutes = Math.floor(diff / (1000 * 60));
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (minutes < 60) return `${minutes} minutes ago`;
    if (hours < 24) return `${hours} hours ago`;
    if (days === 1) return 'Yesterday';
    if (days < 7) return `${days} days ago`;
    return formatDate(timestamp).split(',')[0]; // Just the date part
  };

  const groupEntriesByDate = () => {
    const groups: Record<string, MoodEntry[]> = {};
    
    entries.forEach(entry => {
      const date = new Date(entry.timestamp).toDateString();
      if (!groups[date]) groups[date] = [];
      groups[date].push(entry);
    });
    
    return Object.entries(groups).sort(([a], [b]) => new Date(b).getTime() - new Date(a).getTime());
  };

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-4">
            <Button variant="outline" onClick={onBack} className="hover:scale-105 transition-transform">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
            <div>
              <h1 className="text-3xl font-bold">My Mood Journey</h1>
              <p className="text-muted-foreground">
                {entries.length} {entries.length === 1 ? 'entry' : 'entries'} recorded
              </p>
            </div>
          </div>
          
          {entries.length > 0 && (
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="destructive" size="sm">
                  <Trash2 className="w-4 h-4 mr-2" />
                  Clear All
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Clear All History?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This will permanently delete all your mood entries. This action cannot be undone.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction 
                    onClick={clearAllEntries}
                    className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                  >
                    Yes, Clear All
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          )}
        </div>

        {/* Empty State */}
        {entries.length === 0 && (
          <Card className="glass p-12 text-center">
            <div className="text-6xl mb-4">📝</div>
            <h2 className="text-2xl font-bold mb-2">No Entries Yet</h2>
            <p className="text-muted-foreground mb-6">
              Start capturing your moods to see them here!
            </p>
            <Button onClick={onBack} className="px-8">
              Record Your First Mood
            </Button>
          </Card>
        )}

        {/* Entries by Date */}
        {entries.length > 0 && (
          <div className="space-y-8">
            {groupEntriesByDate().map(([dateString, dateEntries]) => (
              <div key={dateString} className="space-y-4">
                <div className="flex items-center space-x-2 text-muted-foreground">
                  <Calendar className="w-4 h-4" />
                  <h3 className="font-semibold">
                    {new Date(dateString).toLocaleDateString('en-US', {
                      weekday: 'long',
                      month: 'long',
                      day: 'numeric',
                      year: 'numeric',
                    })}
                  </h3>
                  <span className="text-sm">({dateEntries.length} entries)</span>
                </div>
                
                <div className="grid gap-4">
                  {dateEntries.map((entry) => (
                    <Card 
                      key={entry.id} 
                      className="glass p-6 hover:scale-[1.02] transition-all cursor-pointer"
                      onClick={() => setSelectedEntry(entry)}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex items-center space-x-4">
                          <div className="text-3xl">{entry.emoji}</div>
                          <div>
                            <h4 className="font-semibold text-lg">{entry.moodName}</h4>
                            <p className="text-muted-foreground text-sm">
                              {formatRelativeTime(entry.timestamp)}
                            </p>
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-2">
                          {entry.quote && <Quote className="w-4 h-4 text-muted-foreground" />}
                          {entry.song && <Music className="w-4 h-4 text-muted-foreground" />}
                          <AlertDialog>
                            <AlertDialogTrigger asChild>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={(e) => e.stopPropagation()}
                                className="hover:bg-destructive/10 hover:text-destructive"
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                              <AlertDialogHeader>
                                <AlertDialogTitle>Delete Entry?</AlertDialogTitle>
                                <AlertDialogDescription>
                                  This will delete your {entry.moodName} mood entry from {formatDate(entry.timestamp)}.
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction 
                                  onClick={() => deleteEntry(entry.id)}
                                  className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                                >
                                  Delete
                                </AlertDialogAction>
                              </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Entry Detail Modal */}
        {selectedEntry && (
          <div 
            className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelectedEntry(null)}
          >
            <Card 
              className="glass max-w-2xl w-full max-h-[80vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-4">
                    <div className="text-4xl">{selectedEntry.emoji}</div>
                    <div>
                      <h2 className="text-2xl font-bold">{selectedEntry.moodName}</h2>
                      <p className="text-muted-foreground">{formatDate(selectedEntry.timestamp)}</p>
                    </div>
                  </div>
                  <Button variant="ghost" onClick={() => setSelectedEntry(null)}>
                    ✕
                  </Button>
                </div>
                
                {selectedEntry.quote && (
                  <div className="mb-6">
                    <div className="flex items-center space-x-2 mb-3">
                      <Quote className="w-5 h-5 text-primary" />
                      <h3 className="font-semibold">Your Inspiration</h3>
                    </div>
                    <blockquote className="text-muted-foreground italic text-lg p-4 border-l-4 border-primary bg-muted/20 rounded-r">
                      "{selectedEntry.quote}"
                    </blockquote>
                  </div>
                )}
                
                {selectedEntry.song && (
                  <div className="mb-6">
                    <div className="flex items-center space-x-2 mb-3">
                      <Music className="w-5 h-5 text-primary" />
                      <h3 className="font-semibold">Your Soundtrack</h3>
                    </div>
                    <div className="p-4 bg-muted/20 rounded">
                      <p className="font-medium">🎵 {selectedEntry.song}</p>
                    </div>
                  </div>
                )}
                
                {selectedEntry.note && (
                  <div>
                    <h3 className="font-semibold mb-3">Your Note</h3>
                    <p className="text-muted-foreground">{selectedEntry.note}</p>
                  </div>
                )}
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
};

export default HistoryPage;