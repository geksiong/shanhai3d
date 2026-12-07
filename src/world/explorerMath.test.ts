import test from 'node:test';
import assert from 'node:assert/strict';
import { SHAN_HAI_ENTITIES } from '../data/expansionRegistry';
import { getTerrainHeight } from './terrainMath';
import {
  clampToWorldEdge,
  computeCrystalDistanceVisibility,
  computeCrystalRevealTarget,
  computePedestalGroundingSpec,
  createInitialExplorerState,
  CRYSTAL_REVEAL_FULL_DIST,
  CRYSTAL_REVEAL_START_DIST,
  CRYSTAL_VISIBLE_FADE_START_DIST,
  CRYSTAL_VISIBLE_MAX_DIST,
  EXPLORER_SPAWN,
  type ExplorerObstacle,
  type ExplorerSimState,
  getEntityCollisionRadius,
  getMonumentScaleSpec,
  getTravelerCollisionRadius,
  isWaterAt,
  projectWorldToMinimap,
  resolveExplorerCameraY,
  resolveObstacleCollisions,
  resolveTravelerVehicle,
  stepExplorerState,
  TRAVELER_BOAT_RADIUS,
  TRAVELER_FOOT_RADIUS,
  WALK_SPEED,
  WORLD_EDGE_RADIUS,
} from './explorerMath';
import { TRAVELER_MODEL_SCALE } from './travelerModel';

test('explorer spawns on dry land with all nearby entities starting as floating crystals', () => {
  const initial = createInitialExplorerState();
  const spawnH = getTerrainHeight(initial.x, initial.z);
  assert.ok(spawnH > 0.35, `Expected dry land at spawn, got height=${spawnH.toFixed(2)}`);
  assert.equal(initial.vehicle, 'foot');
  assert.equal(initial.hitWorldEdge, false);
  assert.ok(Math.hypot(initial.x, initial.z) < WORLD_EDGE_RADIUS - 10);

  let minDist = Infinity;
  for (const e of SHAN_HAI_ENTITIES) {
    if (e.placementMode === 'nested') continue;
    const d = Math.hypot(e.coordinates.x - EXPLORER_SPAWN.x, e.coordinates.z - EXPLORER_SPAWN.z);
    if (d < minDist) minDist = d;
  }
  assert.ok(
    minDist > CRYSTAL_REVEAL_START_DIST,
    `Expected nearest entity at spawn (${minDist.toFixed(2)}) to be > ${CRYSTAL_REVEAL_START_DIST} so landmarks start as crystals`,
  );
});

test('all 220 Shan Hai Jing entities sit strictly inside WORLD_EDGE_RADIUS', () => {
  for (const entity of SHAN_HAI_ENTITIES) {
    const r = Math.hypot(entity.coordinates.x, entity.coordinates.z);
    assert.ok(
      r <= WORLD_EDGE_RADIUS - 2,
      `Entity ${entity.id} at r=${r.toFixed(2)} exceeds reachable world edge ${WORLD_EDGE_RADIUS}`,
    );
  }
});

