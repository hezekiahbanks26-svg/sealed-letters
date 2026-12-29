import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Sparkles } from 'lucide-react';
import { LetterData } from '../../letters/types';

interface ChapterOnlyOneProps {
  letter: LetterData;
  onPrev: () => void;
  onNext: () => void;
}

export function ChapterOnlyOne({ letter, onPrev, onNext }: ChapterOnlyOneProps) {
  return (
    <motion.article
      className="stationery-sheet"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      style={{ textAlign: 'center' }}
    >
      <span className="eyebrow">{letter.forYou.eyebrow}</span>

      <h2
        className="chapter-heading"
        style={{
          marginTop: 12,
          marginBottom: 26,
          maxWidth: 540,
          marginLeft: 'auto',
          marginRight: 'auto',
        }}
      >
        {letter.forYou.headingLead} <em>{letter.forYou.headingAccent}</em>{' '}
        {letter.forYou.headingTail}
      </h2>

      <div
        style={{
          maxWidth: 520,
          margin: '0 auto',
          padding: '26px 24px',
          borderTop: '1px solid var(--border-warm)',
          borderBottom: '1px solid var(--border-warm)',
        }}
      >
        <p className="letter-prose" style={{ marginBottom: 16 }}>
          {letter.forYou.bodyParagraph}
        </p>

        <p
          className="font-display"
          style={{
            fontSize: 'clamp(1.38rem, 3.6vw, 1.78rem)',
            fontStyle: 'italic',
            lineHeight: 1.4,
            color: 'var(--seal-rose)',
            margin: 0,
          }}
        >
          {letter.forYou.highlightQuote}
        </p>
      </div>

      <p
        className="letter-prose"
        style={{
          maxWidth: 480,
          margin: '24px auto 0',
          color: 'var(--ink-secondary)',
          fontSize: '0.97rem',
        }}
      >
        {letter.forYou.closingParagraph}
      </p>

      <div className="chapter-nav" style={{ marginTop: 32 }}>
        <button type="button" className="btn-ghost" onClick={onPrev}>
          <ArrowLeft size={14} />
          <span>Back</span>
        </button>
        <button type="button" className="btn-primary" onClick={onNext}>
          <Sparkles size={15} />
          <span>Step into {letter.yearNext}</span>
          <ArrowRight size={15} />
        </button>
      </div>
    </motion.article>
  );
}
