import { getTerrainHeight } from './terrainMath';
import { DEITY_SPIRIT_IDS } from '../data/classicTaxonomy';
import type { EntityCategory, PlacementMode, TravelerVehicle } from '../types/atlas';

/**
 * Playable circular boundary beyond the outer continents and solitary far-sea peaks
 * (compass ring sits near r = 124; all 172 entities including Kui at 7,000 li and Great Abyss sit inside r <= 122).
 */
export const WORLD_EDGE_RADIUS = 128.0;

/**
 * Scenic open highland vantage on the southern Inner Continent ridge where:
 * - Terrain is verified dry land (h = 1.80)
 * - All surrounding landmarks start > CRYSTAL_REVEAL_START_DIST away (floating crystals visible on frame 1)
 * - Mount Qingqiu (0, 26), Fenghuang (14, 25), and Paoxiao (4, 9) are a short walk away,
 *   and the Southern Sea coastline lies straight ahead to the south.
 */
export const EXPLORER_SPAWN = {
  x: 6.0,
  z: 19.0,
  /** Initial facing yaw (radians, 0 = +Z South toward Qingqiu, Fenghuang & Southern Sea) */
  yaw: 0.15,
} as const;

/** Distances (world units) controlling crystal visibility and crystal <-> 3D model transformation */
export const CRYSTAL_VISIBLE_FADE_START_DIST = 26.0;
export const CRYSTAL_VISIBLE_MAX_DIST = 34.0;
export const CRYSTAL_REVEAL_START_DIST = 8.6;
export const CRYSTAL_REVEAL_FULL_DIST = 5.2;
export const EXPLORER_INSPECT_DIST = 6.8;

/** Shoreline hysteresis thresholds around sea level (y = 0.0) to prevent flickering at beaches */
export const WATER_ENTER_HEIGHT = 0.06;
export const WATER_EXIT_HEIGHT = 0.24;

export const WALK_SPEED = 3.8;
export const SPRINT_SPEED = 9.0;
export const BOAT_SPEED = 12.5;
export const BOAT_SPRINT_SPEED = 22.0;
export const REVERSE_SPEED_FACTOR = 0.72;
export const TURN_SPEED = 2.05; // rad/s (~117 deg/sec)

/** Physical collision footprint radii (world units) scaled for the 0.56x traveler and boat */
export const TRAVELER_FOOT_RADIUS = 0.30;
export const TRAVELER_BOAT_RADIUS = 0.60;

export interface ExplorerObstacle {
  id: string;
  x: number;
  z: number;
  radius: number;
}

export interface ExplorerSimState {
  x: number;
  z: number;
  vx: number;
  vz: number;
  yaw: number;
  cameraYaw: number;
  vehicle: TravelerVehicle;
  boatBlend: number;
  walkPhase: number;
  hitWorldEdge: boolean;
  collidedObstacleId: string | null;
}

export interface ExplorerMoveInput {
  /** +1 move forward (Up / W), -1 move backward (Down / S) */
  forward: number;
  /** +1 rotate left (Left / A), -1 rotate right (Right / D) */
  turn: number;
  sprint: boolean;
  /** Current camera yaw (may also be orbited by mouse drag) */
  cameraYaw: number;
}

export interface MonumentScaleSpec {
  sculptureScale: number;
  pedestalScale: number;
}

const GRAND_LANDMARK_OR_TITAN_IDS: ReadonlySet<string> = new Set([
  'mount-kunlun',
  'mount-buzhou',
  'mount-zhong',
  'mount-beiji-tiangui',
  'penglai-isle',
  'mount-cangwu',
  'fusang-tree',
  'jianmu-tree',
  'ruomu-tree',
  'xunmu-tree',
  'denglin-grove',
  'fengmu-maple',
  'guilin-cassias',
  'xing-tian',
  'zhulong',
  'xiangliu',
  'kua-fu',
  'xiaoyang-giant',
  'country-of-giants',
  'ba-snake',
  'yinglong',
  'gong-gong',
  'chi-you',
  'huangdi',
  'yandi-shennong',
  'dijun',
  'zhuanxu',
  'shaohao',
  'xiwangmu',
  'nuwa',
  'ao-turtle',
  'peng-kun',
  'giant-sea-bream',
  'giant-sea-crab',
  'mount-taihua',
  'mount-dongting',
  'mount-kuaiji',
  'emperor-yao',
  'zuochi',
  'shuhai',
  'qiangliang',
  'mount-taishan',
  'mount-min',
  'emperor-ku',
  'emperor-shun',
  'chongli',
  'yuguo',
  'bulinghuyu',
  'yanzi',
  'houtu',
  'changcheng',
]);

