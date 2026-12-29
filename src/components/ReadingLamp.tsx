import { useEffect, useRef } from 'react';

interface ReadingLampProps {
  enabled: boolean;
}

/**
 * Zero-re-render warm bedside lamp / cursor light.
 * Updates CSS variables `--lamp-x` and `--lamp-y` directly on `:root`
 * so dragging a finger or moving the mouse stays buttery smooth.
 */
export function ReadingLamp({ enabled }: ReadingLampProps) {
  const dotRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!enabled) return;

    const root = document.documentElement;
    let rafId = 0;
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

    const tick = () => {
      // Gentle eased trailing glow so the lamp feels soft and physical
      currentX += (targetX - currentX) * 0.18;
      currentY += (targetY - currentY) * 0.18;
      root.style.setProperty('--lamp-x', `${currentX.toFixed(1)}px`);
      root.style.setProperty('--lamp-y', `${currentY.toFixed(1)}px`);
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
