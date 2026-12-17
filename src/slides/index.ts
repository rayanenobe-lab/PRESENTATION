import { Slide0BlackCurtain } from './Slide0BlackCurtain';
import { Slide1Problematique } from './Slide1Problematique';
import { Slide2LiquidHero } from './Slide2LiquidHero';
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
  {
    id: 'slide-2-liquid-hero',
    title: 'SalesTech Liquid Glass Hero',
    Component: Slide2LiquidHero,
  },
];

export type {
  SalesTechOrigin,
  SlideComponentProps,
  SlideDefinition,
} from './types';
export { LUXURY_EASE } from './types';
