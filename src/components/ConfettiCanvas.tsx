import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  rotation: number;
  vr: number;
  opacity: number;
  shape: 'rect' | 'circle';
  gravity: number;
  drag: number;
}

const COLORS = [
  '#fbbf24', // amber-400
  '#f43f5e', // rose-500
  '#34d399', // emerald-400
  '#38bdf8', // sky-400
  '#a78bfa', // violet-400
  '#fb923c', // orange-400
  '#f472b6', // pink-400
  '#ffffff',
];

interface ConfettiCanvasProps {
  trigger: number;
}

export function ConfettiCanvas({ trigger }: ConfettiCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    if (trigger <= 0) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = window.innerWidth;
    const height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Spawn burst from upper-center so it cascades visibly over phone & desktop
    const originX = width / 2;
    const originY = Math.min(height * 0.34, 280);
    const count = 88;

    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 4 + Math.random() * 10;
      particlesRef.current.push({
        x: originX + (Math.random() - 0.5) * 36,
        y: originY + (Math.random() - 0.5) * 20,
        vx: Math.cos(angle) * speed * 1.15,
        vy: Math.sin(angle) * speed - 4.5 - Math.random() * 4,
        size: 6 + Math.random() * 6,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        rotation: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.28,
        opacity: 1,
        shape: Math.random() > 0.35 ? 'rect' : 'circle',
        gravity: 0.24 + Math.random() * 0.08,
        drag: 0.985,
      });
    }

    const animate = () => {
      const currentCanvas = canvasRef.current;
      if (!currentCanvas) return;
      const currentCtx = currentCanvas.getContext('2d');
      if (!currentCtx) return;

      const w = window.innerWidth;
      const h = window.innerHeight;
      currentCtx.clearRect(0, 0, w, h);

      const alive: Particle[] = [];
      for (const p of particlesRef.current) {
        p.vx *= p.drag;
        p.vy = p.vy * p.drag + p.gravity;
        p.x += p.vx;
        p.y += p.vy;
        p.rotation += p.vr;
        if (p.y > h * 0.72) {
          p.opacity -= 0.025;
        } else {
          p.opacity -= 0.005;
        }

        if (p.opacity > 0.02 && p.y < h + 40) {
          alive.push(p);
          currentCtx.save();
          currentCtx.globalAlpha = Math.max(0, p.opacity);
          currentCtx.translate(p.x, p.y);
          currentCtx.rotate(p.rotation);
          currentCtx.fillStyle = p.color;
          if (p.shape === 'rect') {
            currentCtx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.65);
          } else {
            currentCtx.beginPath();
            currentCtx.arc(0, 0, p.size / 2.2, 0, Math.PI * 2);
            currentCtx.fill();
          }
          currentCtx.restore();
        }
      }

      particlesRef.current = alive;
      if (alive.length > 0) {
        rafRef.current = window.requestAnimationFrame(animate);
      } else {
        currentCtx.clearRect(0, 0, w, h);
        rafRef.current = null;
      }
    };

    if (!rafRef.current) {
      rafRef.current = window.requestAnimationFrame(animate);
    }

    return () => {
      if (rafRef.current && particlesRef.current.length === 0) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [trigger]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[70]"
    />
  );
}
