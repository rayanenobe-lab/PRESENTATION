import test from 'node:test';
import assert from 'node:assert/strict';
import {
  STAGE_WIDTH,
  STAGE_HEIGHT,
  computeStageScale,
  clampSlideIndex,
  getNextSlideIndex,
  getPrevSlideIndex,
  classifyStageClick,
  resolveStageClickAction,
  shouldRunSalesTechMorph,
  isPointerInHudZone,
  formatSlideCounter,
  resolveKeyboardAction,
  parseInitialSlideFromSearch,
} from './deckLogic';

test('computeStageScale fits 1920x1080 proportionally across aspect ratios', () => {
  assert.equal(computeStageScale(STAGE_WIDTH, STAGE_HEIGHT), 1);
  assert.equal(computeStageScale(1440, 900), 1440 / 1920);
  assert.equal(computeStageScale(2560, 1080), 1);
  assert.equal(computeStageScale(3840, 2160), 2);
  assert.equal(computeStageScale(0, 900), 1);
});

test('slide navigation clamps within bounds and supports extensible slide counts', () => {
  assert.equal(clampSlideIndex(-2, 3), 0);
  assert.equal(clampSlideIndex(5, 3), 2);
  assert.equal(clampSlideIndex(Number.NaN, 3), 0);
  assert.equal(getNextSlideIndex(0, 3), 1);
  assert.equal(getNextSlideIndex(1, 3), 2);
  assert.equal(getNextSlideIndex(2, 3), 2);
  assert.equal(getPrevSlideIndex(2, 3), 1);
  assert.equal(getPrevSlideIndex(1, 3), 0);
  assert.equal(getPrevSlideIndex(0, 3), 0);
});

test('classifyStageClick and resolveStageClickAction route stage clicks accurately', () => {
  assert.equal(classifyStageClick(0, 1000), 'prev');
  assert.equal(classifyStageClick(150, 1000), 'prev');
  assert.equal(classifyStageClick(151, 1000), 'next');
  assert.equal(classifyStageClick(800, 1000), 'next');
  assert.equal(resolveStageClickAction(800, 1000, 0, 3), 'next');
  assert.equal(resolveStageClickAction(800, 1000, 1, 3), 'next');
  assert.equal(resolveStageClickAction(100, 1000, 1, 3), 'prev');
  assert.equal(resolveStageClickAction(800, 1000, 2, 3), 'prev');
  assert.equal(resolveStageClickAction(100, 1000, 2, 3), 'prev');
});

test('shouldRunSalesTechMorph triggers only on forward Slide 1 to Slide 2 with motion enabled', () => {
  assert.equal(shouldRunSalesTechMorph(1, 2, false), true);
  assert.equal(shouldRunSalesTechMorph(1, 2, true), false);
  assert.equal(shouldRunSalesTechMorph(0, 1, false), false);
  assert.equal(shouldRunSalesTechMorph(2, 1, false), false);
});

test('isPointerInHudZone triggers strictly within the bottom 60px band', () => {
  assert.equal(isPointerInHudZone(839, 900), false);
  assert.equal(isPointerInHudZone(840, 900), true);
  assert.equal(isPointerInHudZone(899, 900), true);
  assert.equal(isPointerInHudZone(901, 900), false);
});

test('formatSlideCounter formats zero-indexed slide progress cleanly for 3+ slides', () => {
  assert.equal(formatSlideCounter(0, 3), '00 / 02');
  assert.equal(formatSlideCounter(1, 3), '01 / 02');
  assert.equal(formatSlideCounter(2, 3), '02 / 02');
  assert.equal(formatSlideCounter(2, 4), '02 / 03');
});

test('resolveKeyboardAction maps presentation hotkeys accurately', () => {
  assert.equal(resolveKeyboardAction(' '), 'next');
  assert.equal(resolveKeyboardAction('ArrowRight'), 'next');
  assert.equal(resolveKeyboardAction('Enter'), 'next');
  assert.equal(resolveKeyboardAction('ArrowLeft'), 'prev');
  assert.equal(resolveKeyboardAction('Backspace'), 'prev');
  assert.equal(resolveKeyboardAction('r'), 'replay');
  assert.equal(resolveKeyboardAction('R'), 'replay');
  assert.equal(resolveKeyboardAction('f'), 'fullscreen');
  assert.equal(resolveKeyboardAction('F'), 'fullscreen');
  assert.equal(resolveKeyboardAction('Escape'), null);
});

test('parseInitialSlideFromSearch supports autostart and explicit slide index', () => {
  assert.equal(parseInitialSlideFromSearch('', 3), 0);
  assert.equal(parseInitialSlideFromSearch('?autostart=1', 3), 1);
  assert.equal(parseInitialSlideFromSearch('?slide=2', 3), 2);
  assert.equal(parseInitialSlideFromSearch('?slide=99', 3), 2);
  assert.equal(parseInitialSlideFromSearch('?slide=abc', 3), 0);
});