/**
 * Returns tiered sculpture & pedestal scale multipliers so cosmic mountains, sacred trees,
 * and titans tower heroically while everyday beasts, birds, fish, and nested companions
 * sit at balanced, immersive human-adjacent proportions.
 */
export function getMonumentScaleSpec(
  entityId: string,
  category: EntityCategory,
  placementMode: PlacementMode,
): MonumentScaleSpec {
  const isGrand = GRAND_LANDMARK_OR_TITAN_IDS.has(entityId);
  const isDeityOrLand = category === 'location' || DEITY_SPIRIT_IDS.has(entityId);

  if (placementMode === 'nested') {
    if (isGrand) return { sculptureScale: 0.68, pedestalScale: 0.70 };
    if (isDeityOrLand) return { sculptureScale: 0.58, pedestalScale: 0.64 };
    return { sculptureScale: 0.48, pedestalScale: 0.58 };
  }

  if (placementMode === 'sea') {
    if (isGrand || category === 'water') {
      return { sculptureScale: 0.84, pedestalScale: 0.78 };
    }
    return { sculptureScale: 0.62, pedestalScale: 0.64 };
  }

  if (placementMode === 'waterway') {
    return { sculptureScale: 0.75, pedestalScale: 0.75 };
  }

  if (isGrand) return { sculptureScale: 0.90, pedestalScale: 0.84 };
  if (isDeityOrLand) return { sculptureScale: 0.72, pedestalScale: 0.72 };
  return { sculptureScale: 0.56, pedestalScale: 0.62 };
}

/**
 * Returns the solid horizontal collision radius matching each monument's scaled stone plinth or sea medallion.
 */
export function getEntityCollisionRadius(
  placementMode: PlacementMode,
  isHub: boolean,
  entityId?: string,
  category: EntityCategory = 'location',
): number {
  const pedestalScale = entityId
    ? getMonumentScaleSpec(entityId, category, placementMode).pedestalScale
    : placementMode === 'nested'
      ? 0.64
      : 0.76;

  if (placementMode === 'sea') return 2.45 * pedestalScale;
  if (placementMode === 'waterway') return 1.05;
  if (placementMode === 'nested') return 1.45 * pedestalScale;
  return (isHub ? 2.30 : 1.92) * pedestalScale;
}

export function getTravelerCollisionRadius(boatBlend: number): number {
  const t = Math.max(0, Math.min(1, boatBlend));
  return TRAVELER_FOOT_RADIUS * (1 - t) + TRAVELER_BOAT_RADIUS * t;
}

export interface PedestalGroundingSpec {
  baseY: number;
  edgeDrop: number;
  foundationTopRadius: number;
  foundationBottomRadius: number;
  foundationHeight: number;
  foundationCenterY: number;
  showShadowDisc: boolean;
}

/**
 * Samples surrounding terrain heights around a pedestal's footprint so that:
 * - Mountaintop pedestals bed gently into the summit crown instead of teetering on a tip,
 * - The tapered octagonal stone foundation extends well below the lowest perimeter point,
 * - Flat horizontal contact shadows are suppressed on steep peaks where they would jut into midair.
 */
export function computePedestalGroundingSpec(
  x: number,
  z: number,
  pedestalScale: number,
  isNested = false,
  isHub = false,
): PedestalGroundingSpec {
  const centerH = getTerrainHeight(x, z);
  const sampleRadius = (isNested ? 1.28 : isHub ? 2.05 : 1.72) * pedestalScale;

  let minH = centerH;
  let maxH = centerH;
  let sumH = 0;
  let count = 0;

  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const h = getTerrainHeight(x + Math.cos(a) * sampleRadius, z + Math.sin(a) * sampleRadius);
    if (h < minH) minH = h;
    if (h > maxH) maxH = h;
    sumH += h;
    count++;
  }
  for (let i = 0; i < 4; i++) {
    const a = ((i + 0.5) / 4) * Math.PI * 2;
    const r = sampleRadius * 0.55;
    const h = getTerrainHeight(x + Math.cos(a) * r, z + Math.sin(a) * r);
    if (h < minH) minH = h;
    if (h > maxH) maxH = h;
    sumH += h;
    count++;
  }

  const avgH = sumH / count;
  const seatOffset = Math.min(0.30, Math.max(0, centerH - avgH) * 0.35);
  const uphillLift = Math.min(0.24, Math.max(0, maxH - centerH) * 0.22);
  const baseY = Math.max(0.15, centerH - seatOffset + uphillLift);

  const edgeDrop = Math.max(0.25, baseY - minH);
  const foundationTopY = (isNested ? 0.26 : isHub ? 0.20 : 0.36) * pedestalScale;
  const foundationBottomY = -(edgeDrop + 0.72);
  const foundationHeight = foundationTopY - foundationBottomY;
  const foundationCenterY = (foundationTopY + foundationBottomY) * 0.5;
  const foundationTopRadius = (isNested ? 1.14 : isHub ? 1.92 : 1.50) * pedestalScale;
  const slopeFlare = Math.min(1.15, Math.max(0, edgeDrop - 0.32) * 0.40);
  const foundationBottomRadius =
    (isNested ? 1.38 : isHub ? 2.18 : 1.84) * pedestalScale + slopeFlare;

  return {
    baseY,
    edgeDrop,
    foundationTopRadius,
    foundationBottomRadius,
    foundationHeight,
    foundationCenterY,
    showShadowDisc: edgeDrop < 0.42,
  };
}

