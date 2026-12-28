export interface GameItem {
  id: string;
  title: string;
  emoji: string;
  tagline: string;
  genre: string;
  url?: string;
  comingSoon?: boolean;
  gradient: string;
  accentGlow: string;
  buttonBg: string;
}

export const GAMES: GameItem[] = [
  {
    id: 'fruit-cut',
    title: 'Fruit Cut',
    emoji: '🍉',
    tagline: 'Slice juicy waves fast and beat your combo high score.',
    genre: 'Arcade',
    url: 'https://www.playdrop.ai/@amber-panda-49492/phal-kato',
    gradient: 'from-rose-600 via-red-500 to-amber-500',
    accentGlow: 'shadow-rose-600/25',
    buttonBg: 'bg-white text-rose-700 hover:bg-rose-50',
  },
  {
    id: 'ludo-khelo',
    title: 'Ludo Khelo',
    emoji: '🎲',
    tagline: 'Roll the dice, race your tokens home, and own the board.',
    genre: 'Board',
    url: 'https://www.playdrop.ai/@amber-panda-49492/ludo-khelo',
    gradient: 'from-emerald-600 via-teal-500 to-cyan-500',
    accentGlow: 'shadow-emerald-600/25',
    buttonBg: 'bg-white text-emerald-700 hover:bg-emerald-50',
  },
  {
    id: 'sheep-battle',
    title: 'Sheep Battle',
    emoji: '🐑',
    tagline: 'Outsmart the flock and push rivals off the meadow lane.',
    genre: 'Strategy',
    url: 'https://www.playdrop.ai/@amber-panda-49492/sheep-battle',
    gradient: 'from-sky-500 via-blue-600 to-indigo-600',
    accentGlow: 'shadow-blue-600/25',
    buttonBg: 'bg-white text-blue-700 hover:bg-blue-50',
  },
  {
    id: 'rang-dhamaka',
    title: 'Rang Dhamaka',
    emoji: '🎨',
    tagline: 'Blast vibrant colours and clear bright festival patterns.',
    genre: 'Puzzle',
    url: 'https://www.playdrop.ai/@amber-panda-49492/rang-dhamaka',
    gradient: 'from-fuchsia-600 via-pink-500 to-orange-400',
    accentGlow: 'shadow-pink-600/25',
    buttonBg: 'bg-white text-fuchsia-700 hover:bg-fuchsia-50',
  },
  {
    id: 'teer-paheli',
    title: 'Teer Paheli',
    emoji: '🏹',
    tagline: 'Line up sharp arrow puzzles and clear every clever stage.',
    genre: 'Puzzle',
    url: 'https://www.playdrop.ai/@amber-panda-49492/teer-paheli',
    gradient: 'from-amber-500 via-orange-600 to-red-600',
    accentGlow: 'shadow-orange-600/25',
    buttonBg: 'bg-white text-orange-700 hover:bg-orange-50',
  },
  {
    id: 'cricket',
    title: 'Cricket',
    emoji: '🏏',
    tagline: 'Stadium showdown is warming up. Launching soon!',
    genre: 'Sports',
    comingSoon: true,
    gradient: 'from-slate-700 via-slate-800 to-slate-900',
    accentGlow: 'shadow-none',
    buttonBg: 'bg-slate-700/80 text-slate-300',
  },
];

export interface StreakReward {
  day: number;
  coins: number;
  emoji: string;
}

export const DAILY_STREAK_REWARDS: StreakReward[] = [
  { day: 1, coins: 50, emoji: '🪙' },
  { day: 2, coins: 75, emoji: '🪙' },
  { day: 3, coins: 100, emoji: '✨' },
  { day: 4, coins: 125, emoji: '💰' },
  { day: 5, coins: 150, emoji: '💰' },
  { day: 6, coins: 200, emoji: '🎁' },
  { day: 7, coins: 300, emoji: '👑' },
];

export interface WheelSegment {
  value: number;
  color: string;
  textColor: string;
  highlight?: boolean;
}

// Ordered clockwise starting from top pointer (index 0)
export const WHEEL_SEGMENTS: WheelSegment[] = [
  { value: 10, color: '#ef4444', textColor: '#ffffff' },
  { value: 20, color: '#3b82f6', textColor: '#ffffff' },
  { value: 50, color: '#10b981', textColor: '#ffffff' },
  { value: 100, color: '#f59e0b', textColor: '#1e1b4b', highlight: true },
  { value: 25, color: '#8b5cf6', textColor: '#ffffff' },
  { value: 200, color: '#ec4899', textColor: '#ffffff', highlight: true },
  { value: 5, color: '#06b6d4', textColor: '#0f172a' },
  { value: 75, color: '#f97316', textColor: '#ffffff' },
];

export interface LeaderboardSample {
  id: string;
  name: string;
  coins: number;
  avatar: string;
  note: string;
}

export const SAMPLE_LEADERBOARD: LeaderboardSample[] = [
  { id: 'sample-1', name: 'Aarav K.', coins: 2450, avatar: '🦁', note: 'Sample' },
  { id: 'sample-2', name: 'Priya S.', coins: 1980, avatar: '🦊', note: 'Sample' },
  { id: 'sample-3', name: 'Rohan M.', coins: 1620, avatar: '🐯', note: 'Sample' },
  { id: 'sample-4', name: 'Ananya R.', coins: 1290, avatar: '🐼', note: 'Sample' },
  { id: 'sample-5', name: 'Vikram D.', coins: 860, avatar: '🦅', note: 'Sample' },
  { id: 'sample-6', name: 'Neha P.', coins: 540, avatar: '🐬', note: 'Sample' },
  { id: 'sample-7', name: 'Kabir T.', coins: 275, avatar: '🦉', note: 'Sample' },
];

export const WHATSAPP_SHARE_TEXT =
  '🎮 Play Game Adda — Fruit Cut, Ludo Khelo, Sheep Battle, Rang Dhamaka & Teer Paheli, all in one place! Earn daily coins and spin the wheel!';

export function getWhatsAppShareUrl(): string {
  return `https://wa.me/?text=${encodeURIComponent(WHATSAPP_SHARE_TEXT)}`;
}

export const REWARD_NOTICE_TEXT = 'Coins will unlock recharge rewards soon';
