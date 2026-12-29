import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, Eye } from 'lucide-react';
import { LetterData } from '../../letters/types';
import { playSoftFlip } from '../../utils/sound';

interface ChapterFacadeProps {
  letter: LetterData;
  soundOn: boolean;
  onPrev: () => void;
  onNext: () => void;
}

export function ChapterFacade({ letter, soundOn, onPrev, onNext }: ChapterFacadeProps) {
  const [revealed, setRevealed] = useState(false);

  const toggleReveal = () => {
    playSoftFlip(soundOn);
    setRevealed((r) => !r);
  };

  return (
    <motion.article
      className="stationery-sheet"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      <span className="eyebrow">{letter.facade.eyebrow}</span>

      <h2 className="chapter-heading" style={{ marginTop: 10, marginBottom: 22 }}>
        {letter.facade.headingLead} <em>{letter.facade.headingAccent}</em>
      </h2>

      {letter.facade.paragraphs.map((p, i) => (
        <p key={i} className="letter-prose">
          {p}
        </p>
      ))}

      {/* Interactive Reveal Card */}
      <button
        type="button"
        onClick={toggleReveal}
        style={{
          width: '100%',
          marginTop: 26,
          padding: '26px 24px',
          borderRadius: 18,
          border: revealed
            ? '1px solid rgba(216, 174, 110, 0.42)'
            : '1px dashed var(--border-strong)',
          background: revealed
            ? 'linear-gradient(155deg, rgba(35, 38, 58, 0.88) 0%, rgba(25, 27, 42, 0.92) 100%)'
            : 'linear-gradient(155deg, rgba(24, 27, 43, 0.72) 0%, rgba(18, 21, 35, 0.78) 100%)',
          boxShadow: revealed ? 'var(--shadow-card)' : 'none',
          textAlign: 'left',
          transition: 'all 0.45s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
            marginBottom: 12,
          }}
        >
          <span className="eyebrow" style={{ fontSize: 10 }}>
            {revealed ? letter.facade.backEyebrow : letter.facade.frontEyebrow}
          </span>
          <span
            className="font-ui"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 5,
              fontSize: 11,
              color: 'var(--seal-rose)',
              fontWeight: 500,
            }}
          >
            <Eye size={13} />
            {revealed ? 'Tap to fold back' : 'Tap to look closer'}
          </span>
        </div>

        <AnimatePresence mode="wait">
          {!revealed ? (
            <motion.div
              key="front"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.3 }}
            >
              <p
                className="font-display"
                style={{
                  fontSize: 'clamp(1.35rem, 3.6vw, 1.75rem)',
                  fontStyle: 'italic',
                  margin: 0,
                  color: 'var(--ink-secondary)',
                  lineHeight: 1.35,
                }}
              >
                {letter.facade.frontQuote}
              </p>
              <p
                className="font-ui"
                style={{
                  marginTop: 10,
                  marginBottom: 0,
                  fontSize: 12,
                  color: 'var(--ink-muted)',
                }}
              >
                {letter.facade.frontSubnote}
              </p>
            </motion.div>
          ) : (
            <motion.div
              key="back"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.35 }}
            >
              <p
                className="font-display"
                style={{
                  fontSize: 'clamp(1.35rem, 3.6vw, 1.75rem)',
                  fontWeight: 500,
                  margin: 0,
                  color: 'var(--ink-primary)',
                  lineHeight: 1.35,
                }}
              >
                {letter.facade.backQuote}
              </p>
              <p className="margin-hand" style={{ marginTop: 10, marginBottom: 0 }}>
                {letter.facade.backHandNote}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </button>

      <div className="chapter-nav">
        <button type="button" className="btn-ghost" onClick={onPrev}>
          <ArrowLeft size={14} />
          <span>Back</span>
        </button>
        <button type="button" className="btn-primary" onClick={onNext}>
          <span>Next</span>
          <ArrowRight size={15} />
        </button>
      </div>
    </motion.article>
  );
}
