import { useEffect, useRef, useState } from 'react';
import { Clock, RotateCw, ShieldCheck, Sparkles, X } from 'lucide-react';
import { REWARD_NOTICE_TEXT, WHEEL_SEGMENTS } from '../data/games';
import { getTimeUntilTomorrow } from '../utils/storage';
import { playWheelTick } from '../utils/sound';

interface SpinWheelViewProps {
  spunToday: boolean;
  totalSpins: number;
  soundEnabled: boolean;
  onSpinComplete: (amount: number) => void;
}

const SEGMENT_COUNT = WHEEL_SEGMENTS.length;
const SEGMENT_ANGLE = 360 / SEGMENT_COUNT; // 45 deg
const SPIN_DURATION_MS = 4600;
const WHEEL_SIZE = 320;
const CENTER = WHEEL_SIZE / 2;
const RADIUS = 144;

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function describeWedge(cx: number, cy: number, r: number, startAngle: number, endAngle: number): string {
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end = polarToCartesian(cx, cy, r, startAngle);
  const largeArc = endAngle - startAngle <= 180 ? '0' : '1';
  return `M ${cx} ${cy} L ${start.x} ${start.y} A ${r} ${r} 0 ${largeArc} 0 ${end.x} ${end.y} Z`;
}

export function SpinWheelView({
  spunToday,
  totalSpins,
  soundEnabled,
  onSpinComplete,
}: SpinWheelViewProps) {
  const [rotation, setRotation] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const [resultCoins, setResultCoins] = useState<number | null>(null);
  const [countdown, setCountdown] = useState<string>(() => getTimeUntilTomorrow());

  const timeoutRef = useRef<number | null>(null);
  const tickRafRef = useRef<number | null>(null);
  const lastSegmentRef = useRef<number>(-1);

  useEffect(() => {
    if (!spunToday) return;
    const timer = window.setInterval(() => {
      setCountdown(getTimeUntilTomorrow());
    }, 1000);
    return () => window.clearInterval(timer);
  }, [spunToday]);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
      if (tickRafRef.current) window.cancelAnimationFrame(tickRafRef.current);
    };
  }, []);

  const handleSpin = () => {
    if (isSpinning || spunToday) return;

    const winningIndex = Math.floor(Math.random() * SEGMENT_COUNT);
    const winningValue = WHEEL_SEGMENTS[winningIndex].value;

    // Wedge center angle starting from 0 at top clockwise
    const wedgeCenter = winningIndex * SEGMENT_ANGLE + SEGMENT_ANGLE / 2;
    // Slight natural offset inside the wedge (never right on a divider)
    const jitter = (Math.random() - 0.5) * (SEGMENT_ANGLE * 0.45);
    const targetMod = (360 - (wedgeCenter + jitter) + 360) % 360;

    const currentMod = ((rotation % 360) + 360) % 360;
    const extraTurns = 6 * 360;
    const delta = extraTurns + ((targetMod - currentMod + 360) % 360);
    const nextRotation = rotation + delta;

    setIsSpinning(true);
    setRotation(nextRotation);
    lastSegmentRef.current = -1;

    // Mirror CSS cubic-bezier(0.12, 0.85, 0.14, 1) loosely for crisp audio ticks
    const startTime = performance.now();
    const startRot = rotation;
    const runTick = (now: number) => {
      const t = Math.min(1, (now - startTime) / SPIN_DURATION_MS);
      const eased = 1 - Math.pow(1 - t, 3.3);
      const currentDeg = startRot + delta * eased;
      const segIdx = Math.floor(currentDeg / SEGMENT_ANGLE);
      if (segIdx !== lastSegmentRef.current) {
        lastSegmentRef.current = segIdx;
        playWheelTick(soundEnabled);
      }
      if (t < 1) {
        tickRafRef.current = window.requestAnimationFrame(runTick);
      }
    };
    tickRafRef.current = window.requestAnimationFrame(runTick);

    timeoutRef.current = window.setTimeout(() => {
      setIsSpinning(false);
      setResultCoins(winningValue);
      onSpinComplete(winningValue);
    }, SPIN_DURATION_MS + 120);
  };

  return (
    <div className="animate-view-enter space-y-6">
      <div className="space-y-1 text-center">
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-white">
          Daily Spin Wheel
        </h1>
        <p className="text-sm text-slate-300">
          One free spin every calendar day. Win up to{' '}
          <strong className="font-bold text-amber-300 tabular-nums">200 coins</strong>!
        </p>
      </div>

      {/* Wheel Stage */}
      <section className="flex flex-col items-center gap-6 rounded-3xl bg-gradient-to-b from-[#1f2448] to-[#161932] px-4 py-8 shadow-2xl shadow-black/30 ring-1 ring-white/10">
        <div className="relative flex items-center justify-center">
          {/* Top Pointer Ticker */}
          <div
            aria-hidden="true"
            className={`absolute -top-3 left-1/2 z-20 -translate-x-1/2 ${
              isSpinning ? 'animate-ticker' : ''
            }`}
          >
            <svg width="36" height="42" viewBox="0 0 36 42" className="drop-shadow-lg">
              <path
                d="M18 40 L4 10 A14 14 0 0 1 32 10 Z"
                fill="#fbbf24"
                stroke="#ffffff"
                strokeWidth="3"
                strokeLinejoin="round"
              />
              <circle cx="18" cy="14" r="4.5" fill="#1e1b4b" />
            </svg>
          </div>

          {/* Outer Soft Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-4 rounded-full bg-amber-400/15 blur-2xl"
          />

          {/* SVG Wheel */}
          <div
            className="gpu-layer relative h-[296px] w-[296px] sm:h-[328px] sm:w-[328px]"
            style={{
              transform: `rotate(${rotation}deg)`,
              transition: isSpinning
                ? `transform ${SPIN_DURATION_MS}ms cubic-bezier(0.12, 0.85, 0.14, 1)`
                : 'none',
            }}
          >
            <svg
              viewBox={`0 0 ${WHEEL_SIZE} ${WHEEL_SIZE}`}
              className="h-full w-full drop-shadow-2xl"
              role="img"
              aria-label="Spin wheel with 8 coin prizes: 10, 20, 50, 100, 25, 200, 5, and 75"
            >
              {/* Outer Golden Ring */}
              <circle cx={CENTER} cy={CENTER} r={RADIUS + 12} fill="#1e2246" />
              <circle
                cx={CENTER}
                cy={CENTER}
                r={RADIUS + 11}
                fill="none"
                stroke="#fbbf24"
                strokeWidth="6"
              />

              {/* Segments */}
              {WHEEL_SEGMENTS.map((seg, i) => {
                const startAngle = i * SEGMENT_ANGLE;
                const endAngle = startAngle + SEGMENT_ANGLE;
                const midAngle = startAngle + SEGMENT_ANGLE / 2;
                const labelPos = polarToCartesian(CENTER, CENTER, RADIUS * 0.66, midAngle);
                const coinPos = polarToCartesian(CENTER, CENTER, RADIUS * 0.44, midAngle);

                return (
                  <g key={seg.value}>
                    <path
                      d={describeWedge(CENTER, CENTER, RADIUS, startAngle, endAngle)}
                      fill={seg.color}
                      stroke="rgba(255,255,255,0.45)"
                      strokeWidth="2"
                    />
                    <g
                      transform={`translate(${labelPos.x}, ${labelPos.y}) rotate(${midAngle})`}
                    >
                      <text
                        x="0"
                        y="5"
                        textAnchor="middle"
                        fill={seg.textColor}
                        fontSize={seg.value >= 100 ? '20' : '21'}
                        fontWeight="800"
                        fontFamily="Outfit, sans-serif"
                      >
                        {seg.value}
                      </text>
                    </g>
                    <g transform={`translate(${coinPos.x}, ${coinPos.y})`}>
                      <text x="0" y="5" textAnchor="middle" fontSize="14">
                        {seg.highlight ? '✨' : '🪙'}
                      </text>
                    </g>
                  </g>
                );
              })}

              {/* Outer Rim Pegs */}
              {Array.from({ length: 16 }).map((_, idx) => {
                const pos = polarToCartesian(CENTER, CENTER, RADIUS + 11, idx * 22.5);
                return (
                  <circle
                    key={idx}
                    cx={pos.x}
                    cy={pos.y}
                    r={idx % 2 === 0 ? 4 : 2.5}
                    fill={idx % 2 === 0 ? '#ffffff' : '#fde68a'}
                  />
                );
              })}

              {/* Center Hub */}
              <circle cx={CENTER} cy={CENTER} r="28" fill="#0f1123" stroke="#fbbf24" strokeWidth="5" />
              <circle cx={CENTER} cy={CENTER} r="10" fill="#fbbf24" />
            </svg>
          </div>
        </div>

        {/* Spin Button */}
        <div className="flex w-full max-w-sm flex-col items-center gap-3">
          {spunToday && !isSpinning ? (
            <button
              type="button"
              disabled
              className="inline-flex min-h-[54px] w-full items-center justify-center gap-2 rounded-2xl bg-white/10 px-6 py-3 text-base font-bold text-slate-300 cursor-not-allowed"
            >
              <Clock className="h-5 w-5" />
              <span className="tabular-nums">Come back tomorrow · {countdown}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={handleSpin}
              disabled={isSpinning}
              className={`inline-flex min-h-[56px] w-full items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-fuchsia-500 via-pink-500 to-amber-400 px-6 py-3 text-lg font-extrabold text-white shadow-xl shadow-pink-500/25 transition-transform duration-150 ${
                isSpinning
                  ? 'opacity-85 cursor-wait'
                  : 'hover:brightness-110 active:scale-[0.97] cursor-pointer'
              }`}
            >
              <RotateCw className={`h-5 w-5 ${isSpinning ? 'animate-spin' : ''}`} />
              <span>{isSpinning ? 'Spinning...' : 'Spin for Free'}</span>
            </button>
          )}

          <div className="text-xs font-medium text-slate-400 tabular-nums">
            Possible prizes: 5, 10, 20, 25, 50, 75, 100, or 200 coins · {totalSpins}{' '}
            {totalSpins === 1 ? 'spin' : 'spins'} played
          </div>
        </div>
      </section>

      <div className="flex items-center gap-3 rounded-2xl bg-amber-500/10 px-4 py-3.5 text-sm font-medium text-amber-200 ring-1 ring-amber-400/25">
        <ShieldCheck className="h-5 w-5 shrink-0 text-amber-300" />
        <span>{REWARD_NOTICE_TEXT}.</span>
      </div>

      {/* Celebratory Result Modal */}
      {resultCoins !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="spin-result-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={() => setResultCoins(null)}
        >
          <div
            className="animate-modal-pop relative w-full max-w-sm rounded-3xl bg-gradient-to-b from-[#252a54] to-[#151830] p-6 text-center shadow-2xl ring-1 ring-amber-400/40"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setResultCoins(null)}
              aria-label="Close prize modal"
              className="absolute top-3.5 right-3.5 flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-slate-300 transition-colors hover:bg-white/20 hover:text-white cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-400/20 text-4xl">
              <span aria-hidden="true">🎉</span>
            </div>

            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-300">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Daily Spin Reward</span>
            </div>

            <h2
              id="spin-result-title"
              className="mt-1 font-display text-4xl font-extrabold text-white tabular-nums"
            >
              +{resultCoins} Coins
            </h2>

            <p className="mt-2 text-sm text-slate-300">
              Added straight to your balance. Come back tomorrow for another free spin!
            </p>

            <button
              type="button"
              onClick={() => setResultCoins(null)}
              className="mt-6 inline-flex min-h-[48px] w-full items-center justify-center rounded-2xl bg-gradient-to-r from-amber-400 to-orange-500 px-5 py-2.5 text-base font-extrabold text-slate-950 shadow-lg shadow-amber-500/25 transition-transform duration-150 active:scale-[0.97] cursor-pointer"
            >
              Awesome!
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
