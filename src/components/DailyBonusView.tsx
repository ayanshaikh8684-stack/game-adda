import { useEffect, useState } from 'react';
import { Check, Clock, Flame, Gift, ShieldCheck } from 'lucide-react';
import { DAILY_STREAK_REWARDS, REWARD_NOTICE_TEXT } from '../data/games';
import { getTimeUntilTomorrow } from '../utils/storage';

interface DailyBonusViewProps {
  coins: number;
  streakCount: number;
  effectiveDay: number; // 1..7
  claimedToday: boolean;
  totalClaims: number;
  onClaim: (amount: number) => void;
}

export function DailyBonusView({
  coins,
  streakCount,
  effectiveDay,
  claimedToday,
  totalClaims,
  onClaim,
}: DailyBonusViewProps) {
  const [countdown, setCountdown] = useState<string>(() => getTimeUntilTomorrow());

  useEffect(() => {
    if (!claimedToday) return;
    const timer = window.setInterval(() => {
      setCountdown(getTimeUntilTomorrow());
    }, 1000);
    return () => window.clearInterval(timer);
  }, [claimedToday]);

  const todayReward = DAILY_STREAK_REWARDS[effectiveDay - 1] ?? DAILY_STREAK_REWARDS[0];
  const progressPercent = Math.round(((claimedToday ? effectiveDay : Math.max(0, effectiveDay - 1)) / 7) * 100);

  return (
    <div className="animate-view-enter space-y-6">
      {/* Header Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-amber-500 via-orange-500 to-rose-600 p-6 shadow-2xl shadow-orange-600/20 ring-1 ring-white/20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-white/20 blur-2xl"
        />
        <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-semibold text-white/90">
              <Flame className="h-4 w-4 fill-amber-200 text-amber-100" />
              <span className="tabular-nums">
                {streakCount} {streakCount === 1 ? 'day' : 'days'} streak
              </span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{totalClaims} total claims</span>
            </div>
            <h1 className="font-display text-3xl font-extrabold tracking-tight text-white">
              Daily Login Bonus
            </h1>
            <p className="max-w-md text-sm font-medium text-white/90">
              Check in every day to climb the 7-day ladder and earn bigger coin drops.
            </p>
          </div>

          <div className="flex items-center gap-3 rounded-2xl bg-black/20 px-4 py-3 backdrop-blur-sm shrink-0">
            <span className="text-3xl" aria-hidden="true">🪙</span>
            <div>
              <div className="text-xs font-medium text-white/80">Your balance</div>
              <div className="font-display text-2xl font-extrabold text-white tabular-nums">
                {coins.toLocaleString()}
              </div>
            </div>
          </div>
        </div>

        {/* 7-day Progress Bar */}
        <div className="relative mt-5 space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold text-white/90">
            <span>Weekly ladder</span>
            <span className="tabular-nums">Day {effectiveDay} of 7</span>
          </div>
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-black/25">
            <div
              className="h-full rounded-full bg-white transition-transform duration-500 ease-out origin-left"
              style={{ transform: `scaleX(${Math.max(0.06, progressPercent / 100)})` }}
            />
          </div>
        </div>
      </section>

      {/* 7-Day Streak Grid */}
      <section aria-label="7-day reward streak" className="space-y-3">
        <h2 className="font-display text-lg font-bold tracking-tight text-white">
          7-Day Streak Rewards
        </h2>

        <div className="grid grid-cols-4 gap-2.5 sm:grid-cols-7">
          {DAILY_STREAK_REWARDS.map((item) => {
            const isClaimed = claimedToday ? item.day <= effectiveDay : item.day < effectiveDay;
            const isTodayTarget = !claimedToday && item.day === effectiveDay;
            const isLast = item.day === 7;

            return (
              <div
                key={item.day}
                className={`relative flex flex-col items-center justify-between rounded-2xl p-3 text-center transition-transform duration-200 ${
                  isLast ? 'col-span-2 sm:col-span-1' : ''
                } ${
                  isTodayTarget
                    ? 'bg-gradient-to-b from-amber-400/25 to-orange-500/15 ring-2 ring-amber-400 shadow-lg shadow-amber-500/15 -translate-y-0.5'
                    : isClaimed
                      ? 'bg-emerald-500/15 ring-1 ring-emerald-400/40'
                      : 'bg-[#1a1e3a] ring-1 ring-white/10'
                }`}
              >
                <span
                  className={`text-xs font-bold ${
                    isTodayTarget
                      ? 'text-amber-300'
                      : isClaimed
                        ? 'text-emerald-300'
                        : 'text-slate-400'
                  }`}
                >
                  Day {item.day}
                </span>

                <div className="my-2 flex h-10 w-10 items-center justify-center rounded-xl bg-black/20 text-2xl">
                  {isClaimed ? (
                    <Check className="h-5 w-5 text-emerald-300" strokeWidth={3} />
                  ) : (
                    <span aria-hidden="true">{item.emoji}</span>
                  )}
                </div>

                <div
                  className={`font-display text-sm font-extrabold tabular-nums ${
                    isTodayTarget
                      ? 'text-white'
                      : isClaimed
                        ? 'text-emerald-200'
                        : 'text-slate-200'
                  }`}
                >
                  +{item.coins}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Primary Claim CTA */}
      <section className="rounded-3xl bg-[#1a1e3a] p-5 text-center shadow-xl shadow-black/25 ring-1 ring-white/10">
        {claimedToday ? (
          <div className="space-y-4">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500/20 text-emerald-300">
              <Check className="h-7 w-7" strokeWidth={2.5} />
            </div>
            <div className="space-y-1">
              <h3 className="font-display text-xl font-extrabold text-white">
                Today&apos;s bonus claimed!
              </h3>
              <p className="text-sm text-slate-300">
                Come back tomorrow to continue your streak and unlock even more coins.
              </p>
            </div>
            <button
              type="button"
              disabled
              className="inline-flex min-h-[52px] w-full max-w-sm items-center justify-center gap-2 rounded-2xl bg-white/10 px-6 py-3 text-base font-bold text-slate-300 cursor-not-allowed"
            >
              <Clock className="h-5 w-5" />
              <span className="tabular-nums">Come back tomorrow · {countdown}</span>
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-400/20 text-amber-300">
              <Gift className="h-7 w-7" />
            </div>
            <div className="space-y-1">
              <h3 className="font-display text-xl font-extrabold text-white">
                Day {todayReward.day} Reward Ready
              </h3>
              <p className="text-sm text-slate-300">
                Tap below to add{' '}
                <strong className="font-bold text-amber-300 tabular-nums">
                  {todayReward.coins} coins
                </strong>{' '}
                to your balance right away.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onClaim(todayReward.coins)}
              className="inline-flex min-h-[54px] w-full max-w-sm items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-amber-400 to-orange-500 px-6 py-3 text-base font-extrabold text-slate-950 shadow-lg shadow-amber-500/25 transition-transform duration-150 hover:from-amber-300 hover:to-orange-400 active:scale-[0.97] cursor-pointer"
            >
              <Gift className="h-5 w-5" />
              <span className="tabular-nums">Claim +{todayReward.coins} Coins</span>
            </button>
          </div>
        )}
      </section>

      <div className="flex items-center gap-3 rounded-2xl bg-amber-500/10 px-4 py-3.5 text-sm font-medium text-amber-200 ring-1 ring-amber-400/25">
        <ShieldCheck className="h-5 w-5 shrink-0 text-amber-300" />
        <span>{REWARD_NOTICE_TEXT}.</span>
      </div>
    </div>
  );
}