export function createInitialExplorerState(): ExplorerSimState {
  const h = getTerrainHeight(EXPLORER_SPAWN.x, EXPLORER_SPAWN.z);
  const startsOnWater = h < WATER_ENTER_HEIGHT;
  return {
    x: EXPLORER_SPAWN.x,
    z: EXPLORER_SPAWN.z,
    vx: 0,
    vz: 0,
    yaw: EXPLORER_SPAWN.yaw,
    cameraYaw: EXPLORER_SPAWN.yaw + Math.PI,
    vehicle: startsOnWater ? 'boat' : 'foot',
    boatBlend: startsOnWater ? 1 : 0,
    walkPhase: 0,
    hitWorldEdge: false,
    collidedObstacleId: null,
  };
}

/**
 * Clamps world coordinates strictly inside the circular edge of the world.
 * Allows smooth tangential gliding along the rim without crossing WORLD_EDGE_RADIUS.
 */
export function clampToWorldEdge(
  x: number,
  z: number,
  maxRadius = WORLD_EDGE_RADIUS,
): { x: number; z: number; hitEdge: boolean; distFromCenter: number } {
  const r = Math.hypot(x, z);
  if (r <= maxRadius) {
    return { x, z, hitEdge: r >= maxRadius - 0.12, distFromCenter: r };
  }
  const scale = maxRadius / r;
  return {
    x: x * scale,
    z: z * scale,
    hitEdge: true,
    distFromCenter: maxRadius,
  };
}

/**
 * Resolves circle-vs-circle solid collisions against active 3D monuments so the traveler
 * cannot walk or sail through models, sliding smoothly around the pedestal perimeter instead.
 */
export function resolveObstacleCollisions(
  x: number,
  z: number,
  vx: number,
  vz: number,
  travelerRadius: number,
  obstacles: readonly ExplorerObstacle[],
): { x: number; z: number; vx: number; vz: number; collidedId: string | null } {
  let cx = x;
  let cz = z;
  let nvx = vx;
  let nvz = vz;
  let collidedId: string | null = null;

  if (obstacles.length === 0) {
    return { x: cx, z: cz, vx: nvx, vz: nvz, collidedId };
  }

  for (let pass = 0; pass < 2; pass++) {
    let anyHit = false;
    for (let i = 0; i < obstacles.length; i++) {
      const obs = obstacles[i];
      const dx = cx - obs.x;
      const dz = cz - obs.z;
      const minDist = obs.radius + travelerRadius;
      const distSq = dx * dx + dz * dz;
      if (distSq < minDist * minDist) {
        const dist = Math.sqrt(distSq);
        const nx = dist > 1e-5 ? dx / dist : 0;
        const nz = dist > 1e-5 ? dz / dist : 1;
        cx = obs.x + nx * minDist;
        cz = obs.z + nz * minDist;

        const into = nvx * nx + nvz * nz;
        if (into < 0) {
          nvx -= nx * into;
          nvz -= nz * into;
        }
        collidedId = obs.id;
        anyHit = true;
      }
    }
    if (!anyHit) break;
  }

  return { x: cx, z: cz, vx: nvx, vz: nvz, collidedId };
}

/**
 * Determines whether the traveler should be on foot or automatically aboard their boat
 * using terrain elevation with shoreline hysteresis.
 */
export function resolveTravelerVehicle(
  terrainHeight: number,
  currentVehicle: TravelerVehicle,
): TravelerVehicle {
  if (currentVehicle === 'foot') {
    return terrainHeight < WATER_ENTER_HEIGHT ? 'boat' : 'foot';
  }
  return terrainHeight > WATER_EXIT_HEIGHT ? 'foot' : 'boat';
}

