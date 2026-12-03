import assert from 'node:assert/strict';
import test from 'node:test';
import { ALL_ATLAS_ENTITIES } from '../data/expansionRegistry';
import {
  computeModelFraming,
  computeZoomStep,
  getMediaSlides,
  resolveSwipeDelta,
  stepSlideIndex,
} from './mediaCarousel';

test('getMediaSlides returns 3D Model + Illustration for illustrated entities and 3D Model only otherwise', () => {
  const fox = ALL_ATLAS_ENTITIES.find((e) => e.id === 'nine-tailed-fox');
  const xingTian = ALL_ATLAS_ENTITIES.find((e) => e.id === 'xing-tian');
  assert.ok(fox && xingTian);

  const foxSlides = getMediaSlides(fox, false);
  assert.equal(foxSlides.length, 2);
  assert.equal(foxSlides[0].kind, 'model');
  assert.equal(foxSlides[1].kind, 'illustration');

  // If image fails to load, gracefully collapses to single 3D Model slide
  assert.equal(getMediaSlides(fox, true).length, 1);

  const xingTianSlides = getMediaSlides(xingTian, false);
  assert.equal(xingTianSlides.length, 1);
  assert.equal(xingTianSlides[0].kind, 'model');
});

test('stepSlideIndex wraps cleanly and guards single-slide carousels', () => {
  assert.equal(stepSlideIndex(0, 1, 2), 1);
  assert.equal(stepSlideIndex(1, 1, 2), 0);
  assert.equal(stepSlideIndex(0, -1, 2), 1);
  assert.equal(stepSlideIndex(0, 1, 1), 0);
});

test('resolveSwipeDelta distinguishes intentional horizontal swipes from taps and vertical scrolls', () => {
  assert.equal(resolveSwipeDelta(-64, 8), 1);
  assert.equal(resolveSwipeDelta(64, -10), -1);
  assert.equal(resolveSwipeDelta(-20, 4), 0);
  assert.equal(resolveSwipeDelta(-45, 70), 0);
});

test('computeModelFraming and computeZoomStep produce valid bounded studio distances', () => {
  const tall = computeModelFraming({ x: 2.2, y: 4.5, z: 2.2 }, 2.1, 38);
  assert.ok(tall.minDistance < tall.defaultDistance && tall.defaultDistance < tall.maxDistance);
  assert.ok(tall.cameraOffset[1] > tall.targetY);

  const zoomedIn = computeZoomStep(tall.defaultDistance, 0.78, tall.minDistance, tall.maxDistance);
  assert.ok(zoomedIn < tall.defaultDistance && zoomedIn >= tall.minDistance);

  const clampedMin = computeZoomStep(tall.minDistance, 0.5, tall.minDistance, tall.maxDistance);
  assert.equal(clampedMin, tall.minDistance);

  const clampedMax = computeZoomStep(tall.maxDistance, 1.8, tall.minDistance, tall.maxDistance);
  assert.equal(clampedMax, tall.maxDistance);
});
