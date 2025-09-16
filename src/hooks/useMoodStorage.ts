import { useState, useEffect } from 'react';
import { MoodEntry } from '@/types/mood';

const STORAGE_KEY = 'mood-vibe-journal-entries';

export const useMoodStorage = () => {
  const [entries, setEntries] = useState<MoodEntry[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Load entries from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsedEntries = JSON.parse(saved);
        setEntries(parsedEntries.sort((a: MoodEntry, b: MoodEntry) => b.timestamp - a.timestamp));
      }
    } catch (error) {
      console.error('Error loading mood entries:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Save entries to localStorage whenever entries change
  useEffect(() => {
    if (!isLoading) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
      } catch (error) {
        console.error('Error saving mood entries:', error);
      }
    }
  }, [entries, isLoading]);

  const addEntry = (entry: Omit<MoodEntry, 'id' | 'timestamp'>) => {
    const newEntry: MoodEntry = {
      ...entry,
      id: Date.now().toString(),
      timestamp: Date.now(),
    };
    setEntries(prev => [newEntry, ...prev]);
    return newEntry;
  };

  const deleteEntry = (id: string) => {
    setEntries(prev => prev.filter(entry => entry.id !== id));
  };

  const clearAllEntries = () => {
    setEntries([]);
  };

  const getEntriesByDateRange = (startDate: Date, endDate: Date) => {
    return entries.filter(entry => {
      const entryDate = new Date(entry.timestamp);
      return entryDate >= startDate && entryDate <= endDate;
    });
  };

  const getTodaysEntries = () => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    return getEntriesByDateRange(today, tomorrow);
  };

  const getWeeklyStats = () => {
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    const weekEntries = getEntriesByDateRange(weekAgo, new Date());
    
    const moodCounts: Record<string, number> = {};
    weekEntries.forEach(entry => {
      moodCounts[entry.moodName] = (moodCounts[entry.moodName] || 0) + 1;
    });
    
    return {
      totalEntries: weekEntries.length,
      moodCounts,
      mostFrequentMood: Object.entries(moodCounts).sort(([,a], [,b]) => b - a)[0]?.[0] || null
    };
  };

  return {
    entries,
    isLoading,
    addEntry,
    deleteEntry,
    clearAllEntries,
    getEntriesByDateRange,
    getTodaysEntries,
    getWeeklyStats,
  };
};