test('left/right keys rotate camera & traveler heading, and up/down moves forward and back', () => {
  let sim = createInitialExplorerState();
  const startCamYaw = sim.cameraYaw;

  // Turn left (+1)
  for (let i = 0; i < 15; i++) {
    sim = stepExplorerState(sim, { forward: 0, turn: 1, sprint: false, cameraYaw: sim.cameraYaw }, 0.04);
  }
  assert.ok(sim.cameraYaw > startCamYaw + 0.9, 'Turning left should increase cameraYaw');

  // Turn right (-1) back past starting heading
  const afterLeftYaw = sim.cameraYaw;
  for (let i = 0; i < 30; i++) {
    sim = stepExplorerState(sim, { forward: 0, turn: -1, sprint: false, cameraYaw: sim.cameraYaw }, 0.04);
  }
  assert.ok(sim.cameraYaw < afterLeftYaw - 1.8, 'Turning right should decrease cameraYaw');

  // Move forward (+1) along current heading
  const beforeFwd = { x: sim.x, z: sim.z };
  const fwdX = -Math.sin(sim.cameraYaw);
  const fwdZ = -Math.cos(sim.cameraYaw);
  for (let i = 0; i < 20; i++) {
    sim = stepExplorerState(sim, { forward: 1, turn: 0, sprint: false, cameraYaw: sim.cameraYaw }, 0.04);
  }
  const fwdDot = (sim.x - beforeFwd.x) * fwdX + (sim.z - beforeFwd.z) * fwdZ;
  assert.ok(fwdDot > 2.5, `Expected forward progress > 2.5, got ${fwdDot.toFixed(2)}`);

  // Move backward (-1) along opposite heading without flipping cameraYaw
  const beforeBack = { x: sim.x, z: sim.z, camYaw: sim.cameraYaw };
  for (let i = 0; i < 25; i++) {
    sim = stepExplorerState(sim, { forward: -1, turn: 0, sprint: false, cameraYaw: sim.cameraYaw }, 0.04);
  }
  const backDot = (sim.x - beforeBack.x) * fwdX + (sim.z - beforeBack.z) * fwdZ;
  assert.ok(backDot < -1.5, `Expected backward movement < -1.5, got ${backDot.toFixed(2)}`);
  assert.equal(sim.cameraYaw, beforeBack.camYaw, 'Moving backward should keep camera heading steady');
});

test('solid model collision prevents walking through monuments while allowing smooth sliding', () => {
  const obstacle: ExplorerObstacle = {
    id: 'xuan-gui',
    x: 6.0,
    z: 27.0,
    radius: getEntityCollisionRadius('world', false),
  };
  const travelerRadius = getTravelerCollisionRadius(0);
  const minAllowed = obstacle.radius + travelerRadius;

  // Direct test of resolveObstacleCollisions
  const pushed = resolveObstacleCollisions(6.0, 26.5, 0, 10, travelerRadius, [obstacle]);
  assert.equal(pushed.collidedId, 'xuan-gui');
  assert.ok(
    Math.hypot(pushed.x - obstacle.x, pushed.z - obstacle.z) >= minAllowed - 1e-5,
    'Traveler must be pushed outside obstacle radius',
  );
  assert.ok(pushed.vz <= 1e-5, 'Inward radial velocity component must be cancelled');

  // Sprint straight into the monument for 120 ticks facing +Z (cameraYaw = Math.PI)
  let sim: ExplorerSimState = {
    ...createInitialExplorerState(),
    x: 6.0,
    z: 21.0,
    yaw: 0,
    cameraYaw: Math.PI,
  };
  for (let i = 0; i < 120; i++) {
    sim = stepExplorerState(
      sim,
      { forward: 1, turn: 0, sprint: true, cameraYaw: sim.cameraYaw },
      0.04,
      [obstacle],
    );
  }
  const finalDist = Math.hypot(sim.x - obstacle.x, sim.z - obstacle.z);
  assert.ok(
    finalDist >= minAllowed - 1e-4,
    `Traveler clipped into monument: dist=${finalDist.toFixed(3)} < min=${minAllowed.toFixed(3)}`,
  );
  assert.ok(sim.z < obstacle.z, 'Traveler must stop on the near side instead of tunneling through');
  assert.equal(sim.collidedObstacleId, 'xuan-gui');
});

test('clampToWorldEdge and stepExplorerState strictly prevent crossing the world edge', () => {
  const clamped = clampToWorldEdge(120, 45, WORLD_EDGE_RADIUS);
  assert.equal(clamped.hitEdge, true);
  assert.ok(Math.hypot(clamped.x, clamped.z) <= WORLD_EDGE_RADIUS + 1e-6);

  // Face East (+X -> cameraYaw = -Math.PI/2) and sprint straight outward from near the eastern edge
  let sim: ExplorerSimState = {
    ...createInitialExplorerState(),
    x: WORLD_EDGE_RADIUS - 1.5,
    z: 0,
    yaw: Math.PI / 2,
    cameraYaw: -Math.PI / 2,
    vehicle: 'boat',
    boatBlend: 1,
  };
  for (let i = 0; i < 120; i++) {
    sim = stepExplorerState(
      sim,
      { forward: 1, turn: 0, sprint: true, cameraYaw: sim.cameraYaw },
      0.04,
    );
  }
  const finalR = Math.hypot(sim.x, sim.z);
  assert.ok(finalR <= WORLD_EDGE_RADIUS + 1e-6, `Traveler escaped world edge: r=${finalR}`);
  assert.equal(sim.hitWorldEdge, true);
});