/**
 * Convenience helper for checking raw water presence at a world coordinate.
 */
export function isWaterAt(x: number, z: number): boolean {
  return getTerrainHeight(x, z) < WATER_ENTER_HEIGHT;
}

/**
 * Computes the vertical resting height of the traveler (or boat hull) at (x, z).
 */
export function getExplorerSurfaceY(
  x: number,
  z: number,
  boatBlend: number,
  waveTime = 0,
): number {
  const landY = Math.max(0.05, getTerrainHeight(x, z));
  const waveY = 0.04 + Math.sin(waveTime * 2.3 + x * 0.18 + z * 0.14) * 0.04;
  return landY * (1 - boatBlend) + waveY * boatBlend;
}

/**
 * Shortest angular interpolation between two angles in radians.
 */
export function lerpAngle(current: number, target: number, alpha: number): number {
  let diff = ((target - current + Math.PI) % (Math.PI * 2)) - Math.PI;
  if (diff < -Math.PI) diff += Math.PI * 2;
  return current + diff * alpha;
}

/**
 * Advances third-person traveler kinematics by dt seconds (clamped <= 0.05s):
 * - Left / Right rotates camera heading and traveler orientation smoothly
 * - Up / Down moves forward and backward along the current heading
 * - Solid circle-obstacle resolution prevents walking or sailing through 3D models
 * - Automatic land <-> boat transition and strict circular world-edge clamping
 */
export function stepExplorerState(
  state: ExplorerSimState,
  input: ExplorerMoveInput,
  rawDt: number,
  obstacles: readonly ExplorerObstacle[] = [],
): ExplorerSimState {
  const dt = Math.min(0.05, Math.max(0.001, rawDt));

  // Rotate camera & heading smoothly with Left (+1) / Right (-1)
  const turnInput = Math.max(-1, Math.min(1, input.turn));
  const nextCameraYaw = input.cameraYaw + turnInput * TURN_SPEED * dt;

  // Forward vector on XZ plane: camera sits at (+sin(cameraYaw), +cos(cameraYaw)) behind player
  const fwdX = -Math.sin(nextCameraYaw);
  const fwdZ = -Math.cos(nextCameraYaw);
  const headingYaw = Math.atan2(fwdX, fwdZ);

  const forwardInput = Math.max(-1, Math.min(1, input.forward));
  const isBoat = state.vehicle === 'boat';
  const baseMaxSpeed = isBoat
    ? input.sprint
      ? BOAT_SPRINT_SPEED
      : BOAT_SPEED
    : input.sprint
      ? SPRINT_SPEED
      : WALK_SPEED;
  const maxSpeed = forwardInput < 0 ? baseMaxSpeed * REVERSE_SPEED_FACTOR : baseMaxSpeed;

  const targetVx = fwdX * forwardInput * maxSpeed;
  const targetVz = fwdZ * forwardInput * maxSpeed;

  // Slightly silkier momentum on water, snappier footing on land
  const accelRate = isBoat ? 5.5 : 11.5;
  const blend = 1 - Math.exp(-accelRate * dt);
  let vx = state.vx + (targetVx - state.vx) * blend;
  let vz = state.vz + (targetVz - state.vz) * blend;

  if (Math.abs(forwardInput) < 1e-4 && Math.hypot(vx, vz) < 0.05) {
    vx = 0;
    vz = 0;
  }

  const rawNextX = state.x + vx * dt;
  const rawNextZ = state.z + vz * dt;

  // Solid 3D monument collision resolution before final world-edge clamp
  const travelerRadius = getTravelerCollisionRadius(state.boatBlend);
  const resolved = resolveObstacleCollisions(
    rawNextX,
    rawNextZ,
    vx,
    vz,
    travelerRadius,
    obstacles,
  );
  vx = resolved.vx;
  vz = resolved.vz;

  const clamped = clampToWorldEdge(resolved.x, resolved.z, WORLD_EDGE_RADIUS);

  // If pushing into the world edge, zero out the outward radial velocity component
  if (clamped.hitEdge && clamped.distFromCenter > 0.01) {
    const nx = clamped.x / clamped.distFromCenter;
    const nz = clamped.z / clamped.distFromCenter;
    const outward = vx * nx + vz * nz;
    if (outward > 0) {
      vx -= nx * outward;
      vz -= nz * outward;
    }
  }

  const movedDx = clamped.x - state.x;
  const movedDz = clamped.z - state.z;
  const movedDist = Math.hypot(movedDx, movedDz);
  const terrainH = getTerrainHeight(clamped.x, clamped.z);
  const nextVehicle = resolveTravelerVehicle(terrainH, state.vehicle);
  const targetBoatBlend = nextVehicle === 'boat' ? 1 : 0;
  const boatBlend =
    state.boatBlend + (targetBoatBlend - state.boatBlend) * (1 - Math.exp(-7.5 * dt));

  // Rotate traveler smoothly to face camera heading whenever turning or moving forward/backward
  let yaw = state.yaw;
  if (Math.abs(turnInput) > 0.01 || Math.abs(forwardInput) > 0.01) {
    const alignRate = Math.abs(turnInput) > 0.01 ? 14.0 : nextVehicle === 'boat' ? 7.5 : 12.0;
    yaw = lerpAngle(yaw, headingYaw, 1 - Math.exp(-alignRate * dt));
  }

  // Advance walk cycle forward when walking ahead, reverse smoothly when backing up
  const moveSign = movedDx * fwdX + movedDz * fwdZ >= 0 ? 1 : -1;
  const walkPhase =
    nextVehicle === 'foot' ? state.walkPhase + movedDist * 3.6 * moveSign : state.walkPhase;

  return {
    x: clamped.x,
    z: clamped.z,
    vx,
    vz,
    yaw,
    cameraYaw: nextCameraYaw,
    vehicle: nextVehicle,
    boatBlend,
    walkPhase,
    hitWorldEdge: clamped.hitEdge,
    collidedObstacleId: resolved.collidedId,
  };
}

