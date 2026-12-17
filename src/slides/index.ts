import { Slide0BlackCurtain } from './Slide0BlackCurtain';
import { Slide1Problematique } from './Slide1Problematique';
import type { SlideDefinition } from './types';

export const SLIDES: readonly SlideDefinition[] = [
  {
    id: 'slide-0-curtain',
    title: 'Opening Curtain',
    Component: Slide0BlackCurtain,
  },
  {
    id: 'slide-1-problematique',
    title: 'Problématique SalesTech',
    Component: Slide1Problematique,
  },
];

export type { SlideComponentProps, SlideDefinition } from './types';
export { LUXURY_EASE } from './types';