test('traveler automatically switches to boat in the Four Seas and back to foot on dry land', () => {
  assert.equal(isWaterAt(50, 0), true);
  assert.equal(isWaterAt(58, 0), true);
  assert.equal(isWaterAt(0, 0), false);

  assert.equal(resolveTravelerVehicle(-0.5, 'foot'), 'boat');
  assert.equal(resolveTravelerVehicle(0.15, 'boat'), 'boat');
  assert.equal(resolveTravelerVehicle(0.45, 'boat'), 'foot');
  assert.equal(resolveTravelerVehicle(0.15, 'foot'), 'foot');

  // Walk straight South from spawn into the Southern Sea until boarding the boat
  let sim = createInitialExplorerState();
  let boardedBoat = false;
  for (let i = 0; i < 180; i++) {
    sim = stepExplorerState(
      sim,
      { forward: 1, turn: 0, sprint: true, cameraYaw: sim.cameraYaw },
      0.04,
    );
    if (sim.vehicle === 'boat') {
      boardedBoat = true;
      break;
    }
  }
  assert.equal(boardedBoat, true, 'Expected traveler to automatically board boat upon reaching sea');
});

test('computeCrystalRevealTarget morphs smoothly from floating crystal (0) to full model (1)', () => {
  assert.equal(computeCrystalRevealTarget(CRYSTAL_REVEAL_START_DIST + 5), 0);
  assert.equal(computeCrystalRevealTarget(CRYSTAL_REVEAL_START_DIST), 0);
  assert.equal(computeCrystalRevealTarget(CRYSTAL_REVEAL_FULL_DIST), 1);
  assert.equal(computeCrystalRevealTarget(2.0), 1);

  const midDist = (CRYSTAL_REVEAL_START_DIST + CRYSTAL_REVEAL_FULL_DIST) * 0.5;
  const midReveal = computeCrystalRevealTarget(midDist);
  assert.ok(midReveal > 0.45 && midReveal < 0.55, `Expected ~0.5 at midpoint, got ${midReveal}`);
});

test('computeCrystalDistanceVisibility hides floating crystals cleanly beyond max visibility distance', () => {
  assert.equal(computeCrystalDistanceVisibility(CRYSTAL_REVEAL_START_DIST), 1);
  assert.equal(computeCrystalDistanceVisibility(CRYSTAL_VISIBLE_FADE_START_DIST), 1);
  assert.equal(computeCrystalDistanceVisibility(CRYSTAL_VISIBLE_MAX_DIST), 0);
  assert.equal(computeCrystalDistanceVisibility(CRYSTAL_VISIBLE_MAX_DIST + 20), 0);

  const midDist = (CRYSTAL_VISIBLE_FADE_START_DIST + CRYSTAL_VISIBLE_MAX_DIST) * 0.5;
  const midVis = computeCrystalDistanceVisibility(midDist);
  assert.ok(midVis > 0.45 && midVis < 0.55, `Expected ~0.5 fade at midpoint, got ${midVis}`);

  assert.ok(TRAVELER_MODEL_SCALE <= 0.6, `Expected compact traveler scale <= 0.6, got ${TRAVELER_MODEL_SCALE}`);
  assert.ok(TRAVELER_FOOT_RADIUS <= 0.35 && TRAVELER_BOAT_RADIUS <= 0.7);
  assert.ok(WALK_SPEED <= 4.2, `Expected calm unhurried walking speed <= 4.2, got ${WALK_SPEED}`);

  // Coastal bluff sightline clearance check just offshore of the southern cliff
  const resolvedY = resolveExplorerCameraY(10.01, 40.76, 9.08, 34.7, 1.54, 2.8);
  const midCliffH = getTerrainHeight(9.5, 37.5);
  assert.ok(
    resolvedY > midCliffH + 0.6,
    `Expected camera Y (${resolvedY.toFixed(2)}) to clear intermediate coastal bluff (${midCliffH.toFixed(2)})`,
  );
});

