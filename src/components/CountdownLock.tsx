import { useState } from 'react';
import { motion } from 'framer-motion';
import { CalendarPlus, Lock, Check } from 'lucide-react';
import { LetterData } from '../letters/types';
import { CountdownParts, downloadUnlockReminder, formatUnlockDate, pad2 } from '../utils/time';

interface CountdownLockProps {
  letter: LetterData;
  countdown: CountdownParts;
}

export function CountdownLock({ letter, countdown }: CountdownLockProps) {
  const [reminded, setReminded] = useState(false);

  const handleReminder = () => {
    downloadUnlockReminder(
      letter.unlockAtIso,
      `Your end-of-year letter for ${letter.recipientShort}`,
    );
    setReminded(true);
    setTimeout(() => setReminded(false), 3500);
  };

  const items = [
    { value: pad2(countdown.days), label: 'Days' },
    { value: pad2(countdown.hours), label: 'Hours' },
    { value: pad2(countdown.minutes), label: 'Minutes' },
    { value: pad2(countdown.seconds), label: 'Seconds' },
  ];

  return (
    <motion.section
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      style={{ textAlign: 'center' }}
    >
      <div className="postmark" style={{ marginBottom: 22 }}>
        <Lock size={11} />
        <span>
          DEC {letter.yearClosing} · {letter.locationStamp} · FOR {letter.recipientShort}
        </span>
      </div>

      <h1 className="chapter-heading" style={{ marginBottom: 14 }}>
        Something quiet is waiting for <em>{letter.recipientFull}</em>
      </h1>

      <p
        className="letter-prose"
        style={{
          maxWidth: 460,
          margin: '0 auto 30px',
          color: 'var(--ink-secondary)',
          fontSize: '0.99rem',
        }}
      >
        {letter.lockScreen.teaser}
      </p>

      {/* Sealed Envelope */}
      <motion.div
        className="envelope-scene"
        style={{ marginBottom: 34 }}
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div
          className="envelope-body"
          aria-label={`Sealed envelope addressed to ${letter.recipientFull}`}
        >
          <div className="envelope-front" />
          <div className="envelope-bottom-flap" />
          <div className="envelope-top-flap">
            <div className="envelope-top-flap-face" />
          </div>
          <div className="wax-seal-btn is-static" aria-hidden="true">
            {letter.recipientShort}
          </div>
        </div>
        <p className="margin-hand" style={{ marginTop: 18, marginBottom: 0, opacity: 0.92 }}>
          {letter.lockScreen.handNote}
        </p>
      </motion.div>

      {/* Live Countdown */}
      <div
        className="countdown-grid"
        role="timer"
        aria-live="polite"
        aria-label="Time until letter unlocks"
      >
        {items.map((item) => (
          <div key={item.label} className="countdown-cell">
            <div className="countdown-value">{item.value}</div>
            <div className="countdown-label">{item.label}</div>
          </div>
        ))}
      </div>

      <p
        className="font-ui"
        style={{
          marginTop: 16,
          fontSize: 12,
          color: 'var(--ink-muted)',
          letterSpacing: '0.02em',
        }}
      >
        Opens on {formatUnlockDate(letter.unlockAtIso)}
      </p>

      <div style={{ marginTop: 22 }}>
        <button type="button" className="btn-ghost" onClick={handleReminder}>
          {reminded ? <Check size={14} /> : <CalendarPlus size={14} />}
          <span>{reminded ? 'Calendar reminder saved' : 'Remind me when it opens'}</span>
        </button>
      </div>
    </motion.section>
  );
}
