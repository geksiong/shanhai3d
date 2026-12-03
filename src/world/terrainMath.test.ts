import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeNestedSatelliteCoords,
  getEntityCameraPreset,
  getHubDiveCameraPreset,
  getRealmCameraPreset,
  getTerrainColor,
  getTerrainHeight,
  getUncarvedTerrainHeight,
} from './terrainMath';
import { getInlandSeaInfluence, INLAND_SEA_BASINS, RIVER_HYDROLOGY_SPECS, sampleRiverCenterline } from './hydrology';
import {
  ALL_ATLAS_ENTITIES,
  ENTITY_BY_ID,
  HUB_CHILDREN_MAP,
} from '../data/expansionRegistry';

test('Mount Kunlun peak is the tallest western massif above sea level', () => {
  const kunlunHeight = getTerrainHeight(-30, -3);
  const oceanHeight = getTerrainHeight(86, 86);
  assert.ok(kunlunHeight > 8.5, `Expected Kunlun height > 8.5, got ${kunlunHeight}`);
  assert.ok(oceanHeight <= -2.0, `Expected outer ocean <= -2.0, got ${oceanHeight}`);
});

test('atlas registry contains 68 entries across Core (40), Waters (13), and Nested Realms (15)', () => {
  assert.equal(ALL_ATLAS_ENTITIES.length, 68);
  const worldEntities = ALL_ATLAS_ENTITIES.filter((e) => e.placementMode === 'world');
  const riverEntities = ALL_ATLAS_ENTITIES.filter((e) => e.placementMode === 'waterway');
  const seaEntities = ALL_ATLAS_ENTITIES.filter((e) => e.placementMode === 'sea');
  const nestedEntities = ALL_ATLAS_ENTITIES.filter((e) => e.placementMode === 'nested');

  assert.equal(worldEntities.length, 40);
  assert.equal(riverEntities.length, 4);
  assert.equal(seaEntities.length, 9); // 4 Four Seas + 2 Outer Horizons + 3 Inland Seas
  assert.equal(nestedEntities.length, 15);
});

test('all 40 core world entities sit on dry land with clean spatial separation', () => {
  const worldEntities = ALL_ATLAS_ENTITIES.filter((e) => e.placementMode === 'world');

  for (const entity of worldEntities) {
    const h = getTerrainHeight(entity.coordinates.x, entity.coordinates.z);
    assert.ok(
      h > 0.6,
      `Entity ${entity.id} at (${entity.coordinates.x}, ${entity.coordinates.z}) is too low (${h.toFixed(2)})`,
    );
  }

  for (let i = 0; i < worldEntities.length; i++) {
    for (let j = i + 1; j < worldEntities.length; j++) {
      const a = worldEntities[i];
      const b = worldEntities[j];
      const dist = Math.hypot(
        a.coordinates.x - b.coordinates.x,
        a.coordinates.z - b.coordinates.z,
      );
      assert.ok(
        dist >= 6.5,
        `Entities ${a.id} and ${b.id} are too close (${dist.toFixed(2)} units)`,
      );
    }
  }
});

test('Inland Seas carve below sea level inside the Inner Continent, while Four Seas separate Inner Continent from Outer Islands', () => {
  // 3 Inland Seas sit inside the Inner Continent (r < 42) and dip below sea level (h < -0.15)
  for (const basin of INLAND_SEA_BASINS) {
    const entity = ENTITY_BY_ID[basin.id];
    assert.ok(entity, `Missing inland sea entity ${basin.id}`);
    const radialDist = Math.hypot(entity.coordinates.x, entity.coordinates.z);
    const h = getTerrainHeight(entity.coordinates.x, entity.coordinates.z);
    assert.ok(radialDist < 42, `Inland sea ${basin.id} must sit inside Inner Continent (${radialDist.toFixed(1)})`);
    assert.ok(h < -0.15, `Inland sea ${basin.id} must carve below sea level (h=${h.toFixed(2)})`);
  }

  // Four Seas markers sit inside the navigable open-water channel (r ~ 48..56)
  for (const seaId of ['eastern-sea', 'southern-sea', 'western-sea', 'northern-sea']) {
    const sea = ENTITY_BY_ID[seaId];
    const radialDist = Math.hypot(sea.coordinates.x, sea.coordinates.z);
    const h = getTerrainHeight(sea.coordinates.x, sea.coordinates.z);
    assert.ok(radialDist >= 48 && radialDist <= 56, `Sea ${seaId} should sit in Four Seas ring (${radialDist.toFixed(1)})`);
    assert.ok(h <= 0.05, `Sea ${seaId} must sit over open water (h=${h.toFixed(2)})`);
  }

  // Overseas & Great Wilderness outer lands physically sit BEYOND the Four Seas ring (r >= 60) on dry island terrain
  const outerIds = [
    'fusang-tree',
    'penglai-isle',
    'country-of-gentlemen',
    'kui',
    'goumang',
    'yinglong',
    'feathered-folk',
    'zhurong',
    'mount-buzhou',
    'xing-tian',
    'mount-youdu',
    'xiangliu',
    'zhulong',
    'land-of-immortals',
    'three-headed-country',
    'yuqiang',
    'yu-the-great',
  ];
  for (const id of outerIds) {
    const e = ENTITY_BY_ID[id];
    const r = Math.hypot(e.coordinates.x, e.coordinates.z);
    const h = getTerrainHeight(e.coordinates.x, e.coordinates.z);
    assert.ok(r >= 60, `Beyond-sea entity ${id} should lie beyond Four Seas (r=${r.toFixed(1)})`);
    assert.ok(h > 1.2, `Beyond-sea island ${id} should rise cleanly above water (h=${h.toFixed(2)})`);
  }
});

