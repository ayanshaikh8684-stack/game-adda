import { ArrowRight, CalendarCheck2, Clock, Disc3, Play, ShieldCheck } from 'lucide-react';
import { GAMES, REWARD_NOTICE_TEXT } from '../data/games';
import { ShareCard } from './ShareCard';

export type TabKey = 'home' | 'bonus' | 'spin' | 'leaderboard';

interface HomeViewProps {
  playerName: string;
  bonusReady: boolean;
  spinReady: boolean;
  streakCount: number;
  onNavigate: (tab: TabKey) => void;
  onCopied: () => void;
  onTap: () => void;
}

export function HomeView({
  playerName,
  bonusReady,
  spinReady,
  streakCount,
  onNavigate,
  onCopied,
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

      {/* Big Game Cards Grid */}
      <section aria-label="Games library" className="space-y-3.5">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="font-display text-lg font-bold tracking-tight text-white">
            Featured Games
          </h2>
          <span className="text-xs font-medium text-slate-400 tabular-nums">
            5 live · 1 coming soon
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {GAMES.map((game, index) => {
            if (game.comingSoon) {
              return (
                <div
                  key={game.id}
                  aria-disabled="true"
                  className="relative flex min-h-[188px] flex-col justify-between overflow-hidden rounded-3xl bg-gradient-to-br from-[#232744] to-[#171a30] p-5 opacity-80 ring-1 ring-white/10 select-none"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/5 text-4xl grayscale">
                      <span aria-hidden="true">{game.emoji}</span>
                    </div>
                    <span className="text-xs font-semibold text-slate-400">
                      {game.genre} · Coming soon
                    </span>
                  </div>

                  <div className="mt-4 space-y-1">
                    <h3 className="font-display text-2xl font-extrabold tracking-tight text-slate-200">
                      {game.title}
                    </h3>
                    <p className="text-sm leading-snug text-slate-400">{game.tagline}</p>
                  </div>

                  <div className="mt-4">
                    <div className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-2xl bg-white/10 px-4 py-2.5 text-sm font-bold text-slate-300">
                      <Clock className="h-4 w-4" />
                      <span>Coming Soon</span>
                    </div>
                  </div>
                </div>
              );
            }

            return (
              <a
                key={game.id}
                href={game.url}
                onClick={onTap}
                className={`card-shine gpu-layer group relative flex min-h-[188px] flex-col justify-between overflow-hidden rounded-3xl bg-gradient-to-br ${game.gradient} p-5 shadow-xl ${game.accentGlow} ring-1 ring-white/20 transition-transform duration-200 ease-out hover:-translate-y-1 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300`}
              >
                {/* Soft decorative radial highlight */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-10 -right-10 h-36 w-36 rounded-full bg-white/20 blur-2xl"
                />

                <div className="relative flex items-start justify-between gap-3">
                  <div
                    className="animate-float flex h-16 w-16 items-center justify-center rounded-2xl bg-black/20 text-4xl shadow-inner backdrop-blur-sm"
                    style={{ animationDelay: `${index * 0.35}s` }}
                  >
                    <span aria-hidden="true">{game.emoji}</span>
                  </div>
                  <span className="text-xs font-semibold text-white/85 drop-shadow-sm">
                    {game.genre}
                  </span>
                </div>

                <div className="relative mt-4 space-y-1">
                  <h3 className="font-display text-2xl font-extrabold tracking-tight text-white drop-shadow-sm">
                    {game.title}
                  </h3>
                  <p className="text-sm leading-snug font-medium text-white/90">
                    {game.tagline}
                  </p>
                </div>

                <div className="relative mt-4">
                  <span
                    className={`inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-2xl px-5 py-2.5 text-sm font-extrabold shadow-lg shadow-black/15 transition-colors duration-150 ${game.buttonBg}`}
                  >
                    <Play className="h-4 w-4 fill-current" />
                    <span>Play</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                  </span>
                </div>
              </a>
            );
          })}
        </div>
      </section>

      {/* Reward Note */}
      <div className="flex items-center gap-3 rounded-2xl bg-amber-500/10 px-4 py-3.5 text-sm font-medium text-amber-200 ring-1 ring-amber-400/25">
        <ShieldCheck className="h-5 w-5 shrink-0 text-amber-300" />
        <span>{REWARD_NOTICE_TEXT}. No ads, no sign-up required.</span>
      </div>

      {/* Share Section */}
      <ShareCard onCopied={onCopied} onTap={onTap} />
    </div>
  );
}
