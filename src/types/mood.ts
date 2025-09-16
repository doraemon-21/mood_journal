export interface Song {
  name: string;
  path: string;
}

export interface Mood {
  id: string;
  name: string;
  emoji: string;
  color: string;
  gradient: string;
  particles: string;
  backgroundImage: string;
  quotes: string[];
  songs: Song[];
}

export interface MoodEntry {
  id: string;
  moodId: string;
  moodName: string;
  emoji: string;
  date: string;
  timestamp: number;
  quote?: string;
  song?: Song;
  note?: string;
}

export const MOODS: Mood[] = [
  {
    id: 'happy',
    name: 'Happy',
    emoji: '🌟',
    color: 'var(--mood-happy)',
    gradient: 'var(--gradient-happy)',
    particles: 'var(--particles-happy)',
    backgroundImage: '/src/assets/mood-happy.jpg',
    quotes: [
      "Happiness is not something ready-made. It comes from your own actions. - Dalai Lama",
      "The purpose of our lives is to be happy. - Dalai Lama",
      "Happiness is a choice, not a result.",
      "Today is a perfect day to be happy!",
      "Your smile is contagious - spread it everywhere!"
    ],
    songs: [
      { name: "Happy Song 1", path: "/music/happy/happy1.mp3" }
    ]
  },
  {
    id: 'excited',
    name: 'Excited',
    emoji: '🚀',
    color: 'var(--mood-excited)',
    gradient: 'var(--gradient-excited)',
    particles: 'var(--particles-excited)',
    backgroundImage: '/src/assets/mood-excited.jpg',
    quotes: [
      "Great things never come from comfort zones.",
      "The future belongs to those who believe in the beauty of their dreams.",
      "Adventure awaits! Go chase your dreams!",
      "Energy and persistence conquer all things.",
      "Your excitement is the fuel for your dreams!"
    ],
    songs: [
      { name: "Excited Song 1", path: "/music/excited/excited1.mp3" },
      { name: "Excited Song 2", path: "/music/excited/excited2.mp3" },
      { name: "Excited Song 3", path: "/music/excited/excited3.mp3" },
      { name: "Excited Song 4", path: "/music/excited/excited4.mp3" },
      { name: "Excited Song 5", path: "/music/excited/excited5.mp3" }
    ]
  },
  {
    id: 'calm',
    name: 'Calm',
    emoji: '🌊',
    color: 'var(--mood-calm)',
    gradient: 'var(--gradient-calm)',
    particles: 'var(--particles-calm)',
    backgroundImage: '/src/assets/mood-calm.jpg',
    quotes: [
      "Peace comes from within. Do not seek it without. - Buddha",
      "In the midst of movement and chaos, keep stillness inside of you.",
      "Calmness is the cradle of power.",
      "Take time to breathe and find your center.",
      "Serenity is not freedom from the storm, but peace amid the storm."
    ],
    songs: [
      { name: "Calm Song 1", path: "/music/calm/calm1.mp3" },
      { name: "Calm Song 2", path: "/music/calm/calm2.mp3" },
      { name: "Calm Song 3", path: "/music/calm/calm3.mp3" },
      { name: "Calm Song 4", path: "/music/calm/calm4.mp3" },
      { name: "Calm Song 5", path: "/music/calm/calm5.mp3" }
    ]
  },
  {
    id: 'sad',
    name: 'Sad',
    emoji: '💙',
    color: 'var(--mood-sad)',
    gradient: 'var(--gradient-sad)',
    particles: 'var(--particles-sad)',
    backgroundImage: '/src/assets/mood-sad.jpg',
    quotes: [
      "It's okay to not be okay. Take your time to heal.",
      "Every storm runs out of rain.",
      "Your feelings are valid, and this too shall pass.",
      "Sometimes you need to sit with your sadness to appreciate joy.",
      "Tears are the language of the heart when words aren't enough."
    ],
    songs: [
      { name: "yedi", path: "/music/sad/sad1.mp3" },
      { name: "po nee po", path: "/music/sad/sad2.mp3" }
    ]
  },
  {
    id: 'angry',
    name: 'Angry',
    emoji: '🔥',
    color: 'var(--mood-angry)',
    gradient: 'var(--gradient-angry)',
    particles: 'var(--particles-angry)',
    backgroundImage: '/src/assets/mood-angry.jpg',
    quotes: [
      "Anger is an acid that can do more harm to the vessel than to anything on which it is poured.",
      "Transform your anger into fuel for positive change.",
      "It's okay to feel angry. Use this energy wisely.",
      "Every emotion serves a purpose. What is yours teaching you?",
      "Channel your fire into passion, not destruction."
    ],
    songs: [
      { name: "Angry Song 1", path: "/music/angry/angry1.mp3" },
      { name: "Angry Song 2", path: "/music/angry/angry2.mp3" },
      { name: "Angry Song 3", path: "/music/angry/angry3.mp3" },
      { name: "Angry Song 4", path: "/music/angry/angry4.mp3" },
      { name: "Angry Song 5", path: "/music/angry/angry5.mp3" }
    ]
  },
  {
    id: 'anxious',
    name: 'Anxious',
    emoji: '⚡',
    color: 'var(--mood-anxious)',
    gradient: 'var(--gradient-anxious)',
    particles: 'var(--particles-anxious)',
    backgroundImage: '/src/assets/mood-anxious.jpg',
    quotes: [
      "You are braver than you believe, stronger than you seem, and smarter than you think.",
      "Anxiety is just excitement without breath.",
      "This feeling is temporary. You have overcome before, you will overcome again.",
      "Breathe in peace, breathe out worry.",
      "You don't have to control your thoughts. You just have to stop letting them control you."
    ],
    songs: [
      { name: "Anxious Song 1", path: "/music/anxious/anxious1.mp3" },
      { name: "Anxious Song 2", path: "/music/anxious/anxious2.mp3" },
      { name: "Anxious Song 3", path: "/music/anxious/anxious3.mp3" },
      { name: "Anxious Song 4", path: "/music/anxious/anxious4.mp3" },
      { name: "Anxious Song 5", path: "/music/anxious/anxious5.mp3" }
    ]
  },
  {
    id: 'grateful',
    name: 'Grateful',
    emoji: '💚',
    color: 'var(--mood-grateful)',
    gradient: 'var(--gradient-grateful)',
    particles: 'var(--particles-grateful)',
    backgroundImage: '/src/assets/mood-grateful.jpg',
    quotes: [
      "Gratitude turns what we have into enough.",
      "Be thankful for what you have; you'll end up having more.",
      "Gratitude is not only the greatest of virtues but the parent of all others.",
      "Count your blessings, not your problems.",
      "A grateful heart is a magnet for miracles."
    ],
    songs: [
      { name: "Grateful Song 1", path: "/music/grateful/grateful1.mp3" },
      { name: "Grateful Song 2", path: "/music/grateful/grateful2.mp3" },
      { name: "Grateful Song 3", path: "/music/grateful/grateful3.mp3" },
      { name: "Grateful Song 4", path: "/music/grateful/grateful4.mp3" },
      { name: "Grateful Song 5", path: "/music/grateful/grateful5.mp3" }
    ]
  },
  {
    id: 'romantic',
    name: 'Romantic',
    emoji: '💕',
    color: 'var(--mood-romantic)',
    gradient: 'var(--gradient-romantic)',
    particles: 'var(--particles-romantic)',
    backgroundImage: '/src/assets/mood-romantic.jpg',
    quotes: [
      "Love is composed of a single soul inhabiting two bodies. - Aristotle",
      "The best thing to hold onto in life is each other.",
      "Love recognizes no barriers. It jumps hurdles, leaps fences, penetrates walls.",
      "You are my today and all of my tomorrows.",
      "In your arms, I have found my home."
    ],
    songs: [
      { name: "Romantic Song 1", path: "/music/romantic/romantic1.mp3" },
      { name: "Romantic Song 2", path: "/music/romantic/romantic2.mp3" },
      { name: "Romantic Song 3", path: "/music/romantic/romantic3.mp3" },
      { name: "Romantic Song 4", path: "/music/romantic/romantic4.mp3" },
      { name: "Romantic Song 5", path: "/music/romantic/romantic5.mp3" }
    ]
  },
  {
    id: 'energetic',
    name: 'Energetic',
    emoji: '⚡',
    color: 'var(--mood-energetic)',
    gradient: 'var(--gradient-energetic)',
    particles: 'var(--particles-energetic)',
    backgroundImage: '/src/assets/mood-energetic.jpg',
    quotes: [
      "Energy and persistence conquer all things. - Benjamin Franklin",
      "Your energy introduces you before you even speak.",
      "High energy creates more energy, more energy, more energy.",
      "Be a fountain of energy, not a drain.",
      "Channel your energy into making things happen!"
    ],
    songs: [
      { name: "Energetic Song 1", path: "/music/energetic/energetic1.mp3" },
      { name: "Energetic Song 2", path: "/music/energetic/energetic2.mp3" },
      { name: "Energetic Song 3", path: "/music/energetic/energetic3.mp3" },
      { name: "Energetic Song 4", path: "/music/energetic/energetic4.mp3" },
      { name: "Energetic Song 5", path: "/music/energetic/energetic5.mp3" }
    ]
  },
  {
    id: 'peaceful',
    name: 'Peaceful',
    emoji: '🕊️',
    color: 'var(--mood-peaceful)',
    gradient: 'var(--gradient-peaceful)',
    particles: 'var(--particles-peaceful)',
    backgroundImage: '/src/assets/mood-peaceful.jpg',
    quotes: [
      "Peace is not absence of conflict, it is the ability to handle conflict by peaceful means.",
      "Inner peace begins the moment you choose not to allow another person or event to control your emotions.",
      "Peace comes from within. Do not seek it without.",
      "When the power of love overcomes the love of power, the world will know peace.",
      "Find peace in the small moments."
    ],
    songs: [
      { name: "Peaceful Song 1", path: "/music/peaceful/peaceful1.mp3" },
      { name: "Peaceful Song 2", path: "/music/peaceful/peaceful2.mp3" },
      { name: "Peaceful Song 3", path: "/music/peaceful/peaceful3.mp3" },
      { name: "Peaceful Song 4", path: "/music/peaceful/peaceful4.mp3" },
      { name: "Peaceful Song 5", path: "/music/peaceful/peaceful5.mp3" }
    ]
  }
];
