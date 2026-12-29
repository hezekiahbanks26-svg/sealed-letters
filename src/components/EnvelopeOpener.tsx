import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MailOpen, Sparkles } from 'lucide-react';
import { LetterData } from '../letters/types';
import { playSealBreak } from '../utils/sound';

interface EnvelopeOpenerProps {
  letter: LetterData;
  soundOn: boolean;
  onOpened: () => void;
}

export function EnvelopeOpener({ letter, soundOn, onOpened }: EnvelopeOpenerProps) {
  const [stage, setStage] = useState<'sealed' | 'opening' | 'revealed'>('sealed');

  const handleOpen = () => {
    if (stage !== 'sealed') return;
    playSealBreak(soundOn);
    setStage('opening');
    window.setTimeout(() => setStage('revealed'), 950);
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -18 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      style={{ textAlign: 'center' }}
    >
      <div className="postmark" style={{ marginBottom: 22 }}>
        <Sparkles size={11} />
        <span>
          SEALED · {letter.yearClosing} → {letter.yearNext} · FOR {letter.recipientShort}
        </span>
      </div>

      <h1 className="chapter-heading" style={{ marginBottom: 14 }}>
        Hi, <em>{letter.recipientFull}.</em>
      </h1>

      <p
        className="letter-prose"
        style={{
          maxWidth: 440,
          margin: '0 auto 38px',
          color: 'var(--ink-secondary)',
          fontSize: '0.99rem',
        }}
      >
        {letter.envelope.subtitle}
      </p>

      {/* Interactive Wax-Sealed Envelope */}
      <div className="envelope-scene" style={{ marginBottom: 28 }}>
        <motion.div
          className="envelope-body"
          animate={
            stage === 'revealed'
              ? { y: 18, scale: 0.98 }
              : stage === 'opening'
                ? { y: 6 }
                : { y: [0, -5, 0] }
          }
          transition={
            stage === 'sealed'
              ? { duration: 4.8, repeat: Infinity, ease: 'easeInOut' }
              : { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
          }
        >
          {/* Letter rising inside */}
          <motion.div
            className="envelope-inner-paper"
            animate={
              stage === 'revealed'
                ? { y: '-48%', scale: 1.03 }
                : stage === 'opening'
                  ? { y: '-22%' }
                  : { y: '0%' }
            }
            transition={{
              duration: 0.9,
              ease: [0.22, 1, 0.36, 1],
              delay: stage === 'opening' ? 0.25 : 0,
            }}
          >
            <span className="eyebrow" style={{ fontSize: 9.5, marginBottom: 8 }}>
              A Personal Note
            </span>
            <p
              className="font-display"
              style={{
                fontSize: 'clamp(1.3rem, 3.8vw, 1.7rem)',
                fontStyle: 'italic',
                margin: 0,
                lineHeight: 1.25,
                color: 'var(--ink-primary)',
              }}
            >
              {letter.envelope.cardQuote}
            </p>
            <p className="margin-hand" style={{ marginTop: 8, marginBottom: 0, fontSize: '1.15rem' }}>
              {letter.envelope.cardSubnote}
            </p>
          </motion.div>

          <div className="envelope-front" />
          <div className="envelope-bottom-flap" />

          {/* Top Flap folding open in 3D */}
          <motion.div
            className="envelope-top-flap"
            style={{ zIndex: stage === 'sealed' ? 5 : 1 }}
            animate={stage === 'sealed' ? { rotateX: 0 } : { rotateX: -175 }}
            transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="envelope-top-flap-face" />
          </motion.div>

          {/* Wax Seal Button */}
          <AnimatePresence>
            {stage === 'sealed' && (
              <motion.button
                type="button"
                className="wax-seal-btn"
                onClick={handleOpen}
                aria-label="Tap the wax seal to open your letter"
                exit={{ scale: 1.25, opacity: 0, rotate: -12 }}
                transition={{ duration: 0.32 }}
              >
                <span className="wax-seal-pulse" aria-hidden="true" />
                {letter.recipientShort}
              </motion.button>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      <div
        style={{ minHeight: 58, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
      >
        <AnimatePresence mode="wait">
          {stage === 'sealed' ? (
            <motion.p
              key="hint"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="margin-hand"
              style={{ margin: 0 }}
            >
              tap the wax seal to break it open
            </motion.p>
          ) : stage === 'revealed' ? (
            <motion.button
              key="begin"
              type="button"
              className="btn-primary rose"
              initial={{ opacity: 0, y: 12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              onClick={onOpened}
            >
              <MailOpen size={16} />
              <span>Read the letter</span>
            </motion.button>
          ) : (
            <motion.p
              key="opening"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.7 }}
              exit={{ opacity: 0 }}
              className="eyebrow"
              style={{ margin: 0 }}
            >
              unfolding…
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </motion.section>
  );
}
