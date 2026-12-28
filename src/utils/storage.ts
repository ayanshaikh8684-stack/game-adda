const STORAGE_KEY = 'game_adda_state_v1';
export const SHARE_REWARD_DATE_KEY = 'kamaoAddaLastShareRewardDate';
export const UPI_ID_STORAGE_KEY = 'kamaoAddaUpiId';
export const STARTING_COINS = 100;

export interface PlayerState {
  coins: number;
  playerName: string;
  streakCount: number; // consecutive days claimed (0 if never claimed)
  lastClaimDate: string | null; // YYYY-MM-DD local calendar date
  lastSpinDate: string | null; // YYYY-MM-DD local calendar date
  totalSpins: number;
  totalClaims: number;
  soundEnabled: boolean;
}

export const DEFAULT_STATE: PlayerState = {
  coins: STARTING_COINS,
  playerName: '',
  streakCount: 0,
  lastClaimDate: null,
  lastSpinDate: null,
  totalSpins: 0,
  totalClaims: 0,
  soundEnabled: true,
};

/** Returns local calendar date as YYYY-MM-DD */
export function getLocalDateKey(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getYesterdayDateKey(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return getLocalDateKey(d);
}

export function hasClaimedToday(state: PlayerState): boolean {
  return state.lastClaimDate === getLocalDateKey();
}

export function hasSpunToday(state: PlayerState): boolean {
  return state.lastSpinDate === getLocalDateKey();
}

/**
 * Returns the 1-indexed streak day (1..7) the player will claim next if claiming today.
 * If already claimed today, returns their current day (1..7) in the 7-day cycle.
 */
export function getEffectiveStreakDay(state: PlayerState): number {
  const today = getLocalDateKey();
  const yesterday = getYesterdayDateKey();

  if (state.lastClaimDate === today) {
    return ((Math.max(1, state.streakCount) - 1) % 7) + 1;
  }

  if (state.lastClaimDate === yesterday && state.streakCount > 0) {
    return (state.streakCount % 7) + 1;
  }

  return 1;
}

/**
 * Returns the active streak count displayed to the user.
 * Resets visually to 0 if the player missed yesterday.
 */
export function getCurrentActiveStreak(state: PlayerState): number {
  const today = getLocalDateKey();
  const yesterday = getYesterdayDateKey();
  if (state.lastClaimDate === today || state.lastClaimDate === yesterday) {
    return state.streakCount;
  }
  return 0;
}

/** Returns HH:MM:SS remaining until local midnight */
export function getTimeUntilTomorrow(): string {
  const now = new Date();
  const tomorrow = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 0, 0);
  const diffMs = Math.max(0, tomorrow.getTime() - now.getTime());
  const totalSeconds = Math.floor(diffMs / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

export function loadPlayerState(): PlayerState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return { ...DEFAULT_STATE };
    }
    const parsed = JSON.parse(raw) as Partial<PlayerState>;
    return {
      coins:
        typeof parsed.coins === 'number' && Number.isFinite(parsed.coins) && parsed.coins >= 0
          ? Math.floor(parsed.coins)
          : STARTING_COINS,
      playerName: typeof parsed.playerName === 'string' ? parsed.playerName.slice(0, 24) : '',
      streakCount:
        typeof parsed.streakCount === 'number' && Number.isFinite(parsed.streakCount) && parsed.streakCount >= 0
          ? Math.floor(parsed.streakCount)
          : 0,
      lastClaimDate: typeof parsed.lastClaimDate === 'string' ? parsed.lastClaimDate : null,
      lastSpinDate: typeof parsed.lastSpinDate === 'string' ? parsed.lastSpinDate : null,
      totalSpins:
        typeof parsed.totalSpins === 'number' && Number.isFinite(parsed.totalSpins) && parsed.totalSpins >= 0
          ? Math.floor(parsed.totalSpins)
          : 0,
      totalClaims:
        typeof parsed.totalClaims === 'number' && Number.isFinite(parsed.totalClaims) && parsed.totalClaims >= 0
          ? Math.floor(parsed.totalClaims)
          : 0,
      soundEnabled: typeof parsed.soundEnabled === 'boolean' ? parsed.soundEnabled : true,
    };
  } catch {
    return { ...DEFAULT_STATE };
  }
}

export function savePlayerState(state: PlayerState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota or private browsing errors gracefully
  }
}

export function loadLastShareRewardDate(): string | null {
  try {
    return window.localStorage.getItem(SHARE_REWARD_DATE_KEY);
  } catch {
    return null;
  }
}

export function saveLastShareRewardDate(dateKey: string): void {
  try {
    window.localStorage.setItem(SHARE_REWARD_DATE_KEY, dateKey);
  } catch {
    // Ignore storage quota or private browsing errors gracefully
  }
}

export function hasClaimedShareRewardToday(lastShareDate: string | null): boolean {
  return lastShareDate === getLocalDateKey();
}

export function loadSavedUpiId(): string {
  try {
    return window.localStorage.getItem(UPI_ID_STORAGE_KEY) || '';
  } catch {
    return '';
  }
}

export function saveUpiId(upiId: string): void {
  try {
    if (upiId.trim()) {
      window.localStorage.setItem(UPI_ID_STORAGE_KEY, upiId.trim());
    } else {
      window.localStorage.removeItem(UPI_ID_STORAGE_KEY);
    }
  } catch {
    // Ignore storage quota or private browsing errors gracefully
  }
}
