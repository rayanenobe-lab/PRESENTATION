import { useEffect, useState, type MouseEvent, type ReactNode } from 'react';
import {
  computeStageScale,
  resolveStageClickAction,
} from '../engine/deckLogic';

interface StageViewportProps {
  children: ReactNode;
  cursorHidden: boolean;
  currentSlideIndex: number;
  totalSlides: number;
  hudVisible: boolean;
  onNavigateNext: () => void;
  onNavigatePrev: () => void;
  onPointerActivity: (clientY: number) => void;
  onPointerLeaveViewport: () => void;
}

export function StageViewport({
  children,
  cursorHidden,
  currentSlideIndex,
  totalSlides,
  hudVisible,
  onNavigateNext,
  onNavigatePrev,
  onPointerActivity,
  onPointerLeaveViewport,
}: StageViewportProps) {
  const [scale, setScale] = useState<number>(() =>
    typeof window !== 'undefined'
      ? computeStageScale(window.innerWidth, window.innerHeight)
      : 1,
  );

  useEffect(() => {
    const updateScale = () => {
      setScale(computeStageScale(window.innerWidth, window.innerHeight));
    };

    updateScale();
    window.addEventListener('resize', updateScale);
    document.addEventListener('fullscreenchange', updateScale);

    return () => {
      window.removeEventListener('resize', updateScale);
      document.removeEventListener('fullscreenchange', updateScale);
    };
  }, []);

  const handleStageClick = (event: MouseEvent<HTMLElement>) => {
    const direction = resolveStageClickAction(
      event.clientX,
      window.innerWidth,
      currentSlideIndex,
      totalSlides,
    );
    if (direction === 'prev') {
      onNavigatePrev();
    } else {
      onNavigateNext();
    }
  };

  return (
    <main
      data-testid="presentation-viewport"
      data-slide-index={currentSlideIndex}
      data-cursor-hidden={cursorHidden ? 'true' : 'false'}
      data-hud-visible={hudVisible ? 'true' : 'false'}
      className={`fixed inset-0 flex h-screen w-screen items-center justify-center overflow-hidden bg-black ${
        cursorHidden ? 'cursor-none' : 'cursor-default'
      }`}
      onClick={handleStageClick}
      onMouseMove={(e) => onPointerActivity(e.clientY)}
      onMouseLeave={onPointerLeaveViewport}
    >
      <div
        data-testid="master-stage"
        className="slide-stage shrink-0"
        style={{ transform: `scale(${scale})` }}
      >
        {children}
      </div>
    </main>
  );
}
