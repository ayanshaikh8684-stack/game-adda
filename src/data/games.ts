export interface GameItem {
  id: string;
  title: string;
  emoji: string;
  tagline: string;
  genre: string;
  url?: string;
  comingSoon?: boolean;
  gradient: string;
  cardDeckBg: string;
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
    cardDeckBg: 'from-[#3b0b1e] to-[#230612]',
    accentGlow: 'shadow-rose-600/30',
    buttonBg: 'bg-gradient-to-b from-rose-500 via-rose-600 to-red-800 text-white shadow-rose-700/45',
  },
  {
    id: 'ludo-khelo',
    title: 'Ludo Khelo',
    emoji: '🎲',
    tagline: 'Roll the dice, race your tokens home, and own the board.',
    genre: 'Board',
    url: 'https://www.playdrop.ai/@amber-panda-49492/ludo-khelo',
    gradient: 'from-emerald-600 via-teal-500 to-cyan-500',
    cardDeckBg: 'from-[#072c26] to-[#041b17]',
    accentGlow: 'shadow-emerald-600/30',
    buttonBg: 'bg-gradient-to-b from-emerald-300 via-emerald-400 to-teal-500 text-slate-950 shadow-emerald-600/40',
  },
  {
    id: 'sheep-battle',
    title: 'Sheep Battle',
    emoji: '🐑',
    tagline: 'Outsmart the flock and push rivals off the meadow lane.',
    genre: 'Strategy',
    url: 'https://www.playdrop.ai/@amber-panda-49492/sheep-battle',
    gradient: 'from-sky-500 via-blue-600 to-indigo-600',
    cardDeckBg: 'from-[#0f2f1e] to-[#091c13]',
    accentGlow: 'shadow-sky-500/30',
    buttonBg: 'bg-gradient-to-b from-lime-300 via-green-400 to-emerald-500 text-slate-950 shadow-green-600/40',
  },
  {
    id: 'cricket',
    title: 'Cricket',
    emoji: '🏏',
    tagline: 'Swing big, smash sixes, and chase down the winning target.',
    genre: 'Sports',
    url: 'https://www.playdrop.ai/@amber-panda-49492/chhakka-maro',
    gradient: 'from-lime-500 via-emerald-600 to-teal-700',
    cardDeckBg: 'from-[#07292a] to-[#05181c]',
    accentGlow: 'shadow-teal-500/30',
    buttonBg: 'bg-gradient-to-b from-sky-300 via-cyan-400 to-teal-400 text-slate-950 shadow-cyan-600/40',
  },
  {
    id: 'power-wash-clean',
    title: 'Power Wash Clean',
    emoji: '💦',
    tagline: 'Blast away grime and make every tile sparkle spotless.',
    genre: 'Satisfying',
    url: 'https://www.playdrop.ai/@amber-panda-49492/power-wash-clean',
    gradient: 'from-sky-500 via-cyan-500 to-blue-700',
    cardDeckBg: 'from-[#062a47] to-[#04182b]',
    accentGlow: 'shadow-sky-500/30',
    buttonBg: 'bg-gradient-to-b from-sky-300 via-cyan-400 to-sky-500 text-slate-950 shadow-sky-600/40',
  },
  {
    id: 'nuts-and-bolts',
    title: 'Nuts and Bolts',
    emoji: '🔩',
    tagline: 'Unscrew clever plates and sort every shiny bolt into place.',
    genre: 'Puzzle',
    url: 'https://www.playdrop.ai/@amber-panda-49492/nuts-and-bolts',
    gradient: 'from-indigo-600 via-slate-700 to-amber-600',
    cardDeckBg: 'from-[#221d38] to-[#121024]',
    accentGlow: 'shadow-indigo-500/30',
    buttonBg: 'bg-gradient-to-b from-amber-300 via-yellow-400 to-amber-500 text-slate-950 shadow-amber-600/40',
  },
  {
    id: 'snake-arena',
    title: 'Snake Arena',
    emoji: '🐍',
    tagline: 'Gobble glowing orbs, grow huge, and outlast rival snakes.',
    genre: 'Arena',
    url: 'https://www.playdrop.ai/@amber-panda-49492/snake-arena',
    gradient: 'from-emerald-500 via-cyan-600 to-violet-700',
    cardDeckBg: 'from-[#0a2330] to-[#07111f]',
    accentGlow: 'shadow-emerald-500/30',
    buttonBg: 'bg-gradient-to-b from-lime-300 via-emerald-400 to-cyan-400 text-slate-950 shadow-emerald-600/40',
  },
  {
    id: 'chicken-cross',
    title: 'Chicken Cross',
    emoji: '🐔',
    tagline: 'Hop across busy lanes, drifting logs, and dodge fast traffic.',
    genre: 'Arcade',
    url: 'https://www.playdrop.ai/@amber-panda-49492/chicken-cross',
    gradient: 'from-amber-400 via-orange-500 to-rose-500',
    cardDeckBg: 'from-[#2d1f0a] to-[#171108]',
    accentGlow: 'shadow-amber-500/30',
    buttonBg: 'bg-gradient-to-b from-yellow-300 via-amber-400 to-orange-500 text-slate-950 shadow-amber-600/40',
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

export interface WithdrawTier {
  id: string;
  coinsRequired: number;
  title: string;
  rewardLabel: string;
  emoji: string;
  description: string;
  gradient: string;
}

export const WITHDRAW_TIERS: WithdrawTier[] = [
  {
    id: 'tier-10',
    coinsRequired: 5000,
    title: '₹10 UPI',
    rewardLabel: '₹10',
    emoji: '⚡',
    description: 'First milestone for direct UPI payout rewards.',
    gradient: 'from-sky-500/25 via-blue-600/15 to-[#1a1e3a]',
  },
  {
    id: 'tier-50',
    coinsRequired: 20000,
    title: '₹50 UPI',
    rewardLabel: '₹50',
    emoji: '🔥',
    description: 'Mid-tier milestone for consistent daily players.',
    gradient: 'from-amber-500/25 via-orange-500/15 to-[#1a1e3a]',
  },
  {
    id: 'tier-150',
    coinsRequired: 50000,
    title: '₹150 UPI',
    rewardLabel: '₹150',
    emoji: '👑',
    description: 'Grand milestone reward for top coin collectors.',
    gradient: 'from-fuchsia-500/25 via-pink-500/15 to-[#1a1e3a]',
  },
];

export const SHARE_APP_TITLE = 'Kamao Adda';
export const PUBLIC_HUB_URL = 'https://www.playdrop.ai/@amber-panda-49492/game-adda';
export const SHARE_REWARD_COINS = 50;

export const WHATSAPP_SHARE_TEXT =
  `🎮 Play Kamao Adda — 8 free games, daily coins & UPI withdrawal rewards! 👉 ${PUBLIC_HUB_URL}`;

export function getWhatsAppShareUrl(): string {
  return `https://api.whatsapp.com/send?text=${encodeURIComponent(WHATSAPP_SHARE_TEXT)}`;
}

export const REWARD_NOTICE_TEXT = 'Withdrawals starting soon - keep collecting coins';
