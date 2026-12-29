import { useMemo } from 'react';

interface AmbientBackdropProps {
  isNight: boolean;
}

const SHOOTING_STARS = [
  { id: 'ss-1', top: '9%', left: '68%', period: '9.5s', delay: '1.2s', width: '130px' },
  { id: 'ss-2', top: '22%', left: '84%', period: '13s', delay: '5.5s', width: '155px' },
  { id: 'ss-3', top: '14%', left: '44%', period: '16s', delay: '8.8s', width: '115px' },
  { id: 'ss-4', top: '34%', left: '78%', period: '19s', delay: '12.4s', width: '140px' },
];

export function AmbientBackdrop({ isNight }: AmbientBackdropProps) {
  // Deterministic starfield so stars don't flicker/jump on re-render
  const stars = useMemo(() => {
    return Array.from({ length: 64 }, (_, i) => {
      const r1 = ((i * 9301 + 49297) % 233280) / 233280;
      const r2 = ((i * 5381 + 17321) % 233280) / 233280;
      const r3 = ((i * 3917 + 7919) % 233280) / 233280;
      const size = i % 9 === 0 ? 2.6 + r1 * 1.2 : 1.1 + r1 * 1.5;

      return {
        id: `star-${i}`,
        left: `${(r1 * 98 + 1).toFixed(2)}%`,
        top: `${(r2 * 82 + 2).toFixed(2)}%`,
        size: `${size.toFixed(1)}px`,
        duration: `${(3.2 + r3 * 4.8).toFixed(1)}s`,
        delay: `${(-r2 * 6).toFixed(1)}s`,
        alpha: (0.24 + r3 * 0.56).toFixed(2),
        warm: i % 5 === 0,
      };
    });
  }, []);

  // Extra drifting warm golden motes during the midnight finale
  const motes = useMemo(() => {
    return Array.from({ length: 18 }, (_, i) => {
      const r1 = ((i * 7411 + 29111) % 233280) / 233280;
      const r2 = ((i * 4219 + 11933) % 233280) / 233280;
      const r3 = ((i * 2971 + 9187) % 233280) / 233280;

      return {
        id: `mote-${i}`,
        left: `${(r1 * 94 + 3).toFixed(2)}%`,
        top: `${(r2 * 90 + 5).toFixed(2)}%`,
        size: `${(2.5 + r1 * 4).toFixed(1)}px`,
        duration: `${(10 + r3 * 12).toFixed(1)}s`,
        delay: `${(-r2 * 9).toFixed(1)}s`,
        dx: `${((r3 - 0.5) * 28).toFixed(0)}px`,
        dy: `${(-16 - r1 * 32).toFixed(0)}px`,
        alpha: (isNight ? 0.34 + r2 * 0.44 : 0.1 + r2 * 0.14).toFixed(2),
      };
    });
  }, [isNight]);

  return (
    <div className="ambient-layer" aria-hidden="true">
      {/* Crescent Moon */}
      <div className="moon-wrap">
        <div className="moon-halo" />
        <svg viewBox="0 0 100 100" width="100%" height="100%" fill="none">
          <defs>
            <linearGradient id="moonGrad" x1="15" y1="10" x2="85" y2="90" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFF7E6" />
              <stop offset="55%" stopColor="#F1DCAC" />
              <stop offset="100%" stopColor="#D6B57A" />
            </linearGradient>
          </defs>
          <path
            d="M62 12C41 14 25 32 25 53C25 74 42 91 63 91C73 91 82 87 89 81C72 82 56 68 55 50C54 34 62 20 75 13C71 12 66 12 62 12Z"
            fill="url(#moonGrad)"
          />
        </svg>
      </div>

      {/* Twinkling Starfield */}
      {stars.map((s) => (
        <span
          key={s.id}
          className={`sky-star${s.warm ? ' is-warm' : ''}`}
          style={{
            left: s.left,
            top: s.top,
            width: s.size,
            height: s.size,
            ['--dur' as string]: s.duration,
            ['--delay' as string]: s.delay,
            ['--alpha' as string]: s.alpha,
          }}
        />
      ))}

      {/* Shooting Stars */}
      {SHOOTING_STARS.map((ss) => (
        <span
          key={ss.id}
          className="shooting-star"
          style={{
            top: ss.top,
            left: ss.left,
            width: ss.width,
            ['--period' as string]: ss.period,
            ['--delay' as string]: ss.delay,
          }}
        />
      ))}

      {/* Soft Floating Warm Motes */}
      {motes.map((m) => (
        <span
          key={m.id}
          className="ambient-mote"
          style={{
            left: m.left,
            top: m.top,
            width: m.size,
            height: m.size,
            ['--dur' as string]: m.duration,
            ['--delay' as string]: m.delay,
            ['--dx' as string]: m.dx,
            ['--dy' as string]: m.dy,
            ['--alpha' as string]: m.alpha,
          }}
        />
      ))}
    </div>
  );
}
