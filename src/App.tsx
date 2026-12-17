import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, useReducedMotion } from 'framer-motion';
import { GhostHud } from './components/GhostHud';
import { SalesTechMorphOverlay } from './components/SalesTechMorphOverlay';
import { StageViewport } from './components/StageViewport';
import {
  CURSOR_IDLE_MS,
  STAGE_WIDTH,
  getNextSlideIndex,
  getPrevSlideIndex,
  isPointerInHudZone,
  parseInitialSlideFromSearch,
  resolveKeyboardAction,
  shouldRunSalesTechMorph,
} from './engine/deckLogic';
import { SLIDES, type SalesTechOrigin } from './slides';

type MorphPhase = 'idle' | 'eclipse' | 'gliding';

function measureSalesTechOriginInStage(): SalesTechOrigin {
  const stageEl = document.querySelector<HTMLElement>(
    '[data-testid="master-stage"]',
  );
  const heroEl = document.querySelector<HTMLElement>(
    '[data-salestech-hero="true"]',
  );

  if (stageEl && heroEl) {
    const stageRect = stageEl.getBoundingClientRect();
    const heroRect = heroEl.getBoundingClientRect();
    const currentScale = stageRect.width > 0 ? stageRect.width / STAGE_WIDTH : 1;

    return {
      left: (heroRect.left - stageRect.left) / currentScale,
      top: (heroRect.top - stageRect.top) / currentScale,
      width: heroRect.width / currentScale,
      height: heroRect.height / currentScale,
    };
  }

  // Fallback calibrated to Slide 1 Line 3 SalesTech coordinates on 1920x1080
  return {
    left: 904,
    top: 534,
    width: 312,
    height: 82,
  };
}

