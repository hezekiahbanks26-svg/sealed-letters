/**
 * Tiny synthesized Web Audio API sound effects — warm music-box chimes
 * and gentle paper/seal feedback with zero external audio assets.
 */

let audioCtx: AudioContext | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return null;
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(
  frequency: number,
  duration: number,
  delay = 0,
  volume = 0.045,
  type: OscillatorType = 'sine',
) {
  const ctx = getCtx();
  if (!ctx) return;

  const start = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(frequency, start);

  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(volume, start + 0.03);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(start);
  osc.stop(start + duration + 0.05);
}

export function playSealBreak(enabled: boolean) {
  if (!enabled) return;
  // Soft parchment tap + rising warm triad
  playTone(196, 0.14, 0, 0.03, 'triangle');
  playTone(392, 0.9, 0.08, 0.035, 'sine'); // G4
  playTone(493.88, 1.0, 0.18, 0.032, 'sine'); // B4
  playTone(587.33, 1.3, 0.3, 0.038, 'sine'); // D5
}

export function playSoftFlip(enabled: boolean) {
  if (!enabled) return;
  playTone(523.25, 0.35, 0, 0.024, 'sine'); // C5
  playTone(659.25, 0.45, 0.05, 0.02, 'sine'); // E5
}

export function playPageTurn(enabled: boolean) {
  if (!enabled) return;
  playTone(330, 0.3, 0, 0.018, 'triangle');
  playTone(440, 0.4, 0.06, 0.016, 'sine');
}

export function playVoucherTear(enabled: boolean) {
  if (!enabled) return;
  // Delicate ascending sparkle
  [523.25, 587.33, 659.25, 783.99, 987.77].forEach((freq, i) => {
    playTone(freq, 0.55, i * 0.045, 0.022, 'sine');
  });
}

export function playLanternChime(enabled: boolean) {
  if (!enabled) return;
  playTone(440, 1.4, 0, 0.03, 'sine'); // A4
  playTone(554.37, 1.5, 0.1, 0.026, 'sine'); // C#5
  playTone(659.25, 1.8, 0.2, 0.03, 'sine'); // E5
}

export function playFinalBloom(enabled: boolean) {
  if (!enabled) return;
  // Warm major 9th chord arpeggio
  const notes = [261.63, 329.63, 392.0, 493.88, 587.33, 783.99];
  notes.forEach((n, i) => {
    playTone(n, 2.4, i * 0.09, 0.028, 'sine');
  });
}
