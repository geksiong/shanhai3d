import test from 'node:test';
import assert from 'node:assert/strict';
import {
  advanceDayNightPhase,
  DAY_NIGHT_CYCLE_SECONDS,
  evaluateDayNightLighting,
  formatCycleClock,
  getDayPeriod,
  getPhaseFromWallClock,
  parseDayNightPhaseOverride,
  resolveInitialDayNightPhase,
  syncOrAdvanceDayNightPhase,
} from './dayNightCycle';
import {
  computeWaterAudioLevels,
  DEFAULT_EXPLORER_PITCH,
  MAX_EXPLORER_PITCH,
  MIN_EXPLORER_PITCH,
  stepExplorerPitch,
} from './ambientProximity';

test('day/night cycle advances at exactly 1 hour (3600s) per full cycle', () => {
  assert.equal(DAY_NIGHT_CYCLE_SECONDS, 3600);
  const afterQuarter = advanceDayNightPhase(0, 900);
  assert.ok(Math.abs(afterQuarter - 0.25) < 1e-6);

  const afterHalf = advanceDayNightPhase(0, 1800);
  assert.ok(Math.abs(afterHalf - 0.5) < 1e-6);

  const afterFullHour = advanceDayNightPhase(0.38, 3600);
  assert.ok(Math.abs(afterFullHour - 0.38) < 1e-6);

  assert.equal(formatCycleClock(0.0), '00:00');
  assert.equal(formatCycleClock(0.25), '06:00');
  assert.equal(formatCycleClock(0.5), '12:00');
  assert.equal(formatCycleClock(0.75), '18:00');
});

test('day/night cycle aligns directly to the minutes of the real-world hour', () => {
  const atTopOfHour = new Date(2026, 5, 1, 14, 0, 0, 0);
  const atQuarterPast = new Date(2026, 5, 1, 14, 15, 0, 0);
  const atHalfPast = new Date(2026, 5, 1, 14, 30, 0, 0);
  const atQuarterTo = new Date(2026, 5, 1, 14, 45, 0, 0);
  const atMinute59Sec30 = new Date(2026, 5, 1, 14, 59, 30, 0);

  assert.equal(getPhaseFromWallClock(atTopOfHour), 0);
  assert.equal(formatCycleClock(getPhaseFromWallClock(atTopOfHour)), '00:00');
  assert.equal(getDayPeriod(getPhaseFromWallClock(atTopOfHour)), 'night');

  assert.equal(getPhaseFromWallClock(atQuarterPast), 0.25);
  assert.equal(formatCycleClock(getPhaseFromWallClock(atQuarterPast)), '06:00');
  assert.equal(getDayPeriod(getPhaseFromWallClock(atQuarterPast)), 'dawn');

  assert.equal(getPhaseFromWallClock(atHalfPast), 0.5);
  assert.equal(formatCycleClock(getPhaseFromWallClock(atHalfPast)), '12:00');
  assert.equal(getDayPeriod(getPhaseFromWallClock(atHalfPast)), 'day');

  assert.equal(getPhaseFromWallClock(atQuarterTo), 0.75);
  assert.equal(formatCycleClock(getPhaseFromWallClock(atQuarterTo)), '18:00');
  assert.equal(getDayPeriod(getPhaseFromWallClock(atQuarterTo)), 'dusk');

  assert.ok(Math.abs(getPhaseFromWallClock(atMinute59Sec30) - 3570 / 3600) < 1e-6);
  assert.equal(formatCycleClock(getPhaseFromWallClock(atMinute59Sec30)), '23:48');

  // Without URL override, initial & running phases lock to wall-clock minutes (when unpaused)
  assert.equal(parseDayNightPhaseOverride(''), null);
  assert.ok(Math.abs(resolveInitialDayNightPhase('', atQuarterTo) - 0.75) < 1e-6);
  assert.ok(
    Math.abs(syncOrAdvanceDayNightPhase(0.1, 1.0, false, false, atHalfPast) - 0.5) < 1e-6,
  );
  // While paused, phase freezes cleanly; once unpaused it re-syncs to current minute
  assert.ok(
    Math.abs(syncOrAdvanceDayNightPhase(0.1, 5.0, false, true, atHalfPast) - 0.1) < 1e-6,
  );
  // With URL override, phase advances deterministically by dtSec
  assert.ok(
    Math.abs(syncOrAdvanceDayNightPhase(0.25, 900, true, false, atTopOfHour) - 0.5) < 1e-6,
  );
});

