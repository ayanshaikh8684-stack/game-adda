import { useMemo, useState, type FormEvent } from 'react';
import { Crown, Save, ShieldCheck, Trophy, User } from 'lucide-react';
import { REWARD_NOTICE_TEXT, SAMPLE_LEADERBOARD } from '../data/games';
import { ShareCard } from './ShareCard';

interface LeaderboardViewProps {
  playerName: string;
  coins: number;
  shareRewardClaimed: boolean;
  onClaimShareReward: () => boolean;
  onSaveName: (name: string) => void;
  onCopied: () => void;
  onShareFeedback: (message: string, tone?: 'success' | 'info' | 'coin') => void;
  onTap: () => void;
}

interface RankRow {
  id: string;
  name: string;
  coins: number;
  avatar: string;
  isPlayer: boolean;
}

export function LeaderboardView({
  playerName,
  coins,
  shareRewardClaimed,
  onClaimShareReward,
  onSaveName,
  onCopied,
  onShareFeedback,
  onTap,
}: LeaderboardViewProps) {
  const [draftName, setDraftName] = useState(playerName);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = draftName.trim().slice(0, 24);
    onSaveName(cleaned);
    setDraftName(cleaned);
  };

  const rankedRows = useMemo<RankRow[]>(() => {
    const entries: RankRow[] = SAMPLE_LEADERBOARD.map((sample) => ({
      id: sample.id,
      name: sample.name,
      coins: sample.coins,
      avatar: sample.avatar,
      isPlayer: false,
    }));

    entries.push({
      id: 'current-player',
      name: playerName.trim() || 'You (Player)',
      coins,
      avatar: '🎮',
      isPlayer: true,
    });

    return entries.sort((a, b) => {
      if (b.coins !== a.coins) return b.coins - a.coins;
      return a.isPlayer ? -1 : 1;
    });
  }, [playerName, coins]);

  const playerRank = rankedRows.findIndex((row) => row.isPlayer) + 1;

  return (
    <div className="animate-view-enter space-y-6">
      {/* Header */}
      <section className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1">
          <h1 className="font-display text-3xl font-extrabold tracking-tight text-white">
            Leaderboard
          </h1>
          <p className="text-sm text-slate-300">
            Preview standings · Global rankings are coming soon.
          </p>
        </div>

        <div className="flex items-center gap-2 text-sm font-semibold text-amber-300 tabular-nums">
          <Trophy className="h-4 w-4 shrink-0" />
          <span>
            Your rank: #{playerRank} · {coins.toLocaleString()} coins
          </span>
        </div>
      </section>

      {/* Player Name Entry */}
      <section className="rounded-3xl bg-[#1a1e3a] p-5 shadow-xl shadow-black/25 ring-1 ring-white/10">
        <form onSubmit={handleSubmit} className="space-y-3">
          <label
            htmlFor="player-name-input"
            className="flex items-center gap-2 font-display text-base font-bold text-white"
          >
            <User className="h-4 w-4 text-sky-300" />
            <span>Your Player Name</span>
          </label>
          <p className="text-xs text-slate-400">
            Saved on this device only. Appears in the header and below.
          </p>

          <div className="flex flex-col gap-2.5 sm:flex-row">
            <input
              id="player-name-input"
              type="text"
              maxLength={24}
              value={draftName}
              onChange={(e) => setDraftName(e.target.value)}
              placeholder="Enter your name (e.g. Alex)"
              className="min-h-[48px] flex-1 rounded-2xl bg-[#0f1123] px-4 text-sm font-semibold text-white placeholder:text-slate-500 ring-1 ring-white/15 transition-shadow focus:ring-2 focus:ring-amber-400 focus:outline-none"
            />
            <button
              type="submit"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-sky-400 to-indigo-500 px-6 py-2.5 text-sm font-extrabold text-slate-950 shadow-lg shadow-sky-500/20 transition-transform duration-150 hover:brightness-110 active:scale-[0.97] cursor-pointer whitespace-nowrap"
            >
              <Save className="h-4 w-4" />
              <span>Save Name</span>
            </button>
          </div>
        </form>
      </section>

      {/* Standings List */}
      <section
        aria-label="Placeholder leaderboard standings"
        className="overflow-hidden rounded-3xl bg-[#1a1e3a] shadow-xl shadow-black/25 ring-1 ring-white/10"
      >
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
          <h2 className="font-display text-base font-bold text-white">
            Top Players
          </h2>
          <span className="text-xs font-medium text-slate-400">
            Placeholder · Live rankings coming soon
          </span>
        </div>

        <ul className="divide-y divide-white/5">
          {rankedRows.map((row, idx) => {
            const rank = idx + 1;
            const rankLabel =
              rank === 1 ? '🥇' : rank === 2 ? '🥈' : rank === 3 ? '🥉' : `${rank}`;

            return (
              <li
                key={row.id}
                className={`flex min-h-[64px] items-center justify-between gap-3 px-4 py-3 sm:px-5 ${
                  row.isPlayer
                    ? 'bg-gradient-to-r from-amber-500/20 via-amber-400/10 to-transparent ring-1 ring-inset ring-amber-400/40'
                    : ''
                }`}
              >
                <div className="flex min-w-0 items-center gap-3">
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-sm font-extrabold tabular-nums ${
                      rank <= 3
                        ? 'bg-white/10 text-lg'
                        : 'bg-white/5 text-slate-400'
                    }`}
                  >
                    {rankLabel}
                  </span>

                  <div
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-xl"
                    aria-hidden="true"
                  >
                    {row.avatar}
                  </div>

                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="truncate font-display text-sm font-bold text-white sm:text-base">
                        {row.name}
                      </span>
                      {row.isPlayer && (
                        <Crown className="h-3.5 w-3.5 shrink-0 text-amber-300" />
                      )}
                    </div>
                    <div className="text-xs text-slate-400">
                      {row.isPlayer ? 'You · Saved locally' : 'Sample score'}
                    </div>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-1.5 font-display text-base font-extrabold text-amber-300 tabular-nums">
                  <span aria-hidden="true" className="text-sm">🪙</span>
                  <span>{row.coins.toLocaleString()}</span>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <div className="flex items-center gap-3 rounded-2xl bg-amber-500/10 px-4 py-3.5 text-sm font-medium text-amber-200 ring-1 ring-amber-400/25">
        <ShieldCheck className="h-5 w-5 shrink-0 text-amber-300" />
        <span>{REWARD_NOTICE_TEXT}.</span>
      </div>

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
