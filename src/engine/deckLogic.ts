export const STAGE_WIDTH = 1920;
export const STAGE_HEIGHT = 1080;
export const LEFT_BACK_ZONE_RATIO = 0.15;
export const HUD_TRIGGER_BOTTOM_PX = 60;
export const CURSOR_IDLE_MS = 2500;

export type DeckKeyboardAction = 'next' | 'prev' | 'replay' | 'fullscreen';

export function computeStageScale(
  viewportWidth: number,
  viewportHeight: number,
): number {
  if (viewportWidth <= 0 || viewportHeight <= 0) {
    return 1;
  }
  return Math.min(viewportWidth / STAGE_WIDTH, viewportHeight / STAGE_HEIGHT);
}

export function clampSlideIndex(index: number, totalSlides: number): number {
  if (!Number.isFinite(totalSlides) || totalSlides <= 0) {
    return 0;
  }
  if (!Number.isFinite(index)) {
    return 0;
  }
  return Math.max(0, Math.min(totalSlides - 1, Math.trunc(index)));
}

export function getNextSlideIndex(
  currentIndex: number,
  totalSlides: number,
): number {
  return clampSlideIndex(currentIndex + 1, totalSlides);
}

export function getPrevSlideIndex(
  currentIndex: number,
  totalSlides: number,
): number {
  return clampSlideIndex(currentIndex - 1, totalSlides);
}

export function classifyStageClick(
  clientX: number,
  viewportWidth: number,
): 'prev' | 'next' {
  if (viewportWidth <= 0) {
    return 'next';
  }
  return clientX <= viewportWidth * LEFT_BACK_ZONE_RATIO ? 'prev' : 'next';
}

export function isPointerInHudZone(
  clientY: number,
  viewportHeight: number,
  thresholdPx: number = HUD_TRIGGER_BOTTOM_PX,
): boolean {
  if (viewportHeight <= 0) {
    return false;
  }
  return clientY >= viewportHeight - thresholdPx && clientY <= viewportHeight;
}

export function formatSlideCounter(
  currentIndex: number,
  totalSlides: number,
): string {
  const safeMax = Math.max(0, totalSlides - 1);
  const safeCurrent = clampSlideIndex(currentIndex, Math.max(1, totalSlides));
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${pad(safeCurrent)} / ${pad(safeMax)}`;
}

export function resolveKeyboardAction(key: string): DeckKeyboardAction | null {
  switch (key) {
    case ' ':
    case 'Spacebar':
    case 'ArrowRight':
    case 'Enter':
      return 'next';
    case 'ArrowLeft':
    case 'Backspace':
      return 'prev';
    case 'r':
    case 'R':
      return 'replay';
    case 'f':
    case 'F':
      return 'fullscreen';
    default:
      return null;
  }
}

export function resolveStageClickAction(
  clientX: number,
  viewportWidth: number,
  currentSlideIndex: number,
  totalSlides: number,
): 'prev' | 'next' {
  if (totalSlides > 2 && currentSlideIndex >= totalSlides - 1) {
    return 'prev';
  }
  return classifyStageClick(clientX, viewportWidth);
}

export function shouldRunSalesTechMorph(
  fromIndex: number,
  toIndex: number,
  reducedMotion: boolean,
): boolean {
  return !reducedMotion && fromIndex === 1 && toIndex === 2;
}

export function parseInitialSlideFromSearch(
  search: string,
  totalSlides: number,
): number {
  if (!search || totalSlides <= 1) {
    return 0;
  }
  const params = new URLSearchParams(search);
  const explicitSlide = params.get('slide');
  if (explicitSlide !== null && /^\d+$/.test(explicitSlide)) {
    return clampSlideIndex(Number(explicitSlide), totalSlides);
  }
  if (params.get('autostart') === '1') {
    return clampSlideIndex(1, totalSlides);
  }
  return 0;
}