export default function App() {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const [currentSlideIndex, setCurrentSlideIndex] = useState<number>(() =>
    typeof window !== 'undefined'
      ? parseInitialSlideFromSearch(window.location.search, SLIDES.length)
      : 0,
  );
  const [replayKey, setReplayKey] = useState<number>(0);
  const [pointerInBottomEdge, setPointerInBottomEdge] =
    useState<boolean>(false);
  const [hudHovered, setHudHovered] = useState<boolean>(false);
  const [cursorHidden, setCursorHidden] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  // Signature Slide 1 -> Slide 2 "The SalesTech Morph" transition state
  const [morphPhase, setMorphPhase] = useState<MorphPhase>('idle');
  const [morphOrigin, setMorphOrigin] = useState<SalesTechOrigin | null>(null);
  const [slide2EnteredViaMorph, setSlide2EnteredViaMorph] =
    useState<boolean>(false);

  const cursorTimerRef = useRef<number | null>(null);
  const morphTimersRef = useRef<number[]>([]);
  const slideIndexRef = useRef<number>(currentSlideIndex);
  slideIndexRef.current = currentSlideIndex;

  const hudVisible = pointerInBottomEdge || hudHovered;

  const clearMorphTimers = useCallback(() => {
    for (const timerId of morphTimersRef.current) {
      window.clearTimeout(timerId);
    }
    morphTimersRef.current = [];
  }, []);

  const cancelMorph = useCallback(() => {
    clearMorphTimers();
    setMorphPhase('idle');
    setMorphOrigin(null);
  }, [clearMorphTimers]);

  useEffect(() => {
    return () => {
      clearMorphTimers();
    };
  }, [clearMorphTimers]);

  const scheduleCursorHide = useCallback(() => {
    if (cursorTimerRef.current !== null) {
      window.clearTimeout(cursorTimerRef.current);
    }
    cursorTimerRef.current = window.setTimeout(() => {
      setCursorHidden(true);
    }, CURSOR_IDLE_MS);
  }, []);

  useEffect(() => {
    scheduleCursorHide();
    return () => {
      if (cursorTimerRef.current !== null) {
        window.clearTimeout(cursorTimerRef.current);
      }
    };
  }, [scheduleCursorHide]);

  useEffect(() => {
    if (hudHovered) {
      setCursorHidden(false);
      if (cursorTimerRef.current !== null) {
        window.clearTimeout(cursorTimerRef.current);
      }
    } else {
      scheduleCursorHide();
    }
  }, [hudHovered, scheduleCursorHide]);

  const handlePointerActivity = useCallback(
    (clientY: number) => {
      setCursorHidden(false);
      setPointerInBottomEdge(isPointerInHudZone(clientY, window.innerHeight));
      if (!hudHovered) {
        scheduleCursorHide();
      }
    },
    [hudHovered, scheduleCursorHide],
  );

  const handlePointerLeaveViewport = useCallback(() => {
    setPointerInBottomEdge(false);
    setHudHovered(false);
  }, []);

  const goNext = useCallback(() => {
    if (morphPhase !== 'idle') {
      return;
    }

    const fromIndex = slideIndexRef.current;
    const toIndex = getNextSlideIndex(fromIndex, SLIDES.length);
    if (toIndex === fromIndex) {
      return;
    }

    if (shouldRunSalesTechMorph(fromIndex, toIndex, prefersReducedMotion)) {
      clearMorphTimers();
      const origin = measureSalesTechOriginInStage();
      setMorphOrigin(origin);
      setMorphPhase('eclipse');
      setSlide2EnteredViaMorph(true);

      // Phase 1 Eclipse (0.00s -> 0.65s), then mount Slide 2 as SalesTech glides to top-left
      const mountSlide2Timer = window.setTimeout(() => {
        setMorphPhase('gliding');
        setCurrentSlideIndex(toIndex);
      }, 650);

      // Hand off cleanly to Slide 2's static SalesTech. logo after dot pulse settles (1.76s)
      const finishMorphTimer = window.setTimeout(() => {
        setMorphPhase('idle');
        setMorphOrigin(null);
      }, 1760);

      morphTimersRef.current = [mountSlide2Timer, finishMorphTimer];
      return;
    }

    setSlide2EnteredViaMorph(false);
    setCurrentSlideIndex(toIndex);
  }, [clearMorphTimers, morphPhase, prefersReducedMotion]);

  const goPrev = useCallback(() => {
    cancelMorph();
    setSlide2EnteredViaMorph(false);
    setCurrentSlideIndex((prev) => getPrevSlideIndex(prev, SLIDES.length));
  }, [cancelMorph]);

  const replayCurrentSlide = useCallback(() => {
    cancelMorph();
    setSlide2EnteredViaMorph(false);
    setReplayKey((prev) => prev + 1);
  }, [cancelMorph]);

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {
        // Ignore fullscreen rejection in restricted iframes.
      });
    } else {
      document.exitFullscreen?.().catch(() => {
        // Ignore exit rejection if document is no longer fullscreen.
      });
    }
  }, []);

  useEffect(() => {
    const syncFullscreen = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', syncFullscreen);
    return () => {
      document.removeEventListener('fullscreenchange', syncFullscreen);
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) {
        return;
      }

      const target = event.target as HTMLElement | null;
      const isInteractiveElement =
        target &&
        (target.tagName === 'BUTTON' ||
          target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT');

      if (isInteractiveElement && (event.key === ' ' || event.key === 'Enter')) {
        return;
      }

      const action = resolveKeyboardAction(event.key);
      if (!action) {
        return;
      }

      event.preventDefault();
      if (action === 'next') {
        goNext();
      } else if (action === 'prev') {
        goPrev();
      } else if (action === 'replay') {
        replayCurrentSlide();
      } else if (action === 'fullscreen') {
        toggleFullscreen();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [goNext, goPrev, replayCurrentSlide, toggleFullscreen]);

  const activeSlide = SLIDES[currentSlideIndex];
  const ActiveSlideComponent = activeSlide.Component;
  const displayedSlideIndex =
    morphPhase === 'eclipse' ? Math.min(currentSlideIndex + 1, SLIDES.length - 1) : currentSlideIndex;

  return (
    <>
      <StageViewport
        cursorHidden={cursorHidden}
        currentSlideIndex={currentSlideIndex}
        totalSlides={SLIDES.length}
        hudVisible={hudVisible}
        onNavigateNext={goNext}
        onNavigatePrev={goPrev}
        onPointerActivity={handlePointerActivity}
        onPointerLeaveViewport={handlePointerLeaveViewport}
      >
        <AnimatePresence mode="wait">
          <ActiveSlideComponent
            key={activeSlide.id}
            replayKey={replayKey}
            reducedMotion={prefersReducedMotion}
            isMorphingToSlide2={morphPhase === 'eclipse' && currentSlideIndex === 1}
            enteredViaMorph={slide2EnteredViaMorph}
            hideStaticLogoDuringMorph={morphPhase === 'gliding'}
            onRequestPrev={goPrev}
            onRequestReplay={replayCurrentSlide}
          />
        </AnimatePresence>

        {morphPhase !== 'idle' && morphOrigin && (
          <SalesTechMorphOverlay origin={morphOrigin} />
        )}
      </StageViewport>

      <GhostHud
        visible={hudVisible}
        currentSlideIndex={displayedSlideIndex}
        totalSlides={SLIDES.length}
        isFullscreen={isFullscreen}
        onPrev={goPrev}
        onNext={goNext}
        onReplay={replayCurrentSlide}
        onToggleFullscreen={toggleFullscreen}
        onHoverChange={setHudHovered}
      />
    </>
  );
}
