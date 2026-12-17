import type { MouseEvent } from 'react';
import { motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  RotateCcw,
} from 'lucide-react';
import { formatSlideCounter } from '../engine/deckLogic';
import { LUXURY_EASE } from '../slides';

interface GhostHudProps {
  visible: boolean;
  currentSlideIndex: number;
  totalSlides: number;
  isFullscreen: boolean;
  onPrev: () => void;
  onNext: () => void;
  onReplay: () => void;
  onToggleFullscreen: () => void;
  onHoverChange: (hovered: boolean) => void;
}

export function GhostHud({
  visible,
  currentSlideIndex,
  totalSlides,
  isFullscreen,
  onPrev,
  onNext,
  onReplay,
  onToggleFullscreen,
  onHoverChange,
}: GhostHudProps) {
  const canGoPrev = currentSlideIndex > 0;
  const canGoNext = currentSlideIndex < totalSlides - 1;
  const counterLabel = formatSlideCounter(currentSlideIndex, totalSlides);

  const handleControlClick =
    (action: () => void) => (event: MouseEvent<HTMLButtonElement>) => {
      event.stopPropagation();
      event.currentTarget.blur();
      action();
    };

  return (
    <motion.nav
      aria-label="Presentation controls"
      aria-hidden={!visible}
      data-testid="ghost-hud"
      onMouseEnter={() => onHoverChange(true)}
      onMouseLeave={() => onHoverChange(false)}
      onClick={(e) => e.stopPropagation()}
      initial={false}
      animate={{
        opacity: visible ? 0.85 : 0,
        y: visible ? 0 : 8,
      }}
      transition={{ duration: 0.2, ease: LUXURY_EASE }}
      className={`fixed bottom-5 left-1/2 z-50 -translate-x-1/2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 backdrop-blur-md ${
        visible ? 'pointer-events-auto' : 'pointer-events-none'
      }`}
    >
      <div className="flex items-center gap-1 text-white/80">
        <button
          type="button"
          tabIndex={visible ? 0 : -1}
          disabled={!canGoPrev}
          aria-label="Previous slide"
          onClick={handleControlClick(onPrev)}
          className="flex h-8 w-8 items-center justify-center rounded-full transition-colors duration-150 hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/40 disabled:cursor-default disabled:opacity-30 disabled:hover:bg-transparent"
        >
          <ChevronLeft className="h-4 w-4" strokeWidth={1.75} />
        </button>

        <span
          data-testid="slide-counter"
          className="px-2.5 text-xs font-medium tracking-[0.14em] text-white/80 tabular-nums whitespace-nowrap"
        >
          {counterLabel}
        </span>

        <button
          type="button"
          tabIndex={visible ? 0 : -1}
          disabled={!canGoNext}
          aria-label="Next slide"
          onClick={handleControlClick(onNext)}
          className="flex h-8 w-8 items-center justify-center rounded-full transition-colors duration-150 hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/40 disabled:cursor-default disabled:opacity-30 disabled:hover:bg-transparent"
        >
          <ChevronRight className="h-4 w-4" strokeWidth={1.75} />
        </button>

        <span
          aria-hidden="true"
          className="mx-1.5 h-3.5 w-px bg-white/12"
        />

        <button
          type="button"
          tabIndex={visible ? 0 : -1}
          aria-label="Replay slide animation"
          onClick={handleControlClick(onReplay)}
          className="flex h-8 w-8 items-center justify-center rounded-full transition-colors duration-150 hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/40"
        >
          <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.75} />
        </button>

        <button
          type="button"
          tabIndex={visible ? 0 : -1}
          aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
          onClick={handleControlClick(onToggleFullscreen)}
          className="flex h-8 w-8 items-center justify-center rounded-full transition-colors duration-150 hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/40"
        >
          {isFullscreen ? (
            <Minimize2 className="h-3.5 w-3.5" strokeWidth={1.75} />
          ) : (
            <Maximize2 className="h-3.5 w-3.5" strokeWidth={1.75} />
          )}
        </button>
      </div>
    </motion.nav>
  );
}
