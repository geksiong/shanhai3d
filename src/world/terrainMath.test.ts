import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeNestedSatelliteCoords,
  getEntityCameraPreset,
  getFilteredAtlasCameraPreset,
  getHubDiveCameraPreset,
  getRealmCameraPreset,
  getTerrainColor,
  getTerrainHeight,
  getUncarvedTerrainHeight,
  WORLD_OVERVIEW_CAMERA,
} from './terrainMath';
import {
  getDistanceToRiver,
  getInlandSeaInfluence,
  getRiverCarveAndBank,
  getShiftingSandsInfluence,
  INLAND_SEA_BASINS,
  RIVER_HYDROLOGY_SPECS,
  RIVER_SPEC_BY_ID,
  sampleRiverCenterline,
  SHIFTING_SANDS_SPEC,
  WEAK_RIVER_SPEC,
} from './hydrology';
import { evaluateBgmZone } from './bgmComposition';
import { buildInstancedLandscapeProps } from './proceduralAssets';
import {
  ALL_ATLAS_ENTITIES,
  ENTITY_BY_ID,
  HUB_CHILDREN_MAP,
} from '../data/expansionRegistry';
import { CANONICAL_SCROLLS, getEntityScrollIds } from '../data/classicTaxonomy';

test('Mount Kunlun peak is the tallest western massif above sea level', () => {
  const kunlunHeight = getTerrainHeight(-30, -3);
  const oceanHeight = getTerrainHeight(106, 106);
  assert.ok(kunlunHeight > 8.5, `Expected Kunlun height > 8.5, got ${kunlunHeight}`);
  assert.ok(oceanHeight <= -2.0, `Expected outer ocean <= -2.0, got ${oceanHeight}`);
});

test('atlas registry contains 364 entries across Core (40), Waters (34), Nested Realms (15), Bestiary & Homelands (40), Eighteen Scrolls (40), Mythic Pantheon (24), Celestial Realms (24), Primordial Wonders (24), Ancient Sagas (24), Heroic Myths (24), Immortal Chronicles (40), Shifting Sands Chronicles (16), and Sacred Mountains (19)', () => {
  assert.equal(ALL_ATLAS_ENTITIES.length, 364);
  assert.equal(
    new Set(ALL_ATLAS_ENTITIES.map((e) => e.id)).size,
    ALL_ATLAS_ENTITIES.length,
    'All atlas entity IDs must be strictly unique',
  );
  const worldEntities = ALL_ATLAS_ENTITIES.filter((e) => e.placementMode === 'world');
  const riverEntities = ALL_ATLAS_ENTITIES.filter((e) => e.placementMode === 'waterway');
  const seaEntities = ALL_ATLAS_ENTITIES.filter((e) => e.placementMode === 'sea');
  const nestedEntities = ALL_ATLAS_ENTITIES.filter((e) => e.placementMode === 'nested');

  assert.equal(worldEntities.length, 212);
  assert.equal(riverEntities.length, 25);
  assert.equal(seaEntities.length, 42); // 4 Four Seas + 2 Outer Horizons + 3 Inland Seas + 33 Sea Creatures/Deities/Peoples
  assert.equal(nestedEntities.length, 85);
});

test('all 212 world entities sit on dry land with clean spatial separation, and all 42 sea entities sit over open water cleanly separated', () => {
  const worldEntities = ALL_ATLAS_ENTITIES.filter((e) => e.placementMode === 'world');
  const seaEntities = ALL_ATLAS_ENTITIES.filter((e) => e.placementMode === 'sea');

  for (const entity of worldEntities) {
    const h = getTerrainHeight(entity.coordinates.x, entity.coordinates.z);
    assert.ok(
      h > 0.6,
      `Entity ${entity.id} at (${entity.coordinates.x}, ${entity.coordinates.z}) is too low (${h.toFixed(2)})`,
    );
  }

  for (const sea of seaEntities) {
    const h = getTerrainHeight(sea.coordinates.x, sea.coordinates.z);
    assert.ok(
      h <= 0.05,
      `Sea entity ${sea.id} at (${sea.coordinates.x}, ${sea.coordinates.z}) must sit over water/depression (h=${h.toFixed(2)})`,
    );
  }

  const surfaceEntities = [...worldEntities, ...seaEntities];
  for (let i = 0; i < surfaceEntities.length; i++) {
    for (let j = i + 1; j < surfaceEntities.length; j++) {
      const a = surfaceEntities[i];
      const b = surfaceEntities[j];
      const dist = Math.hypot(
        a.coordinates.x - b.coordinates.x,
        a.coordinates.z - b.coordinates.z,
      );
      assert.ok(
        dist >= 6.5,
        `Entities ${a.id} (${a.placementMode}) and ${b.id} (${b.placementMode}) are too close (${dist.toFixed(2)} units)`,
      );
    }
  }
});

test('every canonical scroll (1-18) is represented by at least 2 entries in ALL_ATLAS_ENTITIES', () => {
  for (const scroll of CANONICAL_SCROLLS) {
    const matches = ALL_ATLAS_ENTITIES.filter((e) => getEntityScrollIds(e).includes(scroll.id));
    assert.ok(
      matches.length >= 2,
      `Canonical Scroll ${scroll.scrollNumber} (${scroll.nameZh}) should have >= 2 entries, got ${matches.length}`,
    );
  }
});

