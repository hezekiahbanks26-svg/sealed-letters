import { motion, AnimatePresence } from 'framer-motion';
import { Lamp, Sparkles } from 'lucide-react';

interface LampTutorialProps {
  visible: boolean;
  onDismiss: () => void;
  onTryMoonlight: () => void;
}

export function LampTutorial({ visible, onDismiss, onTryMoonlight }: LampTutorialProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.aside
          className="lamp-tip no-print"
          role="note"
          aria-label="Reading lamp tip"
          initial={{ opacity: 0, y: -12, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -8, scale: 0.96 }}
          transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="lamp-tip-arrow" aria-hidden="true" />
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
            <span className="lamp-tip-icon" aria-hidden="true">
              <Lamp size={15} />
            </span>
            <div style={{ flex: 1 }}>
              <p className="lamp-tip-title">
                <Sparkles size={11} style={{ verticalAlign: -1, marginRight: 5 }} />
                Quick tip
              </p>
              <p className="lamp-tip-body">
                Move your light around to read — or tap the <strong>lamp icon</strong> above
                anytime to read in full moonlight without the cursor light.
              </p>
              <div className="lamp-tip-actions">
                <button type="button" className="lamp-tip-btn-soft" onClick={onTryMoonlight}>
                  Try moonlight
                </button>
                <button type="button" className="lamp-tip-btn" onClick={onDismiss}>
                  Got it
                </button>
              </div>
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
