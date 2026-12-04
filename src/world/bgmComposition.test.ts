import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_BGM_PREFERENCES,
  evaluateBgmZone,
  getAllBgmThemes,
  getBgmThemeSpec,
  midiToHz,
  normalizeBgmPreferences,
  type BgmRegionId,
} from './bgmComposition';

test('evaluateBgmZone identifies Central Highlands at origin with zero exoticness', () => {
  const zone = evaluateBgmZone(0, 0);
  assert.equal(zone.primaryRegion, 'central');
  assert.equal(zone.centralMix, 1);
  assert.equal(zone.exoticness, 0);
  assert.equal(zone.theme.leadInstrument, 'guqin');
});

test('evaluateBgmZone maps inner continent cardinal realms to regional Chinese folk themes', () => {
  const innerWest = evaluateBgmZone(-30, -3); // Mount Kunlun
  assert.equal(innerWest.primaryRegion, 'inner_west');
  assert.equal(innerWest.centralMix, 0);
  assert.equal(innerWest.exoticness, 0);

  const innerSouth = evaluateBgmZone(0, 26); // Mount Qingqiu
  assert.equal(innerSouth.primaryRegion, 'inner_south');
  assert.equal(innerSouth.exoticness, 0);

  const innerEast = evaluateBgmZone(25, 14); // Fei coastal hills
  assert.equal(innerEast.primaryRegion, 'inner_east');
  assert.equal(innerEast.exoticness, 0);

  const innerNorth = evaluateBgmZone(-2, -28); // Mount Zhong
  assert.equal(innerNorth.primaryRegion, 'inner_north');
  assert.equal(innerNorth.exoticness, 0);
});

test('evaluateBgmZone smoothly increases exoticness across Four Seas toward outer realms', () => {
  const innerRim = evaluateBgmZone(36, 0);
  const fourSeasMid = evaluateBgmZone(50, 0);
  const outerRim = evaluateBgmZone(66, 0);

  assert.equal(innerRim.exoticness, 0);
  assert.ok(fourSeasMid.exoticness > 0.4 && fourSeasMid.exoticness < 0.6);
  assert.equal(outerRim.exoticness, 1);

  assert.equal(evaluateBgmZone(-64, -18).primaryRegion, 'outer_west'); // Mount Buzhou
  assert.equal(evaluateBgmZone(3, 66).primaryRegion, 'outer_south'); // Feathered Folk
  assert.equal(evaluateBgmZone(66, 10).primaryRegion, 'outer_east'); // Fusang
  assert.equal(evaluateBgmZone(-2, -66).primaryRegion, 'outer_north'); // Mount Youdu
});

test('directionWeights always normalize cleanly to 1.0', () => {
  const samples: Array<[number, number]> = [
    [0, 0],
    [18, 12],
    [-35, 22],
    [-46, -48],
    [50, -43],
  ];
  for (const [x, z] of samples) {
    const zone = evaluateBgmZone(x, z);
    const sum =
      zone.directionWeights.west +
      zone.directionWeights.south +
      zone.directionWeights.east +
      zone.directionWeights.north;
    assert.ok(Math.abs(sum - 1) < 1e-6, `Expected weight sum 1 at (${x}, ${z}), got ${sum}`);
  }
});

test('all 9 regional themes have distinct identities, valid scales, and 16-step patterns', () => {
  const themes = getAllBgmThemes();
  assert.equal(themes.length, 9);

  const expectedIds: BgmRegionId[] = [
    'central',
    'inner_west',
    'inner_south',
    'inner_east',
    'inner_north',
    'outer_west',
    'outer_south',
    'outer_east',
    'outer_north',
  ];
  for (const id of expectedIds) {
    const theme = getBgmThemeSpec(id);
    assert.equal(theme.id, id);
    assert.ok(theme.bpm >= 55 && theme.bpm <= 110);
    assert.ok(theme.scaleIntervals.length >= 5);
    assert.equal(theme.melodyPattern.length, 16);
    assert.equal(theme.counterPattern.length, 16);
    assert.equal(theme.percussionPattern.length, 16);
  }

  // Distinct lead instruments across the 9 regions
  const instruments = new Set(themes.map((t) => t.leadInstrument));
  assert.equal(instruments.size, 9);
});

test('midiToHz converts A4 (69) to 440Hz and normalizes BGM preferences safely', () => {
  assert.ok(Math.abs(midiToHz(69) - 440) < 1e-6);

  assert.deepEqual(normalizeBgmPreferences(undefined), DEFAULT_BGM_PREFERENCES);
  assert.deepEqual(normalizeBgmPreferences({ enabled: false, volume: 1.5 }), {
    enabled: false,
    volume: 1,
  });
  assert.deepEqual(normalizeBgmPreferences({ enabled: true, volume: -0.4 }), {
    enabled: true,
    volume: 0,
  });
  assert.deepEqual(normalizeBgmPreferences({ volume: Number.NaN }), {
    enabled: DEFAULT_BGM_PREFERENCES.enabled,
    volume: DEFAULT_BGM_PREFERENCES.volume,
  });
});
