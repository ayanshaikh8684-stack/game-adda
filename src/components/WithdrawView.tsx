import { useMemo, useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  Clock,
  Lock,
  Save,
  ShieldCheck,
  Wallet,
} from 'lucide-react';
import { REWARD_NOTICE_TEXT, WITHDRAW_TIERS, type WithdrawTier } from '../data/games';

interface WithdrawViewProps {
  coins: number;
  savedUpiId: string;
  onSaveUpiId: (upiId: string) => void;
  onFeedback: (message: string, tone?: 'success' | 'info' | 'coin') => void;
  onTap: () => void;
}

const MIN_WITHDRAW_COINS = WITHDRAW_TIERS[0].coinsRequired; // 5,000

export function WithdrawView({
  coins,
  savedUpiId,
  onSaveUpiId,
  onFeedback,
  onTap,
}: WithdrawViewProps) {
  const [draftUpi, setDraftUpi] = useState(savedUpiId);
  const [error, setError] = useState<string | null>(null);

  const { nextTier, previousTarget, progressPercent, coinsToGo, allUnlocked } = useMemo(() => {
    const upcoming = WITHDRAW_TIERS.find((tier) => coins < tier.coinsRequired);
    if (!upcoming) {
      return {
        nextTier: WITHDRAW_TIERS[WITHDRAW_TIERS.length - 1],
        previousTarget: 0,
        progressPercent: 100,
        coinsToGo: 0,
        allUnlocked: true,
      };
    }

    const idx = WITHDRAW_TIERS.findIndex((t) => t.id === upcoming.id);
    const prev = idx > 0 ? WITHDRAW_TIERS[idx - 1].coinsRequired : 0;
    const rawPercent = Math.max(0, Math.min(100, (coins / upcoming.coinsRequired) * 100));

    return {
      nextTier: upcoming,
      previousTarget: prev,
      progressPercent: Math.round(rawPercent),
      coinsToGo: Math.max(0, upcoming.coinsRequired - coins),
      allUnlocked: false,
    };
  }, [coins]);

  const hasValidSavedUpi = Boolean(savedUpiId.trim() && savedUpiId.includes('@'));
  const hasEnoughCoins = coins >= MIN_WITHDRAW_COINS;
  const canTapWithdraw = hasEnoughCoins && hasValidSavedUpi;
  const coinsShortForMin = Math.max(0, MIN_WITHDRAW_COINS - coins);

  const handleUpiSubmit = (e: FormEvent) => {
    e.preventDefault();
    onTap();
    const cleaned = draftUpi.trim();

    if (!cleaned || !cleaned.includes('@') || cleaned.startsWith('@') || cleaned.endsWith('@')) {
      setError('Please enter a valid UPI ID (example: yourname@upi).');
      return;
    }

    setError(null);
    setDraftUpi(cleaned);
    onSaveUpiId(cleaned);
  };

  const handleTierAction = (tier: WithdrawTier, unlocked: boolean) => {
    onTap();
    if (unlocked) {
      onFeedback(REWARD_NOTICE_TEXT, 'info');
    } else {
      const remaining = Math.max(0, tier.coinsRequired - coins);
      onFeedback(
        `Collect ${remaining.toLocaleString()} more coins to reach ${tier.title} withdrawal.`,
        'info'
      );
    }
  };

  const handleWithdrawClick = () => {
    onTap();
    if (!canTapWithdraw) return;
    // Honest coming-soon feedback only — never claim money was sent
    onFeedback(REWARD_NOTICE_TEXT, 'info');
  };

  const missingHelperText = (() => {
    if (!hasEnoughCoins && !hasValidSavedUpi) {
      return `Need ${coinsShortForMin.toLocaleString()} more coins and a saved UPI ID to unlock withdrawal.`;
    }
    if (!hasEnoughCoins) {
      return `Need ${coinsShortForMin.toLocaleString()} more coins to reach the ₹10 UPI tier.`;
    }
    if (!hasValidSavedUpi) {
      return 'Save a valid UPI ID above to enable the Withdraw button.';
    }
    return 'Withdrawals starting soon - tapping Withdraw shows status only (no payout sent yet).';
  })();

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
              <Wallet className="h-4 w-4 shrink-0" />
              <span>UPI Withdrawal Rewards</span>
            </div>
            <h1 className="font-display text-3xl font-extrabold tracking-tight text-white">
              Withdraw Coins
            </h1>
            <p className="max-w-md text-sm font-medium text-white/90">
              Track your saved coins and progress toward direct UPI withdrawal milestones.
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

        {/* Animated Progress Bar to Next Withdrawal Tier */}
        <div className="relative mt-6 space-y-2.5 rounded-2xl bg-black/20 p-4 backdrop-blur-sm">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-white sm:text-sm">
            <span className="tabular-nums">
              {allUnlocked
                ? `${coins.toLocaleString()} / ${nextTier.coinsRequired.toLocaleString()} coins — All tiers reached!`
                : `${coins.toLocaleString()} / ${nextTier.coinsRequired.toLocaleString()} coins — ${coinsToGo.toLocaleString()} coins to ${nextTier.title} withdrawal`}
            </span>
            <span className="text-amber-200 tabular-nums">{progressPercent}%</span>
          </div>

          <div
            role="progressbar"
            aria-valuenow={progressPercent}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Progress to next withdrawal tier"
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

      {/* UPI ID Input & Withdraw CTA */}
      <section className="space-y-5 rounded-3xl bg-[#1a1e3a] p-5 shadow-xl shadow-black/25 ring-1 ring-white/10 sm:p-6">
        <form onSubmit={handleUpiSubmit} className="space-y-3" noValidate>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label
              htmlFor="upi-id-input"
              className="font-display text-base font-bold text-white"
            >
              Your UPI ID
            </label>
            {hasValidSavedUpi && (
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-300">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <span>Saved: {savedUpiId}</span>
              </span>
            )}
          </div>

          <p className="text-xs text-slate-400">
            Stored safely on this device so you&apos;re ready when withdrawals open. You can edit
            it anytime.
          </p>

          <div className="flex flex-col gap-2.5 sm:flex-row">
            <input
              id="upi-id-input"
              type="text"
              inputMode="email"
              autoComplete="off"
              maxLength={64}
              value={draftUpi}
              onChange={(e) => {
                setDraftUpi(e.target.value);
                if (error) setError(null);
              }}
              placeholder="yourname@upi"
              aria-invalid={Boolean(error)}
              className={`min-h-[48px] flex-1 rounded-2xl bg-[#0f1123] px-4 text-sm font-semibold text-white placeholder:text-slate-500 ring-1 transition-shadow focus:ring-2 focus:outline-none ${
                error
                  ? 'ring-rose-400/70 focus:ring-rose-400'
                  : 'ring-white/15 focus:ring-amber-400'
              }`}
            />
            <button
              type="submit"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-sky-400 to-indigo-500 px-6 py-2.5 text-sm font-extrabold text-slate-950 shadow-lg shadow-sky-500/20 transition-transform duration-150 hover:brightness-110 active:scale-[0.97] cursor-pointer whitespace-nowrap"
            >
              <Save className="h-4 w-4" />
              <span>Save</span>
            </button>
          </div>

          {error && (
            <p role="alert" className="text-xs font-semibold text-rose-300">
              {error}
            </p>
          )}
        </form>

        <div className="border-t border-white/10 pt-5 space-y-2.5">
          <button
            type="button"
            disabled={!canTapWithdraw}
            onClick={handleWithdrawClick}
            className={`inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl px-6 py-3 text-base font-extrabold transition-transform duration-150 ${
              canTapWithdraw
                ? 'bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 shadow-lg shadow-amber-500/25 hover:brightness-110 active:scale-[0.97] cursor-pointer'
                : 'bg-white/10 text-slate-400 cursor-not-allowed'
            }`}
          >
            {canTapWithdraw ? (
              <>
                <Clock className="h-5 w-5" />
                <span>Withdraw (Coming soon)</span>
              </>
            ) : (
              <>
                <Lock className="h-5 w-5" />
                <span>Withdraw</span>
              </>
            )}
          </button>

          <p className="text-center text-xs font-medium text-slate-300">
            {missingHelperText}
          </p>
        </div>
      </section>

      {/* Withdrawal Tier Cards */}
      <section aria-label="UPI withdrawal coin tiers" className="space-y-3.5">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="font-display text-lg font-bold tracking-tight text-white">
            Withdrawal Tiers
          </h2>
          <span className="text-xs font-medium text-slate-400 tabular-nums">
            3 milestones
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {WITHDRAW_TIERS.map((tier) => {
            const unlocked = coins >= tier.coinsRequired;
            const remaining = Math.max(0, tier.coinsRequired - coins);
            const tierPercent = Math.min(100, Math.round((coins / tier.coinsRequired) * 100));

            return (
              <div
                key={tier.id}
                className={`flex flex-col justify-between rounded-3xl bg-gradient-to-br ${tier.gradient} p-5 shadow-xl shadow-black/25 ring-1 transition-transform duration-200 ${
                  unlocked ? 'ring-emerald-400/60' : 'ring-white/10'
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
                          <span>Reached</span>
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
    </div>
  );
}
