import { useMemo } from 'react';
import {
  CheckCircle2,
  Clock,
  Lock,
  ShieldCheck,
  Smartphone,
  Wallet,
} from 'lucide-react';
import { RECHARGE_TIERS, REWARD_NOTICE_TEXT, type RechargeTier } from '../data/games';

interface RechargeViewProps {
  coins: number;
  onTierTap: (message: string, tone?: 'success' | 'info' | 'coin') => void;
  onTap: () => void;
}

export function RechargeView({ coins, onTierTap, onTap }: RechargeViewProps) {
  const { nextTier, previousTarget, progressPercent, coinsToGo, allUnlocked } = useMemo(() => {
    const upcoming = RECHARGE_TIERS.find((tier) => coins < tier.coinsRequired);
    if (!upcoming) {
      return {
        nextTier: RECHARGE_TIERS[RECHARGE_TIERS.length - 1],
        previousTarget: 0,
        progressPercent: 100,
        coinsToGo: 0,
        allUnlocked: true,
      };
    }

    const idx = RECHARGE_TIERS.findIndex((t) => t.id === upcoming.id);
    const prev = idx > 0 ? RECHARGE_TIERS[idx - 1].coinsRequired : 0;
    const rawPercent = Math.max(0, Math.min(100, (coins / upcoming.coinsRequired) * 100));

    return {
      nextTier: upcoming,
      previousTarget: prev,
      progressPercent: Math.round(rawPercent),
      coinsToGo: Math.max(0, upcoming.coinsRequired - coins),
      allUnlocked: false,
    };
  }, [coins]);

  const handleTierAction = (tier: RechargeTier, unlocked: boolean) => {
    onTap();
    if (unlocked) {
      onTierTap(
        `${tier.title} unlocked! Recharge rewards starting soon - keep collecting coins.`,
        'coin'
      );
    } else {
      const remaining = Math.max(0, tier.coinsRequired - coins);
      onTierTap(
        `Collect ${remaining.toLocaleString()} more coins to unlock ${tier.title}.`,
        'info'
      );
    }
  };

  return (
    <div className="animate-view-enter space-y-6">
      {/* Balance & Progress Hero */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-600 via-teal-600 to-cyan-700 p-6 shadow-2xl shadow-emerald-900/30 ring-1 ring-white/20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-12 -right-12 h-44 w-44 rounded-full bg-white/15 blur-2xl"
        />

        <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-semibold text-white/90">
              <Smartphone className="h-4 w-4 shrink-0" />
              <span>Mobile Recharge Milestones</span>
            </div>
            <h1 className="font-display text-3xl font-extrabold tracking-tight text-white">
              Recharge Rewards
            </h1>
            <p className="max-w-md text-sm font-medium text-white/90">
              Track your saved coins and climb toward mobile recharge reward tiers.
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-3 rounded-2xl bg-black/20 px-4 py-3 backdrop-blur-sm">
            <span className="text-3xl" aria-hidden="true">
              🪙
            </span>
            <div>
              <div className="text-xs font-medium text-white/80">Your coins</div>
              <div className="font-display text-2xl font-extrabold text-white tabular-nums">
                {coins.toLocaleString()}
              </div>
            </div>
          </div>
        </div>

        {/* Animated Progress Bar to Next Reward */}
        <div className="relative mt-6 space-y-2.5 rounded-2xl bg-black/20 p-4 backdrop-blur-sm">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-white sm:text-sm">
            <span className="tabular-nums">
              {allUnlocked
                ? `${coins.toLocaleString()} / ${nextTier.coinsRequired.toLocaleString()} coins — All tiers reached!`
                : `${coins.toLocaleString()} / ${nextTier.coinsRequired.toLocaleString()} coins — ${coinsToGo.toLocaleString()} coins to ${nextTier.title}`}
            </span>
            <span className="text-amber-200 tabular-nums">{progressPercent}%</span>
          </div>

          <div
            role="progressbar"
            aria-valuenow={progressPercent}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Progress to next recharge reward"
            className="h-3.5 w-full overflow-hidden rounded-full bg-black/35"
          >
            <div
              className="h-full origin-left rounded-full bg-gradient-to-r from-amber-300 via-yellow-200 to-white transition-transform duration-700 ease-out"
              style={{
                transform: `scaleX(${Math.max(0.03, progressPercent / 100)})`,
                willChange: 'transform',
              }}
            />
          </div>

          {!allUnlocked && previousTarget > 0 && (
            <div className="text-xs font-medium text-white/80 tabular-nums">
              Previous milestone passed: {previousTarget.toLocaleString()} coins
            </div>
          )}
        </div>
      </section>

      {/* Honest Notice Banner */}
      <div className="flex items-center gap-3 rounded-2xl bg-amber-500/12 px-4 py-3.5 text-sm font-semibold text-amber-200 ring-1 ring-amber-400/35">
        <ShieldCheck className="h-5 w-5 shrink-0 text-amber-300" />
        <span>{REWARD_NOTICE_TEXT}</span>
      </div>

      {/* Reward Tier Cards */}
      <section aria-label="Recharge coin tiers" className="space-y-3.5">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="font-display text-lg font-bold tracking-tight text-white">
            Recharge Tiers
          </h2>
          <span className="text-xs font-medium text-slate-400 tabular-nums">
            3 milestones
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {RECHARGE_TIERS.map((tier) => {
            const unlocked = coins >= tier.coinsRequired;
            const remaining = Math.max(0, tier.coinsRequired - coins);
            const tierPercent = Math.min(100, Math.round((coins / tier.coinsRequired) * 100));

            return (
              <div
                key={tier.id}
                className={`flex flex-col justify-between rounded-3xl bg-gradient-to-br ${tier.gradient} p-5 shadow-xl shadow-black/25 ring-1 transition-transform duration-200 ${
                  unlocked
                    ? 'ring-emerald-400/60'
                    : 'ring-white/10'
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex h-13 w-13 items-center justify-center rounded-2xl bg-black/25 text-3xl">
                      <span aria-hidden="true">{tier.emoji}</span>
                    </div>
                    <span
                      className={`inline-flex items-center gap-1 text-xs font-bold ${
                        unlocked ? 'text-emerald-300' : 'text-slate-400'
                      }`}
                    >
                      {unlocked ? (
                        <>
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          <span>Unlocked</span>
                        </>
                      ) : (
                        <>
                          <Lock className="h-3.5 w-3.5" />
                          <span>Locked</span>
                        </>
                      )}
                    </span>
                  </div>

                  <div className="space-y-1">
                    <div className="font-display text-2xl font-extrabold tracking-tight text-white">
                      {tier.title}
                    </div>
                    <div className="text-sm font-bold text-amber-300 tabular-nums">
                      🪙 {tier.coinsRequired.toLocaleString()} coins
                    </div>
                    <p className="pt-1 text-xs leading-relaxed text-slate-300">
                      {tier.description}
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex justify-between text-[11px] font-semibold text-slate-300 tabular-nums">
                      <span>{Math.min(coins, tier.coinsRequired).toLocaleString()} collected</span>
                      <span>{tierPercent}%</span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-black/30">
                      <div
                        className={`h-full origin-left rounded-full transition-transform duration-500 ease-out ${
                          unlocked
                            ? 'bg-emerald-400'
                            : 'bg-gradient-to-r from-amber-400 to-orange-400'
                        }`}
                        style={{
                          transform: `scaleX(${Math.max(0.02, tierPercent / 100)})`,
                        }}
                      />
                    </div>
                  </div>
                </div>

                <div className="mt-5">
                  <button
                    type="button"
                    onClick={() => handleTierAction(tier, unlocked)}
                    className={`inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-2xl px-4 py-2.5 text-sm font-extrabold transition-transform duration-150 active:scale-[0.97] cursor-pointer ${
                      unlocked
                        ? 'bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/20 hover:bg-emerald-400'
                        : 'bg-white/10 text-slate-100 hover:bg-white/18'
                    }`}
                  >
                    {unlocked ? (
                      <>
                        <Clock className="h-4 w-4 shrink-0" />
                        <span>Coming soon</span>
                      </>
                    ) : (
                      <>
                        <Lock className="h-4 w-4 shrink-0 text-amber-300" />
                        <span className="tabular-nums">
                          {remaining.toLocaleString()} coins needed
                        </span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Withdrawal Coming Soon Section */}
      <section
        aria-label="Withdrawal coming soon"
        className="rounded-3xl bg-[#1a1e3a] p-5 shadow-xl shadow-black/25 ring-1 ring-white/10 sm:p-6"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-sky-500/20 text-sky-300">
            <Wallet className="h-6 w-6" />
          </div>
          <div className="space-y-1.5">
            <h3 className="font-display text-lg font-bold tracking-tight text-white">
              Withdrawal coming soon
            </h3>
            <p className="text-sm leading-relaxed text-slate-300">
              Withdrawals and recharge redemption are not live yet and will open soon. Keep
              playing games, claiming your daily login streak, and spinning the wheel — all of
              your coins are being saved safely on this device.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
