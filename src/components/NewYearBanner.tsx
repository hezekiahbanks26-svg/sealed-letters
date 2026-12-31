import { useEffect, useMemo, useRef, useState } from 'react';
import { Sparkles } from 'lucide-react';
import { getCountdown, pad2 } from '../utils/time';

interface NewYearBannerProps {
  yearNext: string;
}

const TARGET_2027_ISO = '2027-01-01T00:00:00+01:00';
const FRAME_MS = 1000 / 30; // 30fps pacing to match the rest of the app

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: string;
  size: number;
}

const PALETTE = ['#f8dca6', '#e8be75', '#e48b7e', '#fff4dc', '#d4a35c'];

/**
 * Festive nighttime fireworks banner + big live countdown to 2027.
 * Transitions seamlessly to a "Happy New Year · 2027" celebration at midnight.
 */
export function NewYearBanner({ yearNext }: NewYearBannerProps) {
  const [nowMs, setNowMs] = useState(() => Date.now());
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const countdown = useMemo(
    () => getCountdown(TARGET_2027_ISO, nowMs),
    [nowMs],
  );

  // Tick every second until 2027 arrives
  useEffect(() => {
    if (countdown.isUnlocked) return;
    const id = window.setInterval(() => setNowMs(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, [countdown.isUnlocked]);

  // Lightweight 30fps fireworks canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;
    let lastTick = 0;
    let burstTimer = 0;
    let width = 0;
    let height = 0;
    const sparks: Spark[] = [];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const spawnBurst = (cx?: number, cy?: number) => {
      const x = cx ?? width * (0.14 + Math.random() * 0.72);
      const y = cy ?? height * (0.22 + Math.random() * 0.44);
      const color = PALETTE[Math.floor(Math.random() * PALETTE.length)];
      const count = countdown.isUnlocked ? 26 : 18;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.2;
        const speed = 1.0 + Math.random() * 2.2;
        sparks.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 0,
          maxLife: 28 + Math.floor(Math.random() * 18),
          color: Math.random() > 0.25 ? color : '#fff7e4',
          size: 1.4 + Math.random() * 1.6,
        });
      }
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });
    // Kick off two immediate bursts so the banner feels alive right on load
    spawnBurst(width * 0.24, height * 0.45);
    spawnBurst(width * 0.76, height * 0.38);

    const tick = (now: number) => {
      if (now - lastTick >= FRAME_MS) {
        lastTick = now;
        burstTimer += 1;
        const interval = countdown.isUnlocked ? 24 : 40;
        if (burstTimer >= interval) {
          burstTimer = 0;
          spawnBurst();
        }

        ctx.clearRect(0, 0, width, height);

        for (let i = sparks.length - 1; i >= 0; i--) {
          const s = sparks[i];
          s.life += 1;
          s.x += s.vx;
          s.y += s.vy;
          s.vx *= 0.96;
          s.vy = s.vy * 0.96 + 0.035;

          const progress = s.life / s.maxLife;
          if (progress >= 1) {
            sparks.splice(i, 1);
            continue;
          }

          ctx.globalAlpha = Math.max(0, 1 - progress);
          ctx.fillStyle = s.color;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.size * (1 - progress * 0.35), 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [countdown.isUnlocked]);

  const showDays = countdown.days > 0;
  const units = [
    ...(showDays ? [{ value: pad2(countdown.days), label: 'Days' }] : []),
    { value: pad2(countdown.hours), label: 'Hours' },
    { value: pad2(countdown.minutes), label: 'Min' },
    { value: pad2(countdown.seconds), label: 'Sec' },
  ];

  return (
    <div className="ny-banner no-print" aria-live="polite">
      <canvas ref={canvasRef} className="ny-fireworks-canvas" aria-hidden="true" />

      <div className="ny-banner-content">
        <div className="ny-eyebrow">
          <Sparkles size={12} />
          <span>
            {countdown.isUnlocked
              ? `WELCOME TO ${yearNext} · HAPPY NEW YEAR`
              : `COUNTING DOWN TO ${yearNext}`}
          </span>
          <Sparkles size={12} />
        </div>

        {countdown.isUnlocked ? (
          <div className="ny-celebrate-title">
            Happy New Year, <em>{yearNext}!</em>
          </div>
        ) : (
          <div className="ny-big-countdown" role="timer" aria-label={`Countdown to ${yearNext}`}>
            {units.map((u, idx) => (
              <div key={u.label} className="ny-unit-wrap">
                <div className="ny-unit">
                  <span className="ny-digit">{u.value}</span>
                  <span className="ny-label">{u.label}</span>
                </div>
                {idx < units.length - 1 && (
                  <span className="ny-sep" aria-hidden="true">
                    :
                  </span>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
