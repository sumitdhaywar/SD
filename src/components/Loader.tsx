import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { PROFILE, SITE_META } from '../data/content';
import { EDITORIAL_EASE } from './Reveal';

interface LoaderProps {
  onComplete?: () => void;
}

export function Loader({ onComplete }: LoaderProps) {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (prefersReducedMotion || !visible) {
      setVisible(false);
      onComplete?.();
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const timer = window.setTimeout(() => {
      setVisible(false);
      onComplete?.();
    }, 1550);

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = previousOverflow;
    };
  }, [prefersReducedMotion, visible, onComplete]);

  useEffect(() => {
    if (!visible) {
      document.body.style.overflow = '';
    }
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-live="polite"
          aria-label="Loading portfolio"
          className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-[#111315] text-[#F1F1EF]"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: EDITORIAL_EASE } }}
        >
          <div className="flex flex-col items-center gap-6">
            <div className="overflow-hidden">
              <motion.p
                className="font-display text-5xl font-extrabold tracking-[-0.05em] sm:text-6xl"
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
              >
                {PROFILE.initials}
                <span className="text-[#9AA8A3]">.</span>
              </motion.p>
            </div>

            <div className="h-px w-12 overflow-hidden bg-[rgba(241,241,239,0.16)]" aria-hidden="true">
              <motion.div
                className="h-full w-full origin-left bg-[#9AA8A3]"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.0, delay: 0.15, ease: EDITORIAL_EASE }}
              />
            </div>

            <motion.span
              className="text-[10px] uppercase tracking-[0.28em] text-[#7F8482]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.25 }}
            >
              {SITE_META.loaderLabel}
            </motion.span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