/**
 * Smoothstep crystal-to-model morph target in [0, 1] based on horizontal distance:
 * - >= CRYSTAL_REVEAL_START_DIST -> 0 (small floating crystal)
 * - <= CRYSTAL_REVEAL_FULL_DIST -> 1 (full 3D sculpture & pedestal)
 */
export function computeCrystalRevealTarget(
  distance: number,
  startDist = CRYSTAL_REVEAL_START_DIST,
  fullDist = CRYSTAL_REVEAL_FULL_DIST,
): number {
  if (distance >= startDist) return 0;
  if (distance <= fullDist) return 1;
  const t = (startDist - distance) / (startDist - fullDist);
  return t * t * (3 - 2 * t);
}

/**
 * Smoothstep distance visibility factor in [0, 1] for distant floating crystals:
 * - <= CRYSTAL_VISIBLE_FADE_START_DIST -> 1 (full crystal size)
 * - >= CRYSTAL_VISIBLE_MAX_DIST -> 0 (hidden beyond horizon threshold)
 */
export function computeCrystalDistanceVisibility(
  distance: number,
  fadeStart = CRYSTAL_VISIBLE_FADE_START_DIST,
  maxDist = CRYSTAL_VISIBLE_MAX_DIST,
): number {
  if (distance <= fadeStart) return 1;
  if (distance >= maxDist) return 0;
  const t = (maxDist - distance) / (maxDist - fadeStart);
  return t * t * (3 - 2 * t);
}

/**
 * Ensures the 3rd-person camera sightline clears any intermediate bluff or ridge
 * between the traveler and the camera position.
 */
export function resolveExplorerCameraY(
  travelerX: number,
  travelerZ: number,
  camX: number,
  camZ: number,
  lookY: number,
  baseCamY: number,
): number {
  let requiredY = baseCamY;
  const sampleFractions = [0.35, 0.55, 0.78, 1.0];
  for (let i = 0; i < sampleFractions.length; i++) {
    const t = sampleFractions[i];
    const sx = travelerX + (camX - travelerX) * t;
    const sz = travelerZ + (camZ - travelerZ) * t;
    const terrainH = getTerrainHeight(sx, sz);
    const clearanceY = terrainH + 0.75;
    if (clearanceY > lookY) {
      const neededCamY = lookY + (clearanceY - lookY) / t;
      if (neededCamY > requiredY) {
        requiredY = neededCamY;
      }
    }
  }
  return Math.min(lookY + 12.0, requiredY);
}

/**
 * Projects a world coordinate (x, z) onto a circular minimap of given pixel size.
 */
export function projectWorldToMinimap(
  worldX: number,
  worldZ: number,
  mapSizePx: number,
  maxRadius = WORLD_EDGE_RADIUS,
  paddingPx = 10,
): { mx: number; my: number } {
  const center = mapSizePx * 0.5;
  const usableRadius = Math.max(8, center - paddingPx);
  const scale = usableRadius / maxRadius;
  return {
    mx: center + worldX * scale,
    my: center + worldZ * scale,
  };
}
