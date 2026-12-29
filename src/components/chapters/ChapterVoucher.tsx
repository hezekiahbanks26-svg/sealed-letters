import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Check, Gift } from 'lucide-react';
import { LetterData } from '../../letters/types';
import { playVoucherTear } from '../../utils/sound';

interface ChapterVoucherProps {
  letter: LetterData;
  soundOn: boolean;
  onPrev: () => void;
  onNext: () => void;
}

export function ChapterVoucher({ letter, soundOn, onPrev, onNext }: ChapterVoucherProps) {
  const [claimed, setClaimed] = useState(false);

  const handleClaim = () => {
    if (claimed) return;
    playVoucherTear(soundOn);
    setClaimed(true);
  };

  return (
    <motion.article
      className="stationery-sheet"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      <span className="eyebrow">{letter.voucher.eyebrow}</span>

      <h2 className="chapter-heading" style={{ marginTop: 10, marginBottom: 20 }}>
        {letter.voucher.headingLead} <em>{letter.voucher.headingAccent}</em>
      </h2>

      {letter.voucher.paragraphs.map((p, i) => (
        <p key={i} className="letter-prose">
          {p}
        </p>
      ))}

      {/* Vintage Perforated Raincheck Voucher */}
      <motion.div
        className="voucher"
        style={{ marginTop: 26 }}
        animate={claimed ? { scale: [1, 1.015, 1] } : undefined}
        transition={{ duration: 0.45 }}
      >
        <div className="voucher-inner">
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: 10,
              marginBottom: 14,
            }}
          >
            <span
              className="eyebrow"
              style={{
                fontSize: 10,
                color: 'var(--gold)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
              }}
            >
              <Gift size={13} />
              {letter.voucher.badge}
            </span>
            <span className="font-hand" style={{ fontSize: 18, color: 'var(--seal-rose)' }}>
              {letter.voucher.forLabel}
            </span>
          </div>

          <h3
            className="font-display"
            style={{
              fontSize: 'clamp(1.45rem, 3.8vw, 1.95rem)',
              fontWeight: 600,
              margin: '0 0 12px',
              lineHeight: 1.2,
              color: 'var(--ink-primary)',
            }}
          >
            {letter.voucher.title}
          </h3>

          <ul
            style={{
              margin: 0,
              paddingLeft: 18,
              color: 'var(--ink-secondary)',
              fontSize: '0.94rem',
              lineHeight: 1.78,
            }}
          >
            {letter.voucher.items.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="voucher-perforation" aria-hidden="true">
          <span className="voucher-notch left" />
          <span className="voucher-notch right" />
        </div>

        <div className="voucher-stub">
          <div>
            <div className="eyebrow" style={{ fontSize: 9.5 }}>
              Status
            </div>
            <div
              className="font-display"
              style={{
                fontSize: '1.15rem',
                fontStyle: 'italic',
                fontWeight: 600,
                color: claimed ? 'var(--seal-rose)' : 'var(--ink-primary)',
              }}
            >
              {claimed ? letter.voucher.claimedLabel : letter.voucher.unclaimedLabel}
            </div>
          </div>

          <button
            type="button"
            className={claimed ? 'btn-ghost' : 'btn-primary rose'}
            onClick={handleClaim}
            disabled={claimed}
            style={{ cursor: claimed ? 'default' : 'pointer' }}
          >
            {claimed ? <Check size={15} /> : <Gift size={15} />}
            <span>{claimed ? letter.voucher.claimedButton : letter.voucher.claimButton}</span>
          </button>
        </div>
      </motion.div>

      <div className="chapter-nav">
        <button type="button" className="btn-ghost" onClick={onPrev}>
          <ArrowLeft size={14} />
          <span>Back</span>
        </button>
        <button type="button" className="btn-primary" onClick={onNext}>
          <span>Keep reading</span>
          <ArrowRight size={15} />
        </button>
      </div>
    </motion.article>
  );
}
