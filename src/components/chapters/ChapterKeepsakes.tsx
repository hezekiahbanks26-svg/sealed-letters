import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { LetterData } from '../../letters/types';
import { playSoftFlip } from '../../utils/sound';

interface ChapterKeepsakesProps {
  letter: LetterData;
  soundOn: boolean;
  onPrev: () => void;
  onNext: () => void;
}

export function ChapterKeepsakes({ letter, soundOn, onPrev, onNext }: ChapterKeepsakesProps) {
  const cards = letter.keepsakes.cards;
  const [openedIds, setOpenedIds] = useState<string[]>(cards.length > 0 ? [cards[0].id] : []);

  const toggleCard = (id: string) => {
    playSoftFlip(soundOn);
    setOpenedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const openAll = () => {
    playSoftFlip(soundOn);
    setOpenedIds(cards.map((c) => c.id));
  };

  const allOpened = openedIds.length === cards.length;

  return (
    <motion.article
      className="stationery-sheet"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 10,
        }}
      >
        <span className="eyebrow">{letter.keepsakes.eyebrow}</span>
        <span
          className="font-ui"
          style={{ fontSize: 11.5, color: 'var(--ink-muted)', fontVariantNumeric: 'tabular-nums' }}
        >
          {openedIds.length} of {cards.length} opened
        </span>
      </div>

      <h2 className="chapter-heading" style={{ marginTop: 10, marginBottom: 12 }}>
        {letter.keepsakes.headingLead} <em>{letter.keepsakes.headingAccent}</em>
      </h2>

      <p
        className="letter-prose"
        style={{ color: 'var(--ink-secondary)', marginBottom: 22, fontSize: '0.96rem' }}
      >
        {letter.keepsakes.intro}
        {!allOpened && (
          <>
            {' '}
            <button
              type="button"
              onClick={openAll}
              style={{
                border: 'none',
                background: 'none',
                padding: 0,
                color: 'var(--seal-rose)',
                textDecoration: 'underline',
                textUnderlineOffset: 3,
                fontSize: '0.92rem',
              }}
            >
              Open all
            </button>
          </>
        )}
      </p>

      <div className="keepsake-grid">
        {cards.map((card) => {
          const isOpen = openedIds.includes(card.id);
          return (
            <button
              key={card.id}
              type="button"
              className={`keepsake-card${isOpen ? ' is-opened' : ''}`}
              onClick={() => toggleCard(card.id)}
              aria-expanded={isOpen}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  width: '100%',
                  gap: 8,
                }}
              >
                <span className="keepsake-stamp-tag">{card.stamp}</span>
                {isOpen && (
                  <span
                    className="font-hand"
                    style={{ fontSize: 16, color: 'var(--gold)', lineHeight: 1 }}
                  >
                    {card.marginNote}
                  </span>
                )}
              </div>

              <div>
                <div
                  className="font-display"
                  style={{
                    fontSize: '1.3rem',
                    fontWeight: 600,
                    lineHeight: 1.18,
                    color: 'var(--ink-primary)',
                    marginBottom: 6,
                  }}
                >
                  {card.title}
                </div>

                <AnimatePresence mode="wait" initial={false}>
                  {isOpen ? (
                    <motion.p
                      key="detail"
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      style={{
                        margin: 0,
                        fontSize: '0.88rem',
                        lineHeight: 1.58,
                        color: 'var(--ink-secondary)',
                      }}
                    >
                      {card.detail}
                    </motion.p>
                  ) : (
                    <motion.p
                      key="excerpt"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      style={{
                        margin: 0,
                        fontSize: '0.86rem',
                        lineHeight: 1.5,
                        color: 'var(--ink-muted)',
                        fontStyle: 'italic',
                      }}
                    >
                      {card.excerpt}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>

              <div
                className="font-ui"
                style={{
                  fontSize: 10.5,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  color: isOpen ? 'var(--gold)' : 'var(--ink-muted)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 4,
                  fontWeight: 600,
                }}
              >
                {isOpen ? (
                  <>
                    <Check size={11} />
                    <span>Read</span>
                  </>
                ) : (
                  <span>Tap to unfold</span>
                )}
              </div>
            </button>
          );
        })}
      </div>

      <div className="chapter-nav">
        <button type="button" className="btn-ghost" onClick={onPrev}>
          <ArrowLeft size={14} />
          <span>Back</span>
        </button>
        <button type="button" className="btn-primary" onClick={onNext}>
          <span>One more thing</span>
          <ArrowRight size={15} />
        </button>
      </div>
    </motion.article>
  );
}
