import test from 'node:test';
import assert from 'node:assert/strict';
import {
  advanceFootprintSteps,
  createFootprintStepTracker,
  FOOTPRINT_LATERAL_OFFSET,
  FOOTPRINT_LENGTH,
  FOOTPRINT_STEP_DISTANCE,
  FOOTPRINT_WIDTH,
  MAX_FOOTPRINTS,
} from './footprintTrail';

import { TRAVELER_MODEL_SCALE } from './travelerModel';

test('footprint dimensions and stride spacing match the scaled traveler stature and leg stance', () => {
  assert.ok(
    FOOTPRINT_WIDTH >= 0.24 && FOOTPRINT_WIDTH <= 0.34,
    `Expected compact scaled footprint width (0.24..0.34), got ${FOOTPRINT_WIDTH}`,
  );
  assert.ok(
    FOOTPRINT_LENGTH >= 0.46 && FOOTPRINT_LENGTH <= 0.62,
    `Expected compact scaled footprint length (0.46..0.62), got ${FOOTPRINT_LENGTH}`,
  );
  assert.ok(
    FOOTPRINT_STEP_DISTANCE <= 0.4,
    `Expected close scaled step spacing <= 0.4, got ${FOOTPRINT_STEP_DISTANCE}`,
  );
  // Traveler legs sit at x = ±0.14 * TRAVELER_MODEL_SCALE; keep lateral track offset aligned
  const expectedStance = 0.14 * TRAVELER_MODEL_SCALE;
  assert.ok(
    Math.abs(FOOTPRINT_LATERAL_OFFSET - expectedStance) <= 0.015,
    `Expected lateral offset near scaled traveler leg stance (${expectedStance.toFixed(3)}), got ${FOOTPRINT_LATERAL_OFFSET}`,
  );
  assert.ok(MAX_FOOTPRINTS >= 80, 'Pool size should hold a generous dense trail');
});

test('advanceFootprintSteps emits evenly spaced alternating left/right stamps across slow and fast steps', () => {
  const tracker = createFootprintStepTracker();
  const stamps = [];

  // Simulate walking 5 world units in small substeps
  let z = 0;
  for (let i = 0; i < 20; i++) {
    const nextZ = z + 0.25;
    stamps.push(...advanceFootprintSteps(tracker, 0, z, 0, nextZ, 0));
    z = nextZ;
  }

  assert.ok(stamps.length >= 7, `Expected >= 7 close footprints over 5u, got ${stamps.length}`);

  for (let i = 1; i < stamps.length; i++) {
    const dist = Math.hypot(stamps[i].x - stamps[i - 1].x, stamps[i].z - stamps[i - 1].z);
    assert.ok(
      Math.abs(dist - FOOTPRINT_STEP_DISTANCE) < 1e-4,
      `Expected exact step spacing ${FOOTPRINT_STEP_DISTANCE}, got ${dist}`,
    );
    assert.notEqual(
      stamps[i].isLeft,
      stamps[i - 1].isLeft,
      'Consecutive footprints must alternate left and right',
    );
  }
});

test('advanceFootprintSteps never skips footsteps during high-speed sprint segments', () => {
  const tracker = createFootprintStepTracker();
  // Single fast sprint segment covering 2.4 world units
  const stamps = advanceFootprintSteps(tracker, 0, 0, 0, 2.4, 0);
  assert.ok(stamps.length >= 3, `Expected >= 3 stamps along 2.4u sprint segment, got ${stamps.length}`);

  for (let i = 1; i < stamps.length; i++) {
    const dist = stamps[i].z - stamps[i - 1].z;
    assert.ok(
      Math.abs(dist - FOOTPRINT_STEP_DISTANCE) < 1e-4,
      `Sprint stamps should remain evenly spaced at ${FOOTPRINT_STEP_DISTANCE}, got ${dist}`,
    );
  }
});
