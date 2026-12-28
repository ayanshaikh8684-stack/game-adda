/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import {
  CalendarCheck2,
  Disc3,
  Gamepad2,
  Trophy,
  Volume2,
  VolumeX,
  Wallet,
} from 'lucide-react';
import { ConfettiCanvas } from './components/ConfettiCanvas';
import { DailyBonusView } from './components/DailyBonusView';
import { HomeView, type TabKey } from './components/HomeView';
import { LeaderboardView } from './components/LeaderboardView';
import { SpinWheelView } from './components/SpinWheelView';
import { Toast, type ToastMessage } from './components/Toast';
import { WithdrawView } from './components/WithdrawView';
import { SHARE_REWARD_COINS } from './data/games';
import {
  getCurrentActiveStreak,
  getEffectiveStreakDay,
  getLocalDateKey,
  getYesterdayDateKey,
  hasClaimedShareRewardToday,
  hasClaimedToday,
  hasSpunToday,
  loadLastShareRewardDate,
  loadPlayerState,
  loadSavedUpiId,
  saveLastShareRewardDate,
  savePlayerState,
  saveUpiId,
  type PlayerState,
} from './utils/storage';
import { playCoinChime, playTapSound, playWinFanfare } from './utils/sound';

const NAV_ITEMS: { key: TabKey; label: string; icon: typeof Gamepad2 }[] = [
  { key: 'home', label: 'Home', icon: Gamepad2 },
  { key: 'bonus', label: 'Daily Bonus', icon: CalendarCheck2 },
  { key: 'spin', label: 'Spin', icon: Disc3 },
  { key: 'withdraw', label: 'Withdraw', icon: Wallet },
  { key: 'leaderboard', label: 'Leaderboard', icon: Trophy },
];