test('Inland Seas carve below sea level inside the Inner Continent, while enlarged Four Seas separate Inner Continent from Outer Islands', () => {
  // 3 Inland Seas sit inside the Inner Continent (r < 42) and dip below sea level (h < -0.15)
  for (const basin of INLAND_SEA_BASINS) {
    const entity = ENTITY_BY_ID[basin.id];
    assert.ok(entity, `Missing inland sea entity ${basin.id}`);
    const radialDist = Math.hypot(entity.coordinates.x, entity.coordinates.z);
    const h = getTerrainHeight(entity.coordinates.x, entity.coordinates.z);
    assert.ok(radialDist < 42, `Inland sea ${basin.id} must sit inside Inner Continent (${radialDist.toFixed(1)})`);
    assert.ok(h < -0.15, `Inland sea ${basin.id} must carve below sea level (h=${h.toFixed(2)})`);
  }

  // Enlarged Four Seas markers sit inside the wide navigable open-water channel (r ~ 68..80)
  for (const seaId of ['eastern-sea', 'southern-sea', 'western-sea', 'northern-sea']) {
    const sea = ENTITY_BY_ID[seaId];
    const radialDist = Math.hypot(sea.coordinates.x, sea.coordinates.z);
    const h = getTerrainHeight(sea.coordinates.x, sea.coordinates.z);
    assert.ok(radialDist >= 64 && radialDist <= 82, `Sea ${seaId} should sit in enlarged Four Seas ring (${radialDist.toFixed(1)})`);
    assert.ok(h <= 0.05, `Sea ${seaId} must sit over open water (h=${h.toFixed(2)})`);
  }

  // Overseas & Great Wilderness outer lands physically sit BEYOND the enlarged Four Seas ring (r >= 96) on dry island terrain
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
    'mount-ji',
    'mount-luwu',
    'mount-yiwang',
    'white-people-country',
    'linshi-country',
    'mount-beiji-tiangui',
    'mount-gufeng',
    'thunder-marsh',
    'biyi-birds',
    'pierced-chest-country',
    'qigong-country',
    'country-of-women',
    'xunmu-tree',
    'qiongqiong',
    'country-of-giants',
    'yushiqie',
    'xiaoyang-giant',
    'shaman-peng',
    'jiliang',
    'lie-gushe-isle',
    'wang-hai',
    'shebishi',
    'fengmu-maple',
    'huantou',
    'changxi',
    'xiahou-kai',
    'prince-changqin',
    'nuba',
    'chi-you',
    'duguang-plain',
    'yanhuo-country',
    'xuanyuan-country',
    'shaman-xian',
    'nieer-country',
    'mount-cangwu',
    'mount-jishi',
    'huangdi',
    'yandi-shennong',
    'zhuanxu',
    'dijun',
    'houyi',
    'nuchou',
    'yibi-country',
    'houji',
    'jiaojing-country',
    'guilin-cassias',
    'wuchang-country',
    'yanwei',
    'heichi-country',
    'xuangu-country',
    'mount-dongting',
    'zuochi',
    'zhou-rao',
    'bingfeng',
    'zhangfu-country',
    'changgu-country',
    'shenmu-country',
    'emperor-yao',
    'shuhai',
    'qingqiu-country',
    'emperor-ku',
    'chongli',
    'xiaoming-zhuguang',
    'mount-min',
    'guiguo-country',
    'sanshen-country',
    'rouli-country',
    'laomin-country',
    'quanfeng-country',
    'dingling-country',
    'siyou-country',
    'lu-bullfish',
    'fanshe-country',
    'diaoti-country',
    'jiexiong-country',
    'sushen-country',
    'changcheng',
    'qitong',
    'haozhi',
    'busi-tree',
    'houtu',
    'wuqi-country',
    'xiqu',
    'mount-yanzhi',
    'mount-sanwei',
    'xiageng',
    'tianquan',
    'pingpeng',
    'fuxi-bird',
    'kuangniao',
    'mengtu',
    'ehuang',
    'huahuai',
    'lei-civet',
    'shuangshuang',
    'sanzhu-tree',
    'sanmiao-country',
    'yuer',
    'fengbo',
    'shanhui',
    'changshe',
    'mount-wangwu',
    'mount-jieshi',
    'ousi-plain',
    'heyu',
    'xiaoren-country',
    'ditai',
    'zhen-bird',
    'feishe',
    'mount-guanti',
    'mount-yanhuo',
    'mount-niao',
    'daxia',
    'baiyushan',
    'yuezhi',
    'fanye',
    'mount-baisha',
    'sansang',
    'mount-busi',
    'zhongpian',
    'mount-shushu',
    'mount-shewu',
    'mount-changliu',
    'mount-yin',
    'mount-you',
    'mount-chongwu',
    'mount-ling',
    'mount-feng',
    'mount-gui',
    'mount-jiuyi',
    'mount-rongtian',
    'mount-di',
    'mount-daxuan',
  ];
  for (const id of outerIds) {
    const e = ENTITY_BY_ID[id];
    const r = Math.hypot(e.coordinates.x, e.coordinates.z);
    const h = getTerrainHeight(e.coordinates.x, e.coordinates.z);
    assert.ok(r >= 96, `Beyond-sea entity ${id} should lie beyond enlarged Four Seas (r=${r.toFixed(1)})`);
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

    // Every river's mouth must reach coastal sea water, an inland sea basin, or a parent river confluence
    const mouth = pts[pts.length - 1];
    const mouthUncarved = getUncarvedTerrainHeight(mouth.x, mouth.z);
    const mouthInland = getInlandSeaInfluence(mouth.x, mouth.z);
    const isConfluence = Boolean(
      spec.confluenceRiverId && getDistanceToRiver(spec.confluenceRiverId, mouth.x, mouth.z) <= 1.2,
    );
    assert.ok(
      mouthUncarved <= -0.1 || mouthInland.insideBasin || isConfluence,
      `River ${spec.id} mouth at (${mouth.x.toFixed(1)}, ${mouth.z.toFixed(1)}) must reach the sea, inland basin, or parent river (uncarved=${mouthUncarved.toFixed(2)})`,
    );
  }

  // Black River stays across lowland valleys/steppes and never climbs up mountains
  const blackPts = sampleRiverCenterline(RIVER_HYDROLOGY_SPECS.find((r) => r.id === 'black-river')!.waypoints, 10);
  for (const pt of blackPts) {
    const h = getTerrainHeight(pt.x, pt.z);
    const u = getUncarvedTerrainHeight(pt.x, pt.z);
    assert.ok(
      h <= 0.9 && u <= 3.0,
      `Black River at (${pt.x.toFixed(1)}, ${pt.z.toFixed(1)}) should never climb mountains (h=${h.toFixed(2)}, uncarved=${u.toFixed(2)})`,
    );
  }

  // Yellow River empties through Bohai Gulf straight out into the Eastern Sea without a landlock dam
  for (let x = 26; x <= 48; x += 2) {
    const t = (x - 26) / 22;
    const z = -7.6 * (1 - t) + -5.6 * t;
    const h = getTerrainHeight(x, z);
    assert.ok(
      h < -0.15,
      `Bohai Gulf -> Eastern Sea channel at (${x}, ${z.toFixed(1)}) must remain open water (h=${h.toFixed(2)})`,
    );
  }
});

