import { ChevronLeft, Lamp, Volume2, VolumeX } from 'lucide-react';

interface ChapterProgressProps {
  labels: readonly string[];
  currentChapter: number;
  soundOn: boolean;
  lampOn: boolean;
  highlightLamp?: boolean;
  onToggleSound: () => void;
  onToggleLamp: () => void;
  onGoToChapter: (index: number) => void;
  onBack: () => void;
}

export function ChapterProgress({
  labels,
  currentChapter,
  soundOn,
  lampOn,
  highlightLamp = false,
  onToggleSound,
  onToggleLamp,
  onGoToChapter,
  onBack,
}: ChapterProgressProps) {
  return (
    <header className="top-chrome" aria-label="Letter navigation">
      <button
        type="button"
        className="icon-btn"
        onClick={onBack}
        aria-label="Go back"
        title="Go back"
      >
        <ChevronLeft size={16} />
      </button>

      <div className="chrome-pill" role="tablist" aria-label="Chapters">
        <div className="progress-dots">
          {labels.map((label, i) => {
            const isActive = i === currentChapter;
            const isDone = i < currentChapter;
            return (
              <button
                key={label}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Chapter ${i + 1}: ${label}`}
                className={`progress-dot${isActive ? ' is-active' : ''}${isDone ? ' is-done' : ''}`}
                onClick={() => onGoToChapter(i)}
              />
            );
          })}
        </div>
        <span
          style={{
            marginLeft: 4,
            fontSize: 10.5,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            fontWeight: 600,
          }}
        >
          {labels[currentChapter]}
        </span>
      </div>

      <div className="top-chrome-actions">
        <button
          type="button"
          className={`icon-btn${lampOn ? ' is-glowing' : ''}${
            highlightLamp ? ' is-tutorial-focus' : ''
          }`}
          onClick={onToggleLamp}
          aria-label={lampOn ? 'Turn off reading lamp' : 'Turn on reading lamp'}
          title={lampOn ? 'Switch to moonlight' : 'Switch to reading lamp'}
        >
          <Lamp size={15} />
        </button>

        <button
          type="button"
          className="icon-btn"
          onClick={onToggleSound}
          aria-label={soundOn ? 'Mute soft chimes' : 'Enable soft chimes'}
          title={soundOn ? 'Mute chimes' : 'Enable chimes'}
        >
          {soundOn ? <Volume2 size={15} /> : <VolumeX size={15} />}
        </button>
      </div>
    </header>
  );
}