export default function App() {
  const [state, setState] = useState<PlayerState>(() => loadPlayerState());
  const [lastShareRewardDate, setLastShareRewardDate] = useState<string | null>(() =>
    loadLastShareRewardDate()
  );
  const [savedUpiId, setSavedUpiId] = useState<string>(() => loadSavedUpiId());
  const [activeTab, setActiveTab] = useState<TabKey>('home');
  const [confettiTrigger, setConfettiTrigger] = useState(0);
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const [coinPopKey, setCoinPopKey] = useState(0);
  const [, setDateTick] = useState(0); // forces refresh if window refocuses on a new day

  const toastTimerRef = useRef<number | null>(null);
  const shareLockRef = useRef<string | null>(lastShareRewardDate);

  // Persist every change immediately to localStorage
  useEffect(() => {
    savePlayerState(state);
  }, [state]);

  // Re-evaluate local calendar day when returning to the tab
  useEffect(() => {
    const onFocus = () => setDateTick((n) => n + 1);
    window.addEventListener('focus', onFocus);
    return () => window.removeEventListener('focus', onFocus);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const showToast = useCallback((text: string, tone: ToastMessage['tone'] = 'info') => {
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    setToast({ id: Date.now(), text, tone });
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 3000);
  }, []);

  const triggerCelebration = useCallback((amount: number, source: string, isBig = false) => {
    setConfettiTrigger((n) => n + 1);
    setCoinPopKey((n) => n + 1);
    if (isBig) {
      playWinFanfare(state.soundEnabled);
    } else {
      playCoinChime(state.soundEnabled);
    }
    showToast(`+${amount} coins from ${source}!`, 'coin');
  }, [showToast, state.soundEnabled]);

  const handleTap = useCallback(() => {
    playTapSound(state.soundEnabled);
  }, [state.soundEnabled]);

  const handleNavigate = useCallback(
    (tab: TabKey) => {
      setActiveTab(tab);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    []
  );

  const handleClaimDailyBonus = useCallback(
    (amount: number) => {
      const today = getLocalDateKey();
      const yesterday = getYesterdayDateKey();

      setState((prev) => {
        if (prev.lastClaimDate === today) return prev;
        const nextStreak =
          prev.lastClaimDate === yesterday && prev.streakCount > 0
            ? prev.streakCount + 1
            : 1;
        return {
          ...prev,
          coins: prev.coins + amount,
          streakCount: nextStreak,
          lastClaimDate: today,
          totalClaims: prev.totalClaims + 1,
        };
      });

      triggerCelebration(amount, 'Daily Bonus', amount >= 150);
    },
    [triggerCelebration]
  );

  const handleSpinComplete = useCallback(
    (amount: number) => {
      const today = getLocalDateKey();
      setState((prev) => {
        if (prev.lastSpinDate === today) return prev;
        return {
          ...prev,
          coins: prev.coins + amount,
          lastSpinDate: today,
          totalSpins: prev.totalSpins + 1,
        };
      });

      triggerCelebration(amount, 'Spin Wheel', amount >= 100);
    },
    [triggerCelebration]
  );

  const handleSavePlayerName = useCallback(
    (name: string) => {
      playTapSound(state.soundEnabled);
      setState((prev) => ({
        ...prev,
        playerName: name,
      }));
      showToast(name ? `Saved name: ${name}` : 'Player name cleared', 'success');
    },
    [showToast, state.soundEnabled]
  );

  const handleToggleSound = useCallback(() => {
    setState((prev) => {
      const nextEnabled = !prev.soundEnabled;
      if (nextEnabled) {
        playTapSound(true);
      }
      return {
        ...prev,
        soundEnabled: nextEnabled,
      };
    });
  }, []);

  const handleCopiedLink = useCallback(() => {
    showToast('Link copied!', 'success');
  }, [showToast]);

  const handleShareFeedback = useCallback(
    (message: string, tone: ToastMessage['tone'] = 'info') => {
      showToast(message, tone);
    },
    [showToast]
  );

  const handleClaimShareReward = useCallback((): boolean => {
    const today = getLocalDateKey();
    const storedDate = loadLastShareRewardDate();
    if (shareLockRef.current === today || storedDate === today) {
      return false;
    }

    shareLockRef.current = today;
    saveLastShareRewardDate(today);
    setLastShareRewardDate(today);

    setState((prev) => {
      const next = {
        ...prev,
        coins: prev.coins + SHARE_REWARD_COINS,
      };
      // Save synchronously so WhatsApp target="_top" navigation never drops the reward
      savePlayerState(next);
      return next;
    });

    setConfettiTrigger((n) => n + 1);
    setCoinPopKey((n) => n + 1);
    playCoinChime(state.soundEnabled);
    showToast(`You earned ${SHARE_REWARD_COINS} coins for sharing!`, 'coin');
    return true;
  }, [showToast, state.soundEnabled]);

  const handleSaveUpiId = useCallback(
    (upiId: string) => {
      saveUpiId(upiId);
      setSavedUpiId(upiId);
      showToast('UPI ID saved!', 'success');
    },
    [showToast]
  );

  const claimedToday = hasClaimedToday(state);
  const spunToday = hasSpunToday(state);
  const shareRewardClaimed = hasClaimedShareRewardToday(lastShareRewardDate);
  const bonusReady = !claimedToday;
  const spinReady = !spunToday;
  const activeStreak = getCurrentActiveStreak(state);
  const effectiveDay = getEffectiveStreakDay(state);

  return (
    <div className="relative min-h-dvh text-slate-50">
      <ConfettiCanvas trigger={confettiTrigger} />
      <Toast toast={toast} />

      {/* Compact Sticky Top Bar */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#0f1123]/85 backdrop-blur-lg">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-3 px-4 sm:px-6">
          {/* Left: Brand Title & Saved Player Name */}
          <button
            type="button"
            onClick={() => {
              handleTap();
              handleNavigate('home');
            }}
            className="flex min-w-0 items-center gap-2 text-left transition-transform duration-150 active:scale-[0.98] cursor-pointer"
          >
            <span className="text-2xl leading-none" aria-hidden="true">
              🎮
            </span>
            <div className="min-w-0">
              <div className="truncate font-display text-lg font-extrabold tracking-tight text-white sm:text-xl leading-tight">
                Kamao Adda
              </div>
              {state.playerName.trim() && (
                <div className="truncate text-[11px] font-semibold text-amber-200/85 leading-tight">
                  {state.playerName.trim()}
                </div>
              )}
            </div>
          </button>

          {/* Right: Sound Toggle & Coin Balance Pill */}
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={handleToggleSound}
              aria-label={state.soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/8 text-slate-200 transition-colors hover:bg-white/15 active:scale-[0.95] cursor-pointer"
            >
              {state.soundEnabled ? (
                <Volume2 className="h-4.5 w-4.5" />
              ) : (
                <VolumeX className="h-4.5 w-4.5 text-slate-400" />
              )}
            </button>

            <button
              key={coinPopKey}
              type="button"
              onClick={() => {
                handleTap();
                handleNavigate('bonus');
              }}
              aria-label={`Coin balance: ${state.coins}. Open Daily Bonus`}
              className={`${
                coinPopKey > 0 ? 'animate-coin-pop' : ''
              } inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-gradient-to-r from-amber-400/20 to-orange-500/20 px-3.5 py-1.5 text-sm font-extrabold text-amber-200 ring-1 ring-amber-400/45 shadow-sm transition-colors hover:from-amber-400/30 hover:to-orange-500/30 cursor-pointer whitespace-nowrap`}
            >
              <span aria-hidden="true" className="text-base leading-none">
                🪙
              </span>
              <span className="tabular-nums">{state.coins.toLocaleString()}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Container */}
      <main className="mx-auto max-w-5xl px-4 pt-5 pb-28 sm:px-6 sm:pt-7">
        {activeTab === 'home' && (
          <HomeView
            playerName={state.playerName}
            bonusReady={bonusReady}
            spinReady={spinReady}
            streakCount={activeStreak}
            shareRewardClaimed={shareRewardClaimed}
            onClaimShareReward={handleClaimShareReward}
            onNavigate={handleNavigate}
            onCopied={handleCopiedLink}
            onShareFeedback={handleShareFeedback}
            onTap={handleTap}
          />
        )}

        {activeTab === 'bonus' && (
          <DailyBonusView
            coins={state.coins}
            streakCount={activeStreak}
            effectiveDay={effectiveDay}
            claimedToday={claimedToday}
            totalClaims={state.totalClaims}
            onClaim={handleClaimDailyBonus}
          />
        )}

        {activeTab === 'spin' && (
          <SpinWheelView
            spunToday={spunToday}
            totalSpins={state.totalSpins}
            soundEnabled={state.soundEnabled}
            onSpinComplete={handleSpinComplete}
          />
        )}

        {activeTab === 'withdraw' && (
          <WithdrawView
            coins={state.coins}
            savedUpiId={savedUpiId}
            onSaveUpiId={handleSaveUpiId}
            onFeedback={handleShareFeedback}
            onTap={handleTap}
          />
        )}

        {activeTab === 'leaderboard' && (
          <LeaderboardView
            playerName={state.playerName}
            coins={state.coins}
            shareRewardClaimed={shareRewardClaimed}
            onClaimShareReward={handleClaimShareReward}
            onSaveName={handleSavePlayerName}
            onCopied={handleCopiedLink}
            onShareFeedback={handleShareFeedback}
            onTap={handleTap}
          />
        )}
      </main>

      {/* Fixed Bottom Tab Navigation */}
      <nav
        aria-label="Primary navigation"
        className="fixed bottom-0 left-0 right-0 z-40 border-t border-white/10 bg-[#0f1123]/92 backdrop-blur-lg pb-safe"
      >
        <div className="mx-auto grid h-16 max-w-5xl grid-cols-5 items-center px-1 sm:px-2">
          {NAV_ITEMS.map(({ key, label, icon: Icon }) => {
            const isActive = activeTab === key;
            const showRewardDot =
              (key === 'bonus' && bonusReady) || (key === 'spin' && spinReady);

            return (
              <button
                key={key}
                type="button"
                onClick={() => {
                  handleTap();
                  handleNavigate(key);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative flex min-h-[48px] flex-col items-center justify-center gap-1 rounded-2xl px-1 py-1.5 transition-colors duration-150 cursor-pointer ${
                  isActive
                    ? 'text-amber-300'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <div className="relative">
                  <Icon
                    className={`h-5 w-5 transition-transform duration-150 ${
                      isActive ? 'scale-110' : ''
                    }`}
                    strokeWidth={isActive ? 2.4 : 2}
                  />
                  {showRewardDot && (
                    <span
                      aria-hidden="true"
                      className="absolute -top-0.5 -right-1 h-2.5 w-2.5 rounded-full bg-rose-500 ring-2 ring-[#0f1123]"
                    />
                  )}
                </div>
                <span className="truncate max-w-full text-[10px] sm:text-[11px] font-bold tracking-tight whitespace-nowrap">
                  {label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
