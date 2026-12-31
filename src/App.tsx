import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { AmbientBackdrop } from './components/AmbientBackdrop';
import { ChapterProgress } from './components/ChapterProgress';
import { CountdownLock } from './components/CountdownLock';
import { EnvelopeOpener } from './components/EnvelopeOpener';
import { LampTutorial } from './components/LampTutorial';
import { NewYearBanner } from './components/NewYearBanner';
import { ReadingLamp } from './components/ReadingLamp';
import { ChapterOpening } from './components/chapters/ChapterOpening';
import { ChapterFacade } from './components/chapters/ChapterFacade';
import { ChapterKeepsakes } from './components/chapters/ChapterKeepsakes';
import { ChapterVoucher } from './components/chapters/ChapterVoucher';
import { ChapterOnlyOne } from './components/chapters/ChapterOnlyOne';
import { ChapterMidnight } from './components/chapters/ChapterMidnight';
import { resolveLetterFromUrl } from './letters';
import { playPageTurn } from './utils/sound';
import { getCountdown } from './utils/time';

type ExperienceView = 'envelope' | 'chapter';

const LAMP_TIP_KEY = 'sealed-letters-lamp-tip-seen';

function hasSeenLampTip(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    return window.localStorage.getItem(LAMP_TIP_KEY) === '1';
  } catch {
    return false;
  }
}

function isPreviewRequested(previewKey: string): boolean {
  if (typeof window === 'undefined') return false;
  const params = new URLSearchParams(window.location.search);
  return params.get('preview') === previewKey;
}

