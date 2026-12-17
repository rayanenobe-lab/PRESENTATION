import { motion } from 'framer-motion';
import { LUXURY_EASE, type SlideComponentProps } from './types';

/**
 * Slide 0 — The Pitch-Black Curtain
 * Pure uninterrupted #000000 void awaiting the presenter's cue.
 */
export function Slide0BlackCurtain({ reducedMotion }: SlideComponentProps) {
  return (
    <motion.section
      aria-label="Opening black curtain"
      data-testid="slide-0"
      className="relative h-full w-full bg-black"
      initial={{ opacity: 0 }}
      animate={{
        opacity: 1,
        transition: { duration: reducedMotion ? 0 : 0.35, ease: LUXURY_EASE },
      }}
      exit={{
        opacity: 1,
        transition: { duration: 0.05 },
      }}
    />
  );
}