test('day/night periods, stars, moon, and lighting stay smooth and legible across all 24 hours', () => {
  assert.equal(getDayPeriod(0.0), 'night');
  assert.equal(getDayPeriod(0.25), 'dawn');
  assert.equal(getDayPeriod(0.5), 'day');
  assert.equal(getDayPeriod(0.75), 'dusk');

  const noon = evaluateDayNightLighting(0.5);
  assert.ok(noon.dayFactor > 0.95);
  assert.equal(noon.starOpacity, 0);
  assert.ok(noon.keyLightIntensity > 1.4);
  assert.ok(
    noon.fogColor.b >= 0.85 && noon.fogColor.b >= noon.fogColor.r,
    'Daytime horizon fog should stay crisp cool celadon without yellowing',
  );
  assert.ok(
    noon.keyLightColor.b >= 0.9,
    'Daytime sunlight should remain clean neutral daylight without yellow wash',
  );

  const midnight = evaluateDayNightLighting(0.0);
  assert.ok(midnight.nightFactor > 0.95);
  assert.ok(midnight.starOpacity > 0.75, 'Stars must shine brightly at midnight');
  assert.ok(midnight.lanternIntensity > 1.5, 'Traveler lantern should warm up at night');
  assert.ok(midnight.keyLightIntensity >= 0.45, 'Moonlight should keep terrain legible');

  // Verify query override parser
  assert.ok(Math.abs(resolveInitialDayNightPhase('?timePhase=0.04') - 0.04) < 1e-6);
  assert.ok(Math.abs(resolveInitialDayNightPhase('?hour=18') - 0.75) < 1e-6);
  assert.ok(Math.abs(resolveInitialDayNightPhase('?minute=15') - 0.25) < 1e-6);
  assert.ok(Math.abs(resolveInitialDayNightPhase('?min=45') - 0.75) < 1e-6);
});

test('look up and look down keyboard pitch controls clamp smoothly between sky and ground', () => {
  let pitch = DEFAULT_EXPLORER_PITCH;
  for (let i = 0; i < 40; i++) {
    pitch = stepExplorerPitch(pitch, 1, 0.04); // Look Up
  }
  assert.equal(pitch, MIN_EXPLORER_PITCH);
  assert.ok(pitch < -0.5, 'Looking up should tilt gaze high into the sky');

  for (let i = 0; i < 60; i++) {
    pitch = stepExplorerPitch(pitch, -1, 0.04); // Look Down
  }
  assert.equal(pitch, MAX_EXPLORER_PITCH);
});

test('spatial sea and river audio proximity attenuates naturally with distance', () => {
  // Directly on Yellow River (-6.8, -16.8) -> strong river sound
  const onYellowRiver = computeWaterAudioLevels(-6.8, -16.8, 'foot');
  assert.ok(
    onYellowRiver.riverGain > 0.85,
    `Expected strong river gain on Yellow River, got ${onYellowRiver.riverGain}`,
  );

  // High central Mount Taishi (0, 0) -> far from oceans, gentle/silent sea
  const inland = computeWaterAudioLevels(0, 0, 'foot');
  assert.ok(inland.seaGain < 0.2, `Expected quiet sea deep inland, got ${inland.seaGain}`);

  // Sailing in the Southern Sea (10, 52) -> full sea surf audio
  const atSea = computeWaterAudioLevels(10, 52, 'boat');
  assert.equal(atSea.seaGain, 1);

  // Near southern shoreline (6, 39) -> clearly audible approaching ocean surf
  const nearCoast = computeWaterAudioLevels(6, 39, 'foot');
  assert.ok(
    nearCoast.seaGain > 0.35,
    `Expected audible approaching sea near coast, got ${nearCoast.seaGain}`,
  );
});