test('nested satellite coordinates orbit their parent hubs deterministically without overlap', () => {
  const kunlunChildren = HUB_CHILDREN_MAP['mount-kunlun'];
  assert.equal(kunlunChildren?.length, 2);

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

test('Shifting Sands issues from Mount Zhong, sweeps west & south past Kunlun, and enters the southwestern sea', () => {
  const zhong = ENTITY_BY_ID['mount-zhong'];
  const kunlun = ENTITY_BY_ID['mount-kunlun'];
  const sandsEntity = ENTITY_BY_ID['shifting-sands'];

  const pts = sampleRiverCenterline(SHIFTING_SANDS_SPEC.waypoints, 6);
  const start = pts[0];
  const end = pts[pts.length - 1];

  assert.ok(
    Math.hypot(start.x - zhong.coordinates.x, start.z - zhong.coordinates.z) < 4.5,
    'Shifting Sands must issue directly from Mount Zhong',
  );
  assert.ok(
    Math.hypot(end.x - sandsEntity.coordinates.x, end.z - sandsEntity.coordinates.z) < 0.2,
    'Shifting Sands must terminate at the shifting-sands sea mouth marker',
  );

  // Mid-western segment passes west of Kunlun over dry golden sand terrain
  let minDistToKunlun = Infinity;
  for (const pt of pts) {
    const dKunlun = Math.hypot(pt.x - kunlun.coordinates.x, pt.z - kunlun.coordinates.z);
    if (dKunlun < minDistToKunlun) minDistToKunlun = dKunlun;

    if (pt.t <= 0.84) {
      const h = getTerrainHeight(pt.x, pt.z);
      assert.ok(
        h > 0.05,
        `Shifting Sands inland course at t=${pt.t.toFixed(2)} (${pt.x.toFixed(1)}, ${pt.z.toFixed(1)}) should sit on dry land (h=${h.toFixed(2)})`,
      );
      const inf = getShiftingSandsInfluence(pt.x, pt.z);
      assert.ok(inf.sandFactor > 0.45, `Expected strong golden sand factor along course`);
      const [r, g, b] = getTerrainColor(pt.x, pt.z, h);
      assert.ok(r > g && g > b, `Expected warm golden sand pigment along course, got [${r}, ${g}, ${b}]`);
    }
  }
  assert.ok(minDistToKunlun < 22, `Expected Shifting Sands to pass Kunlun western marches, minDist=${minDistToKunlun.toFixed(1)}`);
  assert.ok(getTerrainHeight(end.x, end.z) < -0.5, 'Shifting Sands sea mouth must sit over open sea');
});

test('mountains form steep craggy alpine slopes and coastlines have organic bays and headlands', () => {
  const kunlunSummit = getTerrainHeight(-30, -3);
  const kunlunShoulder = getTerrainHeight(-30 + 6.1, -3);
  assert.ok(
    kunlunSummit - kunlunShoulder > 4.2,
    `Expected steep alpine drop off Mount Kunlun summit (${kunlunSummit.toFixed(2)} -> ${kunlunShoulder.toFixed(2)})`,
  );

  // Measure coastline radius across 36 angles where uncarved height crosses sea level
  const coastRadii: number[] = [];
  for (let i = 0; i < 36; i++) {
    const angle = (i / 36) * Math.PI * 2;
    let coastR = 45;
    for (let r = 34; r <= 50; r += 0.25) {
      if (getUncarvedTerrainHeight(Math.cos(angle) * r, Math.sin(angle) * r) < 0) {
        coastR = r;
        break;
      }
    }
    coastRadii.push(coastR);
  }
  const minCoastR = Math.min(...coastRadii);
  const maxCoastR = Math.max(...coastRadii);
  assert.ok(
    maxCoastR - minCoastR > 4.5,
    `Expected organic indented coastline radius variation > 4.5 units, got ${(maxCoastR - minCoastR).toFixed(2)} (${minCoastR.toFixed(1)}..${maxCoastR.toFixed(1)})`,
  );
});

test('altitudinal tree zoning populates distinct lowland, mid-altitude, and alpine biomes', () => {
  const props = buildInstancedLandscapeProps(ALL_ATLAS_ENTITIES, false);
  assert.ok(props.counts.lowland >= 30, `Expected lowland grove trees, got ${props.counts.lowland}`);
  assert.ok(props.counts.mid >= 30, `Expected mid-altitude pines, got ${props.counts.mid}`);
  assert.ok(props.counts.alpine >= 15, `Expected high-altitude alpine firs, got ${props.counts.alpine}`);
  props.dispose();
});

test('getFilteredAtlasCameraPreset focuses shared cardinal realms and falls back to overview for multi-realm sets', () => {
  const southOnly = ALL_ATLAS_ENTITIES.filter((e) => e.realm === 'south');
  assert.deepEqual(
    getFilteredAtlasCameraPreset(southOnly, 'all'),
    getRealmCameraPreset('south'),
  );
  assert.deepEqual(
    getFilteredAtlasCameraPreset(ALL_ATLAS_ENTITIES, 'west'),
    getRealmCameraPreset('west'),
  );
  assert.deepEqual(
    getFilteredAtlasCameraPreset(ALL_ATLAS_ENTITIES, 'all'),
    WORLD_OVERVIEW_CAMERA,
  );
  assert.deepEqual(
    getFilteredAtlasCameraPreset([], 'all'),
    WORLD_OVERVIEW_CAMERA,
  );
});

test('every one of the 364 entities sits cleanly inside its assigned cardinal or central realm', () => {
  for (const entity of ALL_ATLAS_ENTITIES) {
    const { x, z } = entity.coordinates;
    const bgm = evaluateBgmZone(x, z);
    const actualRealm = bgm.primaryRegion === 'central' ? 'central' : bgm.primaryDirection;
    assert.equal(
      actualRealm,
      entity.realm,
      `Entity ${entity.catalogNumber} ${entity.id} (${entity.placementMode}) at (${x}, ${z}) mapped to ${actualRealm} (${bgm.primaryRegion}) instead of ${entity.realm}`,
    );

    if (entity.realm !== 'central') {
      const angDeg = (Math.atan2(z, x) * 180) / Math.PI;
      const mod90 = ((angDeg % 90) + 90) % 90;
      const diagonalMarginDeg = Math.abs(mod90 - 45);
      assert.ok(
        diagonalMarginDeg >= 4.0,
        `Entity ${entity.id} (${entity.realm}) sits too close to cardinal diagonal boundary (${diagonalMarginDeg.toFixed(1)} deg)`,
      );
    }
  }
});

test('all 85 nested satellites sit on dry land clear of riverbeds and neighboring non-parent hubs', () => {
  const worldEntities = ALL_ATLAS_ENTITIES.filter((e) => e.placementMode === 'world');
  const nestedEntities = ALL_ATLAS_ENTITIES.filter((e) => e.placementMode === 'nested');

  for (const nested of nestedEntities) {
    const { x, z } = nested.coordinates;
    const h = getTerrainHeight(x, z);
    assert.ok(h > 0.8, `Nested entity ${nested.id} at (${x}, ${z}) is too low (h=${h.toFixed(2)})`);

    const river = getRiverCarveAndBank(x, z);
    assert.ok(
      river.minDist >= 1.5,
      `Nested entity ${nested.id} sits inside river valley (dist=${river.minDist.toFixed(2)})`,
    );

    for (const otherWorld of worldEntities) {
      if (otherWorld.id === nested.parentHubId) continue;
      const dist = Math.hypot(x - otherWorld.coordinates.x, z - otherWorld.coordinates.z);
      assert.ok(
        dist >= 5.5,
        `Nested entity ${nested.id} too close to non-parent hub ${otherWorld.id} (${dist.toFixed(2)})`,
      );
    }
  }
});

test('outer landmasses break into distinct continental clusters and distant sea-mounts separated by open ocean straits', () => {
  const outerWorld = ALL_ATLAS_ENTITIES.filter(
    (e) => e.placementMode === 'world' && Math.hypot(e.coordinates.x, e.coordinates.z) > 65,
  );
  assert.ok(outerWorld.length >= 40);

  const radii = outerWorld.map((e) => Math.hypot(e.coordinates.x, e.coordinates.z));
  const minR = Math.min(...radii);
  const maxR = Math.max(...radii);
  assert.ok(
    maxR - minR >= 38,
    `Expected broad radial spread (clusters + distant sea-mounts) >= 38 units, got ${(maxR - minR).toFixed(1)} (${minR.toFixed(1)}..${maxR.toFixed(1)})`,
  );

  // Count angular corridors across 36 directions where r=98..148 stays entirely open submerged ocean (non-ring)
  let openOceanCorridors = 0;
  for (let i = 0; i < 36; i++) {
    const ang = (i / 36) * Math.PI * 2;
    let maxH = -Infinity;
    for (let r = 98; r <= 148; r += 3) {
      const h = getTerrainHeight(Math.cos(ang) * r, Math.sin(ang) * r);
      if (h > maxH) maxH = h;
    }
    if (maxH <= -0.2) openOceanCorridors++;
  }
  assert.ok(
    openOceanCorridors >= 4,
    `Expected >= 4 open ocean straits breaking the outer zone instead of a solid ring, got ${openOceanCorridors}`,
  );
});

test('marshes and marsh creatures lie near coastlines on low wetland terrain, and Shifting Sands forms a wide desert stream', () => {
  const greatMarsh = ENTITY_BY_ID['great-marsh'];
  assert.ok(
    Math.hypot(greatMarsh.coordinates.x, greatMarsh.coordinates.z) >= 38,
    'Great Marsh should sit along the northern coastal rim',
  );

  const baSnake = ENTITY_BY_ID['ba-snake'];
  assert.ok(
    Math.hypot(baSnake.coordinates.x, baSnake.coordinates.z) >= 38,
    'Ba Snake should dwell in the southern coastal marshes',
  );

  const thunderMarsh = ENTITY_BY_ID['thunder-marsh'];
  const tmH = getTerrainHeight(thunderMarsh.coordinates.x, thunderMarsh.coordinates.z);
  assert.ok(
    tmH > 1.2 && tmH <= 3.0,
    `Thunder Marsh should sit on low-lying coastal wetland terrain (h=${tmH.toFixed(2)})`,
  );

  const chiru = ENTITY_BY_ID['chiru'];
  const zhubieyu = ENTITY_BY_ID['zhubieyu'];
  assert.ok(
    Math.hypot(chiru.coordinates.x, chiru.coordinates.z) <= 49,
    'Chiru should inhabit southern coastal marsh waters near shore',
  );
  assert.ok(
    Math.hypot(zhubieyu.coordinates.x, zhubieyu.coordinates.z) <= 50,
    'Zhubieyu should inhabit eastern coastal marsh waters near shore',
  );

  assert.ok(
    SHIFTING_SANDS_SPEC.width >= 5.0,
    `Shifting Sands should form a wide desert stream (>= 5.0), got ${SHIFTING_SANDS_SPEC.width}`,
  );
  // Check wide lateral sand coverage 4 units to the side of mid-course Shifting Sands
  const midPt = sampleRiverCenterline(SHIFTING_SANDS_SPEC.waypoints, 4)[16];
  assert.ok(
    getShiftingSandsInfluence(midPt.x + 3.5, midPt.z).sandFactor > 0.25,
    'Expected broad lateral desert sand coverage around Shifting Sands stream',
  );
});

test('relative compass sequences, shared habitats, and mountain directions match Shan Hai Jing source texts', () => {
  // West (X) is negative, East (X) is positive; North (Z) is negative, South (Z) is positive
  const byId = (id: string) => ENTITY_BY_ID[id];

  // Overseas West (Hai Wai Xi Jing): Shaman Xian <- North: Women <- North: Xuanyuan
  assert.ok(byId('country-of-women').coordinates.z < byId('shaman-xian').coordinates.z);
  assert.ok(byId('xuanyuan-country').coordinates.z < byId('country-of-women').coordinates.z);

  // Overseas West: Yibi <- North: Qigong; Longyu <- North: White People
  assert.ok(byId('qigong-country').coordinates.z < byId('yibi-country').coordinates.z);
  assert.ok(byId('white-people-country').coordinates.z < byId('longyu').coordinates.z);

  // Overseas East (Hai Wai Dong Jing): Giants <- North: Shebishi <- North: Gentlemen; Xuangu <- North: Maomin
  assert.ok(byId('shebishi').coordinates.z < byId('country-of-giants').coordinates.z);
  assert.ok(byId('country-of-gentlemen').coordinates.z < byId('shebishi').coordinates.z);
  assert.ok(byId('maomin-country').coordinates.z < byId('xuangu-country').coordinates.z);

  // Overseas South (Hai Wai Nan Jing): Pierced-Chest -> East: Jiaojing; Huantou -> South: Yanhuo
  assert.ok(byId('jiaojing-country').coordinates.x > byId('pierced-chest-country').coordinates.x);
  assert.ok(byId('yanhuo-country').coordinates.z > byId('huantou').coordinates.z);

  // Inner Mountains: Gu east of Mount Zhong; Changyou east of Lili; Tiangou west of Zhang'e & Kunlun
  assert.ok(byId('gu-zhongshan').coordinates.x > byId('mount-zhong').coordinates.x);
  assert.ok(byId('changyou').coordinates.x > byId('lili').coordinates.x);
  assert.ok(byId('tiangou').coordinates.x < byId('zheng').coordinates.x);
  assert.ok(byId('tiangou').coordinates.x < byId('mount-kunlun').coordinates.x);

  // Shared Jade Mountain habitat: Jiao nested under Xiwangmu
  assert.equal(byId('jiao').placementMode, 'nested');
  assert.equal(byId('jiao').parentHubId, 'xiwangmu');

  // Primordial Wonders canonical geography & compass links
  assert.ok(byId('zuochi').coordinates.x < byId('three-headed-country').coordinates.x);
  assert.ok(byId('zhou-rao').coordinates.x > byId('three-headed-country').coordinates.x);
  assert.ok(byId('bingfeng').coordinates.x > byId('shaman-xian').coordinates.x);
  assert.ok(byId('zhangfu-country').coordinates.z > byId('nuchou').coordinates.z);
  assert.ok(byId('shenmu-country').coordinates.x < byId('wuchang-country').coordinates.x);
  assert.ok(
    byId('emperor-yao').coordinates.x > byId('mount-kunlun').coordinates.x &&
      byId('emperor-yao').coordinates.z < byId('mount-kunlun').coordinates.z,
  );
  assert.ok(byId('heichi-country').coordinates.z < byId('shuhai').coordinates.z);
  assert.ok(byId('qingqiu-country').coordinates.z < byId('shuhai').coordinates.z);
  assert.equal(byId('xiang-goddesses').parentHubId, 'mount-dongting');
  assert.equal(byId('migu').parentHubId, 'mount-zhaoyao');
  assert.equal(byId('qiangliang').parentHubId, 'mount-beiji-tiangui');
  assert.equal(byId('xuanniao').parentHubId, 'mount-youdu');

  // Ancient Sagas canonical geography & compass links
  assert.ok(byId('guiguo-country').coordinates.z < byId('erfu-wei').coordinates.z);
  assert.ok(byId('rouli-country').coordinates.x < byId('xiangliu').coordinates.x);
  assert.ok(byId('laomin-country').coordinates.z < byId('maomin-country').coordinates.z);
  assert.ok(
    byId('emperor-ku').coordinates.x > byId('mount-kunlun').coordinates.x &&
      byId('emperor-ku').coordinates.z < byId('mount-kunlun').coordinates.z,
  );
  assert.equal(byId('emperor-shun').parentHubId, 'mount-cangwu');
  assert.equal(byId('xunchi').parentHubId, 'mount-aoan');
  assert.equal(byId('shatang-tree').parentHubId, 'xiwangmu');
  assert.equal(byId('yingshao').parentHubId, 'mount-danxue');

  // Heroic Myths canonical geography & compass links
  assert.ok(byId('fanshe-country').coordinates.x > byId('land-of-immortals').coordinates.x);
  assert.ok(byId('sushen-country').coordinates.z < byId('white-people-country').coordinates.z);
  assert.ok(byId('wuqi-country').coordinates.x > byId('changgu-country').coordinates.x);
  assert.equal(byId('shujun').parentHubId, 'mount-cangwu');
  assert.equal(byId('sunu').parentHubId, 'duguang-plain');
  assert.equal(byId('shengyu').parentHubId, 'xiwangmu');
  assert.equal(byId('menghuai').parentHubId, 'mount-qiaoming');

  // Immortal Chronicles canonical geography & compass links
  assert.ok(byId('sanzhu-tree').coordinates.z < byId('yanhuo-country').coordinates.z);
  assert.ok(byId('sanmiao-country').coordinates.x > byId('sanzhu-tree').coordinates.x);
  assert.ok(byId('ousi-plain').coordinates.x > byId('rouli-country').coordinates.x);
  assert.equal(byId('chishui-nuzi-xian').parentHubId, 'zhulong');
  assert.equal(byId('shuhu').parentHubId, 'mount-yanzhi');
  assert.equal(byId('aoyin').parentHubId, 'mount-sanwei');
  assert.equal(byId('si-rhino').parentHubId, 'mount-cangwu');
  assert.equal(byId('lizhu-bird').parentHubId, 'emperor-yao');
  assert.equal(byId('hanliu').parentHubId, 'zhuanxu');
  assert.equal(byId('taolin-forest').parentHubId, 'denglin-grove');
  assert.equal(byId('zhuyu-herb').parentHubId, 'mount-zhaoyao');

  // Shifting Sands Chronicles canonical geography & shared habitats
  assert.ok(byId('baiyushan').coordinates.x > byId('daxia').coordinates.x);
  assert.equal(byId('nafu').parentHubId, 'mount-guanti');
  assert.equal(byId('songsi').parentHubId, 'mount-guanti');
  // 流沙之东，黑水之西，有朝云之国、司彘之国: Chaoyun & Heshi lie east of Shifting Sands and west of Black River
  assert.ok(
    byId('chaoyun').coordinates.x > -50.8 && byId('chaoyun').coordinates.x < -42.0,
    'Chaoyun should lie east of Shifting Sands and west of Black River',
  );
  assert.ok(
    byId('heshi').coordinates.x > -50.4 && byId('heshi').coordinates.x < -42.2,
    'Heshi should lie east of Shifting Sands and west of Black River',
  );

  // Corrected classical contradictions across Inner Continent & Outer Wilderness
  assert.ok(
    byId('three-azure-birds').coordinates.z < byId('mount-kunlun').coordinates.z &&
      byId('three-azure-birds').coordinates.z > byId('xiwangmu').coordinates.z,
    'Three Azure Birds must sit north of Mount Kunlun and south of Xiwangmu',
  );
  assert.ok(
    byId('si-rhino').coordinates.x > byId('emperor-shun').coordinates.x &&
      byId('si-rhino').coordinates.z > 107,
    'Si Rhino must sit east of Emperor Shun and south of the Xiang River',
  );
  assert.ok(
    byId('taolin-forest').coordinates.z < byId('kua-fu').coordinates.z,
    'Taolin Peach Forest must sit north of Mount Kua Fu',
  );
  assert.equal(byId('one-eyed-country').parentHubId, 'zhulong');
  assert.ok(
    byId('one-eyed-country').coordinates.x < byId('rouli-country').coordinates.x &&
      byId('rouli-country').coordinates.x < byId('xiangliu').coordinates.x,
    'One-Eyed Country must sit west of Rouli Country and Xiangliu',
  );
  assert.ok(
    byId('shuangshuang').coordinates.x < byId('mount-cangwu').coordinates.x &&
      byId('shuangshuang').coordinates.x < -27.2,
    'Shuangshuang must sit strictly west of the Outer Red River',
  );
  assert.ok(
    byId('sanzhu-tree').coordinates.z < byId('yanhuo-country').coordinates.z &&
      Math.abs(byId('yanhuo-country').coordinates.x - byId('sanzhu-tree').coordinates.x) < 4,
    'Yanhuo Country must sit south of Sanzhu Tree and west of Outer Red River mouth',
  );
  assert.equal(byId('jiaochong').realm, 'central');
  assert.equal(byId('jiaochong').parentHubId, 'mount-pingfeng');
  assert.ok(
    byId('jiaochong').coordinates.z < 5.4,
    'Jiaochong on Mount Pingfeng must gaze south toward the Yi-Luo Rivers',
  );

  // Sacred Mountains Pack canonical compass directions & reunited peak habitats
  assert.ok(byId('mount-huaijiang').coordinates.z < byId('mount-kunlun').coordinates.z);
  assert.ok(
    byId('mount-shushu').coordinates.x < byId('mount-guanti').coordinates.x &&
      byId('mount-shushu').coordinates.z < byId('mount-guanti').coordinates.z,
  );
  assert.ok(byId('mount-gucheng').coordinates.x > byId('mount-pingfeng').coordinates.x);
  assert.ok(byId('zhulong').coordinates.x > byId('wuqi-country').coordinates.x);
  assert.ok(byId('emperor-yao').coordinates.z > byId('mount-di').coordinates.z);
  assert.ok(byId('emperor-ku').coordinates.z < byId('mount-di').coordinates.z);

  assert.equal(byId('fuzhu').parentHubId, 'mount-aoan');
  assert.equal(byId('xunchi').parentHubId, 'mount-aoan');
  assert.equal(byId('yingzhao').parentHubId, 'mount-huaijiang');
  assert.equal(byId('erfu-wei').parentHubId, 'mount-shushu');
  assert.equal(byId('shaohao').parentHubId, 'mount-changliu');
  assert.equal(byId('weishi').parentHubId, 'mount-changliu');
  assert.equal(byId('tiangou').parentHubId, 'mount-yin');
  assert.equal(byId('rushou').parentHubId, 'mount-you');
  assert.equal(byId('manman').parentHubId, 'mount-chongwu');
  assert.equal(byId('jufu').parentHubId, 'mount-chongwu');
  assert.equal(byId('gengfu').parentHubId, 'mount-feng');
  assert.equal(byId('yonghe').parentHubId, 'mount-feng');
  assert.equal(byId('lili').parentHubId, 'mount-gui');
  assert.equal(byId('zhu-bird').parentHubId, 'mount-gui');
  assert.equal(byId('huanshu').parentHubId, 'mount-dai');
  assert.equal(byId('qiji').parentHubId, 'mount-dai');
  assert.equal(byId('zhujian').parentHubId, 'mount-shanzhang');
  assert.equal(byId('baiye').parentHubId, 'mount-shanzhang');
});

test('true plains and country plateaus stay flat and walkable while sacred mountains tower above, and Shifting Sands forms a wide western desert', () => {
  const plains = [
    ENTITY_BY_ID['duguang-plain'],
    ENTITY_BY_ID['ousi-plain'],
    ENTITY_BY_ID['xiahou-kai'],
    ENTITY_BY_ID['country-of-gentlemen'],
    ENTITY_BY_ID['denglin-grove'],
  ];

  for (const plain of plains) {
    const { x, z } = plain.coordinates;
    const h = getTerrainHeight(x, z);
    assert.ok(
      h > 1.2 && h <= 2.9,
      `Plain/plateau ${plain.id} should remain calm lowland (h=${h.toFixed(2)})`,
    );
    const localSlope = Math.max(
      Math.abs(h - getTerrainHeight(x + 2.5, z)),
      Math.abs(h - getTerrainHeight(x, z + 2.5)),
    );
    assert.ok(
      localSlope < 0.45,
      `Plain/plateau ${plain.id} should have gentle local relief (slope=${localSlope.toFixed(2)})`,
    );
  }

  // Towering sacred mountains stand dramatically above the surrounding lowlands
  const sacredPeaks = [
    ['mount-kunlun', 12.0],
    ['mount-zhong', 10.5],
    ['mount-buzhou', 9.5],
    ['mount-youdu', 8.0],
    ['mount-taishan', 7.0],
    ['mount-huaijiang', 8.0],
    ['mount-jiuyi', 7.0],
    ['mount-feng', 6.5],
    ['mount-daxuan', 6.0],
    ['mount-yin', 5.0],
  ] as const;
  for (const [id, minElevation] of sacredPeaks) {
    const e = ENTITY_BY_ID[id];
    const h = getTerrainHeight(e.coordinates.x, e.coordinates.z);
    assert.ok(
      h >= minElevation,
      `Sacred peak ${id} should rise prominently above plains (h=${h.toFixed(2)} >= ${minElevation})`,
    );
  }

  // Shifting Sands forms a wide, mostly flat desert expanse across both inner western dunes and outer Great Western Wilderness
  const desertLandmarks = [
    ENTITY_BY_ID['pingpeng'],
    ENTITY_BY_ID['tianquan'],
    ENTITY_BY_ID['xiageng'],
    ENTITY_BY_ID['busi-tree'],
    ENTITY_BY_ID['country-of-women'],
    ENTITY_BY_ID['heshi'],
    ENTITY_BY_ID['chaoyun'],
    ENTITY_BY_ID['daxia'],
    ENTITY_BY_ID['baiyushan'],
    ENTITY_BY_ID['yuezhi'],
    ENTITY_BY_ID['fanye'],
    ENTITY_BY_ID['mount-baisha'],
    ENTITY_BY_ID['sansang'],
  ];
  for (const entry of desertLandmarks) {
    const { x, z } = entry.coordinates;
    const h = getTerrainHeight(x, z);
    const sands = getShiftingSandsInfluence(x, z);
    assert.ok(
      sands.sandFactor > 0.45,
      `Western desert landmark ${entry.id} should lie inside the Shifting Sands expanse (sandFactor=${sands.sandFactor.toFixed(2)})`,
    );
    assert.ok(
      h > 1.2 && h <= 2.95,
      `Flat desert landmark ${entry.id} should rest on broad walkable Shifting Sands floor (h=${h.toFixed(2)})`,
    );
    const [r, g, b] = getTerrainColor(x, z, h);
    assert.ok(
      r > g && g > b,
      `Expected warm golden desert sand pigment at ${entry.id}, got [${r.toFixed(2)}, ${g.toFixed(2)}, ${b.toFixed(2)}]`,
    );
  }

  // Expanded western Shifting Sands desert reaches far west past Black River on dry golden flatlands
  assert.ok(
    getTerrainHeight(-54.0, 6.0) > 1.0 &&
      getShiftingSandsInfluence(-54.0, 6.0).sandFactor > 0.65,
    'Expanded western Shifting Sands desert plain should stay dry & sandy far west of Black River (x=-54)',
  );
  // Shifting Sands flowing stream itself stays on flat desert plains without climbing mountains
  for (const pt of sampleRiverCenterline(SHIFTING_SANDS_SPEC.waypoints, 4)) {
    if (pt.t >= 0.08 && pt.t <= 0.9) {
      const u = getUncarvedTerrainHeight(pt.x, pt.z);
      assert.ok(
        u <= 2.4,
        `Shifting Sands stream at t=${pt.t.toFixed(2)} (${pt.x.toFixed(1)}, ${pt.z.toFixed(1)}) should not climb mountains (u=${u.toFixed(2)})`,
      );
    }
  }
  assert.equal(RIVER_HYDROLOGY_SPECS.length, 24);
  assert.equal(WEAK_RIVER_SPEC.carveDepth, 0);
  const weakRiver = ENTITY_BY_ID['weak-river'];
  assert.ok(
    getTerrainHeight(weakRiver.coordinates.x, weakRiver.coordinates.z) >= 7.0,
    'Weak River Sea of Clouds should encircle Kunlun upper slopes cleanly clear of Black River',
  );
  for (const riverId of ['black-river', 'red-river', 'yellow-river', 'great-river', 'outer-red-river', 'jishi-yellow-river', 'black-river-north', 'sweet-water']) {
    assert.ok(
      RIVER_SPEC_BY_ID[riverId].carveDepth >= 1.9,
      `River ${riverId} should deeply carve its valley channel out of terrain`,
    );
  }

  // Open Western Four Seas strait between inner & outer desert stays deep blue-teal ocean
  const straitX = -56;
  const straitZ = -18;
  const straitH = getTerrainHeight(straitX, straitZ);
  assert.ok(straitH < -0.5, `Western ocean strait should stay submerged (h=${straitH.toFixed(2)})`);
  const [sr, sg, sb] = getTerrainColor(straitX, straitZ, straitH);
  assert.ok(sb >= sr && sg >= sr, `Submerged ocean strait should stay blue-teal, got [${sr.toFixed(2)}, ${sg.toFixed(2)}, ${sb.toFixed(2)}]`);
});


