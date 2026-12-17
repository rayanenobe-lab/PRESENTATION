import type { ComponentType } from 'react';

export interface SalesTechOrigin {
  left: number;
  top: number;
  width: number;
  height: number;
}

export interface SlideComponentProps {
  replayKey: number;
  reducedMotion: boolean;
  /** True while Slide 1 is executing Phase 1 eclipse before morphing to Slide 2 */
  isMorphingToSlide2?: boolean;
  /** True when Slide 2 was entered via the signature Slide 1 -> Slide 2 morph */
  enteredViaMorph?: boolean;
  /** True while the SalesTech hero glide overlay is flying to top-left */
  hideStaticLogoDuringMorph?: boolean;
  /** Navigate to previous slide from an interactive control on the slide */
  onRequestPrev?: () => void;
  /** Replay the current slide's reveal from an interactive control on the slide */
  onRequestReplay?: () => void;
}

export interface SlideDefinition {
  id: string;
  title: string;
  Component: ComponentType<SlideComponentProps>;
}

export const LUXURY_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];
