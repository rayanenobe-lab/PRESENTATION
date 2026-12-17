import type { ComponentType } from 'react';

export interface SlideComponentProps {
  replayKey: number;
  reducedMotion: boolean;
}

export interface SlideDefinition {
  id: string;
  title: string;
  Component: ComponentType<SlideComponentProps>;
}

export const LUXURY_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];
