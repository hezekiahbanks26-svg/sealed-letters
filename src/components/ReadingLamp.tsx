import { useEffect, useRef } from 'react';

interface ReadingLampProps {
  enabled: boolean;
}

const FRAME_MS = 1000 / 30; // 30 fps pacing

/**
 * Zero-re-render warm bedside lamp / cursor light paced at 30fps.
 * Updates CSS variables `--lamp-x` and `--lamp-y` directly on `:root`.
 */
export function ReadingLamp({ enabled }: ReadingLampProps) {
  const dotRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!enabled) return;

    const root = document.documentElement;
    let rafId = 0;
    let lastTick = 0;
    let targetX = window.innerWidth * 0.5;
    let targetY = window.innerHeight * 0.42;
    let currentX = targetX;
    let currentY = targetY;

    const setVisible = (visible: boolean) => {
      if (dotRef.current) {
        dotRef.current.classList.toggle('is-visible', visible);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      setVisible(e.pointerType === 'mouse');
    };

    const onPointerLeave = () => {
      setVisible(false);
    };

    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        targetX = e.touches[0].clientX;
        targetY = e.touches[0].clientY;
      }
    };

    const tick = (now: number) => {
      if (now - lastTick >= FRAME_MS) {
        lastTick = now;
        currentX += (targetX - currentX) * 0.28;
        currentY += (targetY - currentY) * 0.28;
        root.style.setProperty('--lamp-x', `${currentX.toFixed(1)}px`);
        root.style.setProperty('--lamp-y', `${currentY.toFixed(1)}px`);
      }
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('touchmove', onTouchMove);
    };
  }, [enabled]);

  return (
    <>
      <div className="lamp-veil" aria-hidden="true" />
      <div className="lamp-warmth" aria-hidden="true" />
      <div ref={dotRef} className="lamp-cursor-dot" aria-hidden="true" />
    </>
  );
}
