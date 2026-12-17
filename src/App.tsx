import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, useReducedMotion } from 'framer-motion';
import { GhostHud } from './components/GhostHud';
import { StageViewport } from './components/StageViewport';
import {
  CURSOR_IDLE_MS,
  getNextSlideIndex,
  getPrevSlideIndex,
  isPointerInHudZone,
  parseInitialSlideFromSearch,
  resolveKeyboardAction,
} from './engine/deckLogic';
import { SLIDES } from './slides';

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

  const cursorTimerRef = useRef<number | null>(null);
  const hudVisible = pointerInBottomEdge || hudHovered;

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
    setCurrentSlideIndex((prev) => getNextSlideIndex(prev, SLIDES.length));
  }, []);

  const goPrev = useCallback(() => {
    setCurrentSlideIndex((prev) => getPrevSlideIndex(prev, SLIDES.length));
  }, []);

  const replayCurrentSlide = useCallback(() => {
    setReplayKey((prev) => prev + 1);
  }, []);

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

  return (
    <>
      <StageViewport
        cursorHidden={cursorHidden}
        currentSlideIndex={currentSlideIndex}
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
          />
        </AnimatePresence>
      </StageViewport>

      <GhostHud
        visible={hudVisible}
        currentSlideIndex={currentSlideIndex}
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