export function App() {
  const [resolved, setResolved] = useState(() => resolveLetterFromUrl());
  const letter = resolved.letter;

  const [nowMs, setNowMs] = useState(() => Date.now());
  const [previewMode, setPreviewMode] = useState(() =>
    letter ? isPreviewRequested(letter.previewKey) : false,
  );
  const [view, setView] = useState<ExperienceView>('envelope');
  const [chapterIndex, setChapterIndex] = useState(0);
  const [soundOn, setSoundOn] = useState(true);
  const [lampOn, setLampOn] = useState(true);
  const [lampTipDismissed, setLampTipDismissed] = useState(() => hasSeenLampTip());

  const dismissLampTip = () => {
    setLampTipDismissed(true);
    try {
      window.localStorage.setItem(LAMP_TIP_KEY, '1');
    } catch {
      // Ignore storage errors gracefully
    }
  };

  const handleToggleLamp = () => {
    setLampOn((l) => !l);
    if (!lampTipDismissed) {
      dismissLampTip();
    }
  };

  const handleTryMoonlight = () => {
    setLampOn(false);
    dismissLampTip();
  };

  // Support switching letters when hash changes (e.g. `#b` → `#friend`)
  useEffect(() => {
    const onHashChange = () => {
      const next = resolveLetterFromUrl();
      setResolved(next);
      setPreviewMode(next.letter ? isPreviewRequested(next.letter.previewKey) : false);
      setView('envelope');
      setChapterIndex(0);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Update page title dynamically per recipient
  useEffect(() => {
    if (letter) {
      document.title = `For ${letter.recipientShort} — Before ${letter.yearClosing} Ends`;
    } else {
      document.title = 'Sealed Letters';
    }
  }, [letter]);

  const countdown = useMemo(
    () => (letter ? getCountdown(letter.unlockAtIso, nowMs) : null),
    [letter, nowMs],
  );

  useEffect(() => {
    if (!countdown || countdown.isUnlocked) return;
    const id = window.setInterval(() => {
      setNowMs(Date.now());
    }, 1000);
    return () => window.clearInterval(id);
  }, [countdown]);

  const unlocked = Boolean(countdown && (countdown.isUnlocked || previewMode));
  const isNight = Boolean(
    letter && unlocked && view === 'chapter' && chapterIndex === letter.chapterLabels.length - 1,
  );
  // Reading lamp shines across most screens; final lantern chapter bathes itself in warm glow.
  const lampActive = lampOn && !isNight;

  const showLampTip =
    unlocked && view === 'chapter' && lampActive && !lampTipDismissed;

  useEffect(() => {
    document.body.classList.toggle('night-mode', isNight);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', isNight ? '#08090F' : '#0B0E18');
    }
  }, [isNight]);

  if (!letter || !countdown) {
    return (
      <div className="app-shell">
        <AmbientBackdrop isNight={false} />
        <div className="paper-grain" aria-hidden="true" />
        <main className="stage" style={{ textAlign: 'center' }}>
          <div className="stationery-sheet">
            <span className="eyebrow">Sealed Letters</span>
            <h1 className="chapter-heading" style={{ marginTop: 12, marginBottom: 14 }}>
              No letter found for <em>“{resolved.requestedSlug}”</em>
            </h1>
            <p className="letter-prose" style={{ color: 'var(--ink-secondary)' }}>
              Double-check your personal link to open the right envelope.
            </p>
          </div>
        </main>
      </div>
    );
  }

  const goToChapter = (index: number) => {
    playPageTurn(soundOn);
    setChapterIndex(index);
    setView('chapter');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBack = () => {
    playPageTurn(soundOn);
    if (chapterIndex === 0) {
      setView('envelope');
    } else {
      setChapterIndex((prev) => prev - 1);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRestart = () => {
    playPageTurn(soundOn);
    setChapterIndex(0);
    setView('envelope');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div
      className={`app-shell${isNight ? ' is-night' : ''}${
        lampActive ? ' is-lamp-on' : ' is-lamp-off'
      }`}
    >
      <AmbientBackdrop isNight={isNight} />
      <ReadingLamp enabled={lampActive} />
      <div className="paper-grain" aria-hidden="true" />

      {unlocked && view === 'chapter' && (
        <>
          <ChapterProgress
            labels={letter.chapterLabels}
            currentChapter={chapterIndex}
            soundOn={soundOn}
            lampOn={lampOn}
            highlightLamp={showLampTip}
            onToggleSound={() => setSoundOn((s) => !s)}
            onToggleLamp={handleToggleLamp}
            onGoToChapter={goToChapter}
            onBack={handleBack}
          />
          <LampTutorial
            visible={showLampTip}
            onDismiss={dismissLampTip}
            onTryMoonlight={handleTryMoonlight}
          />
        </>
      )}

      <main className={`stage${unlocked && view === 'chapter' ? ' stage-top-spacer' : ''}`}>
        {(!unlocked || view === 'envelope') && (
          <NewYearBanner yearNext={letter.yearNext} />
        )}
        <AnimatePresence mode="wait">
          {!unlocked ? (
            <CountdownLock key="lock" letter={letter} countdown={countdown} />
          ) : view === 'envelope' ? (
            <EnvelopeOpener
              key="envelope"
              letter={letter}
              soundOn={soundOn}
              onOpened={() => goToChapter(0)}
            />
          ) : chapterIndex === 0 ? (
            <ChapterOpening
              key="ch-0"
              letter={letter}
              soundOn={soundOn}
              onNext={() => goToChapter(1)}
            />
          ) : chapterIndex === 1 ? (
            <ChapterFacade
              key="ch-1"
              letter={letter}
              soundOn={soundOn}
              onPrev={() => goToChapter(0)}
              onNext={() => goToChapter(2)}
            />
          ) : chapterIndex === 2 ? (
            <ChapterKeepsakes
              key="ch-2"
              letter={letter}
              soundOn={soundOn}
              onPrev={() => goToChapter(1)}
              onNext={() => goToChapter(3)}
            />
          ) : chapterIndex === 3 ? (
            <ChapterVoucher
              key="ch-3"
              letter={letter}
              soundOn={soundOn}
              onPrev={() => goToChapter(2)}
              onNext={() => goToChapter(4)}
            />
          ) : chapterIndex === 4 ? (
            <ChapterOnlyOne
              key="ch-4"
              letter={letter}
              onPrev={() => goToChapter(3)}
              onNext={() => goToChapter(5)}
            />
          ) : (
            <ChapterMidnight
              key="ch-5"
              letter={letter}
              soundOn={soundOn}
              onPrev={() => goToChapter(4)}
              onRestart={handleRestart}
            />
          )}
        </AnimatePresence>
      </main>

      {(!unlocked || view === 'envelope') && (
        <footer
          className="font-ui no-print"
          style={{
            position: 'relative',
            zIndex: 2,
            textAlign: 'center',
            padding: '0 16px 26px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 4,
          }}
        >
          <span
            style={{
              fontSize: 10.5,
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: 'var(--ink-muted)',
              opacity: 0.78,
            }}
          >
            Made quietly for {letter.recipientFull} · {letter.yearClosing}
          </span>
          {letter.senderName && (
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'baseline',
                gap: 6,
                color: 'var(--ink-secondary)',
                opacity: 0.88,
              }}
            >
              <span
                style={{
                  fontSize: 10,
                  letterSpacing: '0.16em',
                  textTransform: 'uppercase',
                  color: 'var(--ink-muted)',
                }}
              >
                made by
              </span>
              <span className="home-signature-cursive">{letter.senderName}</span>
            </span>
          )}
        </footer>
      )}

      {previewMode && !countdown.isUnlocked && (
        <div className="preview-ribbon no-print">
          <span>Sender preview mode (locked for visitors)</span>
          <button type="button" onClick={() => setPreviewMode(false)}>
            View lock screen
          </button>
        </div>
      )}
    </div>
  );
}

export default App;