test('rivers carve natural valley depressions and terminate at coastlines or inland seas (never extending out into open ocean)', () => {
  for (const spec of RIVER_HYDROLOGY_SPECS) {
    const riverEntity = ENTITY_BY_ID[spec.id];
    assert.ok(riverEntity && riverEntity.riverPath && riverEntity.riverPath.waypoints.length >= 4);

    // Every sampled interior point along a river must lie on land or an inland sea, never protruding into open sea
    const pts = sampleRiverCenterline(spec.waypoints, 12);
    for (const pt of pts) {
      if (pt.t > 0.92) continue; // Allow final 8% estuary taper to meet water's edge
      const uncarved = getUncarvedTerrainHeight(pt.x, pt.z);
      const inland = getInlandSeaInfluence(pt.x, pt.z);
      assert.ok(
        uncarved > -0.05 || inland.insideBasin,
        `River ${spec.id} at t=${pt.t.toFixed(2)} (${pt.x.toFixed(1)}, ${pt.z.toFixed(1)}) crosses open sea (uncarved=${uncarved.toFixed(2)})`,
      );
    }

    // Mid-course riverbed must actually carve lower than uncarved terrain
    const mid = spec.waypoints[Math.floor(spec.waypoints.length / 2)];
    const carved = getTerrainHeight(mid[0], mid[1]);
    const uncarved = getUncarvedTerrainHeight(mid[0], mid[1]);
    assert.ok(
      carved < uncarved - 0.5,
      `River ${spec.id} should carve a real valley at (${mid[0]}, ${mid[1]}): carved=${carved.toFixed(2)}, uncarved=${uncarved.toFixed(2)}`,
    );
  }
});

test('nested satellite coordinates orbit their parent hubs deterministically without overlap', () => {
  const kunlunChildren = HUB_CHILDREN_MAP['mount-kunlun'];
  assert.equal(kunlunChildren?.length, 3);

  const hub = ENTITY_BY_ID['mount-kunlun'];
  for (const child of kunlunChildren) {
    const dist = Math.hypot(
      child.coordinates.x - hub.coordinates.x,
      child.coordinates.z - hub.coordinates.z,
    );
    assert.ok(dist > 4.2 && dist < 5.0, `Expected nested dist ~4.6, got ${dist.toFixed(2)}`);
  }

  const p0 = computeNestedSatelliteCoords({ x: 10, z: 20 }, 0, 3, 4.6);
  const p1 = computeNestedSatelliteCoords({ x: 10, z: 20 }, 1, 3, 4.6);
  const siblingDist = Math.hypot(p0.x - p1.x, p0.z - p1.z);
  assert.ok(siblingDist > 7.5, `Expected 3-way sibling spacing > 7.5, got ${siblingDist.toFixed(2)}`);
});

test('terrain mineral pigment colors stay within valid normalized RGB bounds', () => {
  const samples = [
    [-30, -3],
    [0, 0],
    [29, -7],
    [66, 10],
    [86, 86],
  ];
  for (const [x, z] of samples) {
    const h = getTerrainHeight(x, z);
    const [r, g, b] = getTerrainColor(x, z, h);
    assert.ok(r >= 0 && r <= 1 && g >= 0 && g <= 1 && b >= 0 && b <= 1);
  }
});

test('realm, hub dive, and entity camera presets position camera above target elevation', () => {
  const westCam = getRealmCameraPreset('west');
  assert.ok(westCam.position[1] > westCam.target[1]);

  const hubDive = getHubDiveCameraPreset(ENTITY_BY_ID['mount-kunlun']);
  assert.ok(hubDive.position[1] > hubDive.target[1] + 5);

  for (const sampleId of ['mount-kunlun', 'yellow-river', 'bohai-sea', 'eastern-sea', 'nuwa']) {
    const cam = getEntityCameraPreset(ENTITY_BY_ID[sampleId]);
    assert.ok(
      cam.position[1] > cam.target[1] + 5,
      `Camera preset for ${sampleId} should sit well above target`,
    );
  }
});
