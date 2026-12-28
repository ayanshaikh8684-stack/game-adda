import { ArrowRight, CalendarCheck2, Disc3, Play, ShieldCheck } from 'lucide-react';
import { GAMES, REWARD_NOTICE_TEXT } from '../data/games';
import { GameArtwork } from './GameArtwork';
import { ShareCard } from './ShareCard';

export type TabKey = 'home' | 'bonus' | 'spin' | 'withdraw' | 'leaderboard';

interface HomeViewProps {
  playerName: string;
  bonusReady: boolean;
  spinReady: boolean;
  streakCount: number;
  shareRewardClaimed: boolean;
  onClaimShareReward: () => boolean;
  onNavigate: (tab: TabKey) => void;
  onCopied: () => void;
  onShareFeedback: (message: string, tone?: 'success' | 'info' | 'coin') => void;
  onTap: () => void;
}

export function HomeView({
  playerName,
  bonusReady,
  spinReady,
  streakCount,
  shareRewardClaimed,
  onClaimShareReward,
  onNavigate,
  onCopied,
  onShareFeedback,
  onTap,
}: HomeViewProps) {
  const greetingName = playerName.trim();

  return (
    <div className="animate-view-enter space-y-6">
      {/* Compact Welcome & Reward Shortcuts */}
      <section className="space-y-4">
        <div className="flex flex-col gap-1">
          <h1 className="font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl text-balance">
            {greetingName ? `Ready to play, ${greetingName}?` : 'All your games in one place'}
          </h1>
          <p className="text-sm text-slate-300">
            Pick a game below to jump right in, or grab today&apos;s free coins.
          </p>
        </div>

        {/* Reward Action Strip */}
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => {
              onTap();
              onNavigate('bonus');
            }}
            className={`group flex min-h-[68px] items-center gap-3 rounded-2xl p-3.5 text-left transition-transform duration-150 active:scale-[0.97] cursor-pointer ${
              bonusReady
                ? 'bg-gradient-to-br from-amber-500/25 via-orange-500/15 to-[#1a1e3a] ring-1 ring-amber-400/50 hover:from-amber-500/30'
                : 'bg-[#1a1e3a] ring-1 ring-white/10 hover:bg-[#212649]'
            }`}
          >
            <div
              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                bonusReady ? 'bg-amber-400 text-slate-950' : 'bg-white/10 text-slate-300'
              }`}
            >
              <CalendarCheck2 className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <div className="truncate font-display text-sm font-bold text-white">
                Daily Bonus
              </div>
              <div className="truncate text-xs font-medium text-amber-200/90 tabular-nums">
                {bonusReady
                  ? 'Claim now'
                  : streakCount > 0
                    ? `${streakCount}-day streak`
                    : 'Claimed today'}
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => {
              onTap();
              onNavigate('spin');
            }}
            className={`group flex min-h-[68px] items-center gap-3 rounded-2xl p-3.5 text-left transition-transform duration-150 active:scale-[0.97] cursor-pointer ${
              spinReady
                ? 'bg-gradient-to-br from-fuchsia-500/25 via-pink-500/15 to-[#1a1e3a] ring-1 ring-pink-400/50 hover:from-fuchsia-500/30'
                : 'bg-[#1a1e3a] ring-1 ring-white/10 hover:bg-[#212649]'
            }`}
          >
            <div
              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                spinReady ? 'bg-pink-400 text-slate-950' : 'bg-white/10 text-slate-300'
              }`}
            >
              <Disc3 className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <div className="truncate font-display text-sm font-bold text-white">
                Spin Wheel
              </div>
              <div className="truncate text-xs font-medium text-pink-200/90">
                {spinReady ? '1 free spin ready' : 'Come back tomorrow'}
              </div>
            </div>
          </button>
        </div>
      </section>

      {/* Big 3D-Illustrated Game Cards Grid */}
      <section aria-label="Games library" className="space-y-4">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="font-display text-lg font-bold tracking-tight text-white">
            Featured Games
          </h2>
          <span className="text-xs font-medium text-slate-400 tabular-nums">
            8 live games
          </span>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {GAMES.map((game) => (
            <a
              key={game.id}
              href={game.url}
              onClick={onTap}
              className={`card-shine gpu-layer group relative flex flex-col overflow-hidden rounded-[26px] bg-gradient-to-b ${game.cardDeckBg} shadow-[0_20px_38px_-14px_rgba(0,0,0,0.72)] ring-1 ring-inset ring-white/20 transition-transform duration-200 ease-out hover:-translate-y-1.5 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300`}
            >
              {/* 3D Illustrated Scene Stage */}
              <div className="relative h-52 w-full overflow-hidden bg-slate-900">
                <div className="gpu-layer h-full w-full transition-transform duration-300 ease-out group-hover:scale-[1.06]">
                  <GameArtwork gameId={game.id} />
                </div>

                {/* Glossy highlight sheen across the top */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-white/30 via-white/8 to-transparent"
                />
                {/* Curved glass reflection accent */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-12 -left-10 h-28 w-[130%] -rotate-3 rounded-full bg-white/12 blur-md"
                />

                {/* Inner rim edge lighting */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-t-[26px] shadow-[inset_0_2px_12px_rgba(255,255,255,0.28)]"
                />

                {/* Soft bottom scrim blending illustration seamlessly into card deck */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/75 via-black/30 to-transparent"
                />

                {/* Category Badge */}
                <div className="absolute top-3.5 right-3.5 rounded-full bg-black/50 px-3 py-1 text-[11px] font-bold tracking-wide text-white shadow-md ring-1 ring-white/25 backdrop-blur-md">
                  {game.genre}
                </div>
              </div>

              {/* Content & Glossy Play Button */}
              <div className="relative flex flex-1 flex-col justify-between gap-4 p-5 pt-3.5">
                {/* Subtle divider specular line */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-5 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent"
                />

                <div className="space-y-1.5">
                  <h3 className="font-display text-2xl font-extrabold tracking-tight text-white [text-shadow:0_2px_12px_rgba(0,0,0,0.65)]">
                    {game.title}
                  </h3>
                  <p className="text-sm leading-snug font-medium text-slate-200/90">
                    {game.tagline}
                  </p>
                </div>

                {/* Prominent Glossy Play Button */}
                <div className="pt-0.5">
                  <span
                    className={`relative inline-flex min-h-[48px] w-full items-center justify-center gap-2 overflow-hidden rounded-2xl px-5 py-2.5 text-sm font-extrabold shadow-lg ring-1 ring-inset ring-white/40 transition-transform duration-150 ${game.buttonBg}`}
                  >
                    {/* Top glossy bevel highlight on button */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-2 top-0.5 h-[44%] rounded-t-xl bg-gradient-to-b from-white/55 to-white/5"
                    />
                    <Play className="relative h-4 w-4 fill-current" />
                    <span className="relative tracking-wide">Play</span>
                    <ArrowRight className="relative h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Reward Note */}
      <div className="flex items-center gap-3 rounded-2xl bg-amber-500/10 px-4 py-3.5 text-sm font-medium text-amber-200 ring-1 ring-amber-400/25">
        <ShieldCheck className="h-5 w-5 shrink-0 text-amber-300" />
        <span>{REWARD_NOTICE_TEXT}. No ads, no sign-up required.</span>
      </div>

      {/* Share Section */}
      <ShareCard
        shareRewardClaimed={shareRewardClaimed}
        onClaimShareReward={onClaimShareReward}
        onCopied={onCopied}
        onShareFeedback={onShareFeedback}
        onTap={onTap}
      />
    </div>
  );
}