test('projectWorldToMinimap maps origin to center and world edge to inner ring', () => {
  const center = projectWorldToMinimap(0, 0, 180, WORLD_EDGE_RADIUS, 10);
  assert.equal(center.mx, 90);
  assert.equal(center.my, 90);

  const eastEdge = projectWorldToMinimap(WORLD_EDGE_RADIUS, 0, 180, WORLD_EDGE_RADIUS, 10);
  assert.equal(eastEdge.mx, 170);
  assert.equal(eastEdge.my, 90);
});

test('getMonumentScaleSpec and collision radii follow tiered world, nested, and sea scales', () => {
  const kunlun = getMonumentScaleSpec('mount-kunlun', 'location', 'world');
  const dijiang = getMonumentScaleSpec('dijiang', 'creature', 'world');
  const xuanGui = getMonumentScaleSpec('xuan-gui', 'creature', 'world');

  assert.ok(kunlun.sculptureScale > dijiang.sculptureScale, 'Cosmic mountains should tower over deities');
  assert.ok(dijiang.sculptureScale > xuanGui.sculptureScale, 'Deities should scale larger than everyday beasts');
  assert.ok(xuanGui.sculptureScale <= 0.6 && xuanGui.pedestalScale <= 0.65);

  const guanguanNested = getMonumentScaleSpec('guanguan', 'creature', 'nested');
  assert.ok(guanguanNested.sculptureScale < xuanGui.sculptureScale, 'Nested companions should be more compact than world beasts');

  const easternSea = getMonumentScaleSpec('eastern-sea', 'water', 'sea');
  const chiruSea = getMonumentScaleSpec('chiru', 'creature', 'sea');
  assert.ok(easternSea.sculptureScale > chiruSea.sculptureScale, 'Great sea realms should exceed minor sea creatures');

  const compactRadius = getEntityCollisionRadius('world', false, 'xuan-gui', 'creature');
  const grandHubRadius = getEntityCollisionRadius('world', true, 'mount-kunlun', 'location');
  const nestedRadius = getEntityCollisionRadius('nested', false, 'guanguan', 'creature');
  assert.ok(nestedRadius < compactRadius && compactRadius < grandHubRadius);
});

test('computePedestalGroundingSpec anchors mountaintop and hillside plinths below lowest perimeter terrain', () => {
  // Mount Kunlun (-30, -3) and Mount Taiqi (-38.5, -12.5) sit on steep high peaks
  for (const [id, x, z, isNested, isHub] of [
    ['mount-kunlun', -30, -3, false, true],
    ['mount-taiqi', -38.5, -12.5, false, true],
    ['kaiming', -35, -19, false, false],
    ['jiao', -29.31, -15.11, true, false],
  ] as const) {
    const spec = getMonumentScaleSpec(id, 'location', isNested ? 'nested' : 'world');
    const g = computePedestalGroundingSpec(x, z, spec.pedestalScale, isNested, isHub);
    const foundationBottomWorldY = g.baseY + (g.foundationCenterY - g.foundationHeight * 0.5);
    const sampleR = (isNested ? 1.28 : isHub ? 2.05 : 1.72) * spec.pedestalScale;

    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const edgeH = getTerrainHeight(x + Math.cos(a) * sampleR, z + Math.sin(a) * sampleR);
      assert.ok(
        foundationBottomWorldY <= edgeH - 0.5,
        `${id} foundation bottom (${foundationBottomWorldY.toFixed(2)}) must sit well below perimeter terrain (${edgeH.toFixed(2)})`,
      );
    }
    if (g.edgeDrop >= 0.42) {
      assert.equal(g.showShadowDisc, false, `${id} should suppress flat floating shadowDisc on steep peak`);
    }
  }
});

