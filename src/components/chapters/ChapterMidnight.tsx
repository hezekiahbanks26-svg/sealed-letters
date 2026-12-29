import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  Check,
  Copy,
  Flame,
  Heart,
  Mail,
  Printer,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { LetterData } from '../../letters/types';
import { playFinalBloom, playLanternChime } from '../../utils/sound';

interface ChapterMidnightProps {
  letter: LetterData;
  soundOn: boolean;
  onPrev: () => void;
  onRestart: () => void;
}

const BLOOM_ITEMS = Array.from({ length: 16 }, (_, i) => {
  const angle = (i / 16) * Math.PI * 2;
  const radius = 90 + (i % 3) * 42;
  return {
    id: i,
    x: Math.cos(angle) * radius,
    y: Math.sin(angle) * radius - 35,
    symbol: i % 3 === 0 ? '✦' : '♥',
    color: i % 2 === 0 ? '#e8be82' : '#dc877b',
    delay: (i % 5) * 0.04,
  };
});

export function ChapterMidnight({ letter, soundOn, onPrev, onRestart }: ChapterMidnightProps) {
  const [lanternLit, setLanternLit] = useState(false);
  const [saidIt, setSaidIt] = useState(false);
  const [copiedLetter, setCopiedLetter] = useState(false);
  const [showNoteBox, setShowNoteBox] = useState(false);
  const [noteText, setNoteText] = useState('');
  const [noteCopied, setNoteCopied] = useState(false);

  const handleLightLantern = () => {
    playLanternChime(soundOn);
    setLanternLit(true);
  };

  const handleSayIt = () => {
    playFinalBloom(soundOn);
    setSaidIt(true);
  };

  const handleCopyLetter = async () => {
    try {
      await navigator.clipboard.writeText(letter.fullLetterText);
      setCopiedLetter(true);
      setTimeout(() => setCopiedLetter(false), 2600);
    } catch {
      // Fallback ignored gracefully
    }
  };

  const handleCopyReply = async () => {
    if (!noteText.trim()) return;
    try {
      await navigator.clipboard.writeText(noteText.trim());
      setNoteCopied(true);
      setTimeout(() => setNoteCopied(false), 2600);
    } catch {
      // Fallback ignored gracefully
    }
  };

  const mailtoHref = letter.replyEmail
    ? `mailto:${letter.replyEmail}?subject=${encodeURIComponent(
        letter.midnight.replySubject,
      )}&body=${encodeURIComponent(
        noteText || `Hi ${letter.senderName}! I just read your ${letter.yearClosing} letter…`,
      )}`
    : '';

  return (
    <motion.article
      className="stationery-sheet"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      style={{ textAlign: 'center' }}
    >
      <div className="postmark" style={{ marginBottom: 18 }}>
        <Sparkles size={11} />
        <span>CROSSING INTO {letter.yearNext}</span>
      </div>

      <h2 className="chapter-heading" style={{ marginBottom: 16 }}>
        {letter.midnight.headingLead} <em>{letter.midnight.headingAccent}</em>
      </h2>

      <p
        className="letter-prose"
        style={{ maxWidth: 500, margin: '0 auto 14px', color: 'var(--night-secondary)' }}
      >
        {letter.midnight.intro}
      </p>

      <p className="margin-hand" style={{ maxWidth: 460, margin: '0 auto 26px', opacity: 0.95 }}>
        {letter.midnight.handNote}
      </p>

      {/* Lantern Lighting Moment */}
      <div className="lantern-stage" style={{ marginBottom: 26 }}>
        <motion.div
          animate={lanternLit ? { y: -10, scale: 1.06 } : { y: 0, scale: 1 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          style={{
            width: 72,
            height: 72,
            margin: '0 auto 14px',
            borderRadius: 999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: lanternLit
              ? 'radial-gradient(circle, rgba(255, 224, 158, 0.92) 0%, rgba(217, 156, 74, 0.52) 55%, transparent 100%)'
              : 'rgba(230, 204, 160, 0.1)',
            border: lanternLit
              ? '1px solid rgba(255, 224, 158, 0.65)'
              : '1px dashed rgba(230, 204, 160, 0.32)',
            boxShadow: lanternLit ? '0 0 42px rgba(235, 184, 99, 0.55)' : 'none',
            transition: 'all 0.8s cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          <Flame
            size={28}
            color={lanternLit ? '#26180f' : '#d5b68a'}
            fill={lanternLit ? '#fff2cf' : 'none'}
          />
        </motion.div>

        <AnimatePresence mode="wait">
          {!lanternLit ? (
            <motion.div
              key="unlit"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <p
                className="font-ui"
                style={{ fontSize: 12.5, color: 'var(--night-secondary)', margin: '0 0 14px' }}
              >
                {letter.midnight.lanternPrompt}
              </p>
              <button type="button" className="btn-primary gold" onClick={handleLightLantern}>
                <Flame size={15} />
                <span>{letter.midnight.lanternButton}</span>
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="lit"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <p
                className="font-display"
                style={{
                  fontSize: '1.35rem',
                  fontStyle: 'italic',
                  color: '#f2d39f',
                  margin: '0 0 6px',
                }}
              >
                {letter.midnight.lanternLitMessage}
              </p>
              <p
                className="eyebrow"
                style={{ fontSize: 9.5, color: 'var(--night-muted)', margin: 0 }}
              >
                lantern lit · {letter.yearClosing} → {letter.yearNext}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* The Final Confession + Signature */}
      <div
        style={{
          position: 'relative',
          padding: '28px 18px 18px',
          borderTop: '1px solid var(--night-border)',
        }}
      >
        <p
          className="letter-prose"
          style={{
            color: 'var(--night-secondary)',
            fontSize: '0.96rem',
            maxWidth: 460,
            margin: '0 auto 18px',
          }}
        >
          {letter.midnight.confessionLead}
        </p>

        <div
          style={{
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: 78,
          }}
        >
          {saidIt &&
            BLOOM_ITEMS.map((item) => (
              <motion.span
                key={item.id}
                className="bloom-particle"
                style={{ color: item.color }}
                initial={{ opacity: 0, x: 0, y: 0, scale: 0.4 }}
                animate={{ opacity: [0, 1, 0], x: item.x, y: item.y, scale: [0.4, 1.2, 0.7] }}
                transition={{ duration: 1.8, delay: item.delay, ease: 'easeOut' }}
                aria-hidden="true"
              >
                {item.symbol}
              </motion.span>
            ))}

          <AnimatePresence mode="wait">
            {!saidIt ? (
              <motion.button
                key="say-btn"
                type="button"
                className="btn-primary rose"
                onClick={handleSayIt}
                whileTap={{ scale: 0.96 }}
                exit={{ opacity: 0, scale: 0.9 }}
              >
                <Heart size={15} fill="currentColor" />
                <span>{letter.midnight.confessionButton}</span>
              </motion.button>
            ) : (
              <motion.div
                key="love-revealed"
                initial={{ opacity: 0, scale: 0.92, y: 8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              >
                <p
                  className="font-display"
                  style={{
                    fontSize: 'clamp(2.1rem, 6vw, 3rem)',
                    fontWeight: 600,
                    fontStyle: 'italic',
                    lineHeight: 1.12,
                    margin: '0 0 8px',
                    color: '#f8e2c4',
                  }}
                >
                  {letter.midnight.revealLine}
                </p>
                <p
                  className="margin-hand"
                  style={{ margin: 0, fontSize: '1.5rem', color: '#e2a398' }}
                >
                  {letter.midnight.revealSubnote}
                </p>

                {letter.senderName && (
                  <div style={{ marginTop: 22 }}>
                    <span
                      className="eyebrow"
                      style={{ fontSize: 9.5, color: 'var(--night-muted)', display: 'block', marginBottom: 6 }}
                    >
                      Always,
                    </span>
                    <p className="signature-cursive">{letter.senderName}</p>
                    <div className="signature-line" aria-hidden="true" />
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Optional Voice Note Player */}
      {letter.voiceNotePath && (
        <div className="audio-keepsake">
          <span className="eyebrow" style={{ fontSize: 10 }}>
            Hear the original voice note
          </span>
          <audio controls preload="metadata" src={letter.voiceNotePath} />
        </div>
      )}

      {/* Annual Email / Reply Box */}
      <div className="no-print" style={{ marginTop: 24 }}>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 10,
          }}
        >
          <button type="button" className="btn-ghost" onClick={() => setShowNoteBox((v) => !v)}>
            <Mail size={14} />
            <span>{showNoteBox ? 'Close reply note' : letter.midnight.replyButtonLabel}</span>
          </button>

          <button type="button" className="btn-ghost" onClick={handleCopyLetter}>
            {copiedLetter ? <Check size={14} /> : <Copy size={14} />}
            <span>{copiedLetter ? 'Letter copied' : 'Copy full letter'}</span>
          </button>

          <button type="button" className="btn-ghost" onClick={() => window.print()}>
            <Printer size={14} />
            <span>Save / print</span>
          </button>
        </div>

        <AnimatePresence>
          {showNoteBox && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.35 }}
              style={{ overflow: 'hidden' }}
            >
              <div
                style={{
                  marginTop: 16,
                  padding: 16,
                  borderRadius: 16,
                  border: '1px solid var(--night-border)',
                  background: 'rgba(20, 14, 12, 0.55)',
                  textAlign: 'left',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 8,
                    marginBottom: 8,
                  }}
                >
                  <label htmlFor="reply-note" className="eyebrow" style={{ fontSize: 10 }}>
                    A quick note for {letter.yearNext}
                  </label>
                  {letter.replyEmail && (
                    <span
                      className="font-ui"
                      style={{ fontSize: 11, color: 'var(--night-muted)' }}
                    >
                      to {letter.replyEmail}
                    </span>
                  )}
                </div>

                <textarea
                  id="reply-note"
                  className="reply-textarea"
                  placeholder={letter.midnight.replyPlaceholder}
                  value={noteText}
                  onChange={(e) => setNoteText(e.target.value)}
                />
                <div
                  style={{
                    marginTop: 10,
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: 10,
                    justifyContent: 'flex-end',
                  }}
                >
                  <button
                    type="button"
                    className="btn-ghost"
                    onClick={handleCopyReply}
                    disabled={!noteText.trim()}
                  >
                    {noteCopied ? <Check size={13} /> : <Copy size={13} />}
                    <span>{noteCopied ? 'Copied!' : 'Copy reply'}</span>
                  </button>
                  {mailtoHref && (
                    <a
                      href={mailtoHref}
                      className="btn-primary gold"
                      style={{ textDecoration: 'none', padding: '10px 18px', fontSize: 12.5 }}
                    >
                      <Mail size={14} />
                      <span>Open in email</span>
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom Controls */}
      <div className="chapter-nav" style={{ marginTop: 28 }}>
        <button type="button" className="btn-ghost" onClick={onPrev}>
          <ArrowLeft size={14} />
          <span>Back</span>
        </button>
        <button type="button" className="btn-ghost" onClick={onRestart}>
          <RotateCcw size={14} />
          <span>Read from the start</span>
        </button>
      </div>
    </motion.article>
  );
}
