import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Trophy } from 'lucide-react';
import { LetterData } from '../../letters/types';
import { playSoftFlip } from '../../utils/sound';

interface ChapterOpeningProps {
  letter: LetterData;
  soundOn: boolean;
  onNext: () => void;
}

export function ChapterOpening({ letter, soundOn, onNext }: ChapterOpeningProps) {
  const [step, setStep] = useState(0);
  const verdicts = letter.opening.verdicts;
  const current = verdicts?.[step];

  const handleVote = () => {
    if (!verdicts) return;
    playSoftFlip(soundOn);
    setStep((prev) => Math.min(prev + 1, verdicts.length - 1));
  };

  return (
    <motion.article
      className="stationery-sheet"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      <span className="eyebrow">{letter.opening.eyebrow}</span>

      <h2 className="chapter-heading" style={{ marginTop: 10, marginBottom: 22 }}>
        {letter.opening.headingLead} <em>{letter.opening.headingAccent}</em>
      </h2>

      {letter.opening.paragraphs.map((p, i) => (
        <p key={i} className="letter-prose">
          {p}
        </p>
      ))}

      {/* Optional Playful Meter */}
      {verdicts && current && (
        <div
          style={{
            marginTop: 26,
            padding: '20px 20px 18px',
            borderRadius: 16,
            background: 'var(--bg-card-soft)',
            border: '1px solid var(--border-warm)',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 10,
              marginBottom: 14,
            }}
          >
            <span
              className="eyebrow"
              style={{ fontSize: 10, display: 'inline-flex', alignItems: 'center', gap: 6 }}
            >
              <Trophy size={12} color="var(--gold)" />
              {letter.opening.meterQuestion}
            </span>
            {step === verdicts.length - 1 && letter.opening.meterTieBadge && (
              <span className="font-hand" style={{ fontSize: 18, color: 'var(--seal-rose)' }}>
                {letter.opening.meterTieBadge}
              </span>
            )}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div>
              <div
                className="font-ui"
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: 12,
                  color: 'var(--ink-secondary)',
                  marginBottom: 5,
                }}
              >
                <span>{current.leftLabel}</span>
                <span>{current.leftValue}%</span>
              </div>
              <div
                style={{
                  height: 9,
                  borderRadius: 999,
                  background: 'rgba(226, 206, 178, 0.14)',
                  overflow: 'hidden',
                }}
              >
                <motion.div
                  style={{
                    height: '100%',
                    borderRadius: 999,
                    background: 'linear-gradient(90deg, #d7b483 0%, #c29350 100%)',
                  }}
                  initial={false}
                  animate={{ width: `${current.leftValue}%` }}
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
            </div>

            <div>
              <div
                className="font-ui"
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: 12,
                  fontWeight: 600,
                  color: 'var(--seal-rose)',
                  marginBottom: 5,
                }}
              >
                <span>{current.rightLabel}</span>
                <span>{current.rightValue}%</span>
              </div>
              <div
                style={{
                  height: 9,
                  borderRadius: 999,
                  background: 'rgba(226, 206, 178, 0.14)',
                  overflow: 'hidden',
                }}
              >
                <motion.div
                  style={{
                    height: '100%',
                    borderRadius: 999,
                    background: 'linear-gradient(90deg, #dc897e 0%, #b45349 100%)',
                  }}
                  initial={false}
                  animate={{ width: `${current.rightValue}%` }}
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.p
              key={step}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              className="margin-hand"
              style={{ marginTop: 14, marginBottom: step < verdicts.length - 1 ? 12 : 0 }}
            >
              {current.note}
            </motion.p>
          </AnimatePresence>

          {step < verdicts.length - 1 && (
            <button type="button" className="btn-ghost" onClick={handleVote}>
              <span>{verdicts[step + 1].label}</span>
            </button>
          )}
        </div>
      )}

      <div className="chapter-nav" style={{ justifyContent: 'flex-end' }}>
        <button type="button" className="btn-primary" onClick={onNext}>
          <span>Keep reading</span>
          <ArrowRight size={15} />
        </button>
      </div>
    </motion.article>
  );
}
