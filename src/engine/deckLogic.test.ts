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
  assert.equal(clampSlideIndex(-2, 2), 0);
  assert.equal(clampSlideIndex(5, 2), 1);
  assert.equal(clampSlideIndex(Number.NaN, 2), 0);
  assert.equal(getNextSlideIndex(0, 2), 1);
  assert.equal(getNextSlideIndex(1, 2), 1);
  assert.equal(getPrevSlideIndex(1, 2), 0);
  assert.equal(getPrevSlideIndex(0, 2), 0);
  assert.equal(getNextSlideIndex(1, 5), 2);
});

test('classifyStageClick treats far-left 15% edge as reverse navigation', () => {
  assert.equal(classifyStageClick(0, 1000), 'prev');
  assert.equal(classifyStageClick(150, 1000), 'prev');
  assert.equal(classifyStageClick(151, 1000), 'next');
  assert.equal(classifyStageClick(800, 1000), 'next');
});

test('isPointerInHudZone triggers strictly within the bottom 60px band', () => {
  assert.equal(isPointerInHudZone(839, 900), false);
  assert.equal(isPointerInHudZone(840, 900), true);
  assert.equal(isPointerInHudZone(899, 900), true);
  assert.equal(isPointerInHudZone(901, 900), false);
});

test('formatSlideCounter formats zero-indexed slide progress cleanly', () => {
  assert.equal(formatSlideCounter(0, 2), '00 / 01');
  assert.equal(formatSlideCounter(1, 2), '01 / 01');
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
  assert.equal(parseInitialSlideFromSearch('', 2), 0);
  assert.equal(parseInitialSlideFromSearch('?autostart=1', 2), 1);
  assert.equal(parseInitialSlideFromSearch('?slide=1', 2), 1);
  assert.equal(parseInitialSlideFromSearch('?slide=99', 2), 1);
  assert.equal(parseInitialSlideFromSearch('?slide=abc', 2), 0);
});
