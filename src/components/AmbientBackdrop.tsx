import { useMemo } from 'react';

interface AmbientBackdropProps {
  isNight: boolean;
}

export function AmbientBackdrop({ isNight }: AmbientBackdropProps) {
  const motes = useMemo(() => {
    const count = isNight ? 30 : 18;
    return Array.from({ length: count }, (_, i) => {
      // Deterministic pseudo-random spread so there's no jarring jump
      const seed = (i * 9301 + 49297) % 233280;
      const r1 = seed / 233280;
      const r2 = ((i * 5381 + 17321) % 233280) / 233280;
      const r3 = ((i * 3917 + 7919) % 233280) / 233280;

      const size = isNight ? 2 + r1 * 4.5 : 3 + r1 * 6;
      return {
        id: `${isNight ? 'n' : 'd'}-${i}`,
        left: `${(r1 * 96 + 2).toFixed(2)}%`,
        top: `${(r2 * 92 + 4).toFixed(2)}%`,
        size: `${size.toFixed(1)}px`,
        duration: `${(10 + r3 * 12).toFixed(1)}s`,
        delay: `${(-r2 * 10).toFixed(1)}s`,
        dx: `${((r3 - 0.5) * 32).toFixed(0)}px`,
        dy: `${(-16 - r1 * 34).toFixed(0)}px`,
        alpha: (isNight ? 0.32 + r2 * 0.58 : 0.16 + r2 * 0.28).toFixed(2),
      };
    });
  }, [isNight]);

  return (
    <div className="ambient-layer" aria-hidden="true">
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
