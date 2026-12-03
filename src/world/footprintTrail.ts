import * as THREE from 'three';
import { getTerrainHeight } from './terrainMath';

interface FootprintSlot {
  mesh: THREE.Mesh;
  mat: THREE.MeshBasicMaterial;
  age: number;
  maxAge: number;
  active: boolean;
}

export interface FootprintStampPoint {
  x: number;
  z: number;
  yaw: number;
  isLeft: boolean;
}

export interface FootprintStepTracker {
  carriedDist: number;
  nextIsLeft: boolean;
}

export interface FootprintTrailHandle {
  group: THREE.Group;
  readonly activeCount: number;
  spawn: (x: number, z: number, yaw: number, isLeft: boolean) => void;
  update: (dtSec: number) => void;
  clear: () => void;
  dispose: () => void;
}

export const MAX_FOOTPRINTS = 96;
export const FOOTPRINT_LIFETIME_SEC = 10.5;
export const FOOTPRINT_WIDTH = 0.5;
export const FOOTPRINT_LENGTH = 0.94;
export const FOOTPRINT_LATERAL_OFFSET = 0.145;
export const FOOTPRINT_STEP_DISTANCE = 0.58;

const _up = new THREE.Vector3(0, 1, 0);
const _normal = new THREE.Vector3();
const _alignQuat = new THREE.Quaternion();
const _yawQuat = new THREE.Quaternion();

export function createFootprintStepTracker(): FootprintStepTracker {
  return {
    carriedDist: FOOTPRINT_STEP_DISTANCE * 0.55,
    nextIsLeft: true,
  };
}

/**
 * Advances the distance-based footprint stride tracker across a movement segment and
 * returns evenly spaced alternating left/right stamp coordinates along the path.
 */
export function advanceFootprintSteps(
  tracker: FootprintStepTracker,
  prevX: number,
  prevZ: number,
  nextX: number,
  nextZ: number,
  yaw: number,
  stepDistance = FOOTPRINT_STEP_DISTANCE,
): FootprintStampPoint[] {
  const dx = nextX - prevX;
  const dz = nextZ - prevZ;
  const segDist = Math.hypot(dx, dz);
  if (segDist < 1e-5 || stepDistance <= 1e-4) {
    return [];
  }

  const stamps: FootprintStampPoint[] = [];
  let distToNext = stepDistance - tracker.carriedDist;
  let traveled = 0;

  while (traveled + distToNext <= segDist + 1e-6) {
    traveled += distToNext;
    const t = Math.min(1, Math.max(0, traveled / segDist));
    stamps.push({
      x: prevX + dx * t,
      z: prevZ + dz * t,
      yaw,
      isLeft: tracker.nextIsLeft,
    });
    tracker.nextIsLeft = !tracker.nextIsLeft;
    distToNext = stepDistance;
  }

  tracker.carriedDist = Math.max(
    0,
    segDist - traveled + (stamps.length === 0 ? tracker.carriedDist : 0),
  );
  return stamps;
}

function createFootprintTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 96;
  canvas.height = 144;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, 96, 144);

  // Crisp cloth-boot sole imprint (forefoot + heel in deep mineral earth umber)
  const drawPad = (
    cx: number,
    cy: number,
    rx: number,
    ry: number,
    alpha: number,
    rotation = 0,
  ) => {
    const maxR = Math.max(rx, ry);
    const g = ctx.createRadialGradient(cx, cy, 3, cx, cy, maxR);
    g.addColorStop(0, `rgba(24, 18, 13, ${alpha})`);
    g.addColorStop(0.76, `rgba(34, 26, 19, ${alpha * 0.9})`);
    g.addColorStop(1, 'rgba(34, 26, 19, 0)');
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(rotation);
    ctx.scale(rx / maxR, ry / maxR);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, maxR, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };

  // Forefoot pad (canvas top -> +Z forward after rotateX(-PI/2) + rotateY(PI))
  drawPad(47, 45, 29, 39, 0.98, -0.04);
  // Subtle outer-arch bridge for a fuller cloth-boot silhouette
  drawPad(54, 76, 14, 21, 0.56, 0.06);
  // Solid heel pad
  drawPad(49, 108, 22, 26, 0.96, 0.02);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Pooled fading ground footprint trail aligned to sculpted mountain slopes.
 * Spawned evenly at close stride intervals while walking on land.
 */
export function createFootprintTrail(): FootprintTrailHandle {
  const group = new THREE.Group();
  group.name = 'explorer-footprint-trail';

  const texture = createFootprintTexture();
  const baseGeo = new THREE.PlaneGeometry(FOOTPRINT_WIDTH, FOOTPRINT_LENGTH);
  baseGeo.rotateX(-Math.PI / 2);
  baseGeo.rotateY(Math.PI);

  const slots: FootprintSlot[] = [];
  for (let i = 0; i < MAX_FOOTPRINTS; i++) {
    const mat = new THREE.MeshBasicMaterial({
      map: texture,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      side: THREE.DoubleSide,
      polygonOffset: true,
      polygonOffsetFactor: -4,
      polygonOffsetUnits: -4,
    });
    const mesh = new THREE.Mesh(baseGeo, mat);
    mesh.visible = false;
    mesh.renderOrder = 4;
    group.add(mesh);
    slots.push({
      mesh,
      mat,
      age: 0,
      maxAge: FOOTPRINT_LIFETIME_SEC,
      active: false,
    });
  }

  let nextCursor = 0;
  let activeCount = 0;

  const spawn = (x: number, z: number, yaw: number, isLeft: boolean) => {
    // Lateral foot offset perpendicular to traveler heading
    const sideSign = isLeft ? -1 : 1;
    const rightX = Math.cos(yaw);
    const rightZ = -Math.sin(yaw);
    const fx = x + rightX * FOOTPRINT_LATERAL_OFFSET * sideSign;
    const fz = z + rightZ * FOOTPRINT_LATERAL_OFFSET * sideSign;
    const fy = getTerrainHeight(fx, fz);

    // Do not stamp footprints in water
    if (fy < 0.08) return;

    // Estimate local terrain slope normal & chord height across terrain grid spacing (~1.2u)
    const eps = 0.55;
    const hL = getTerrainHeight(fx - eps, fz);
    const hR = getTerrainHeight(fx + eps, fz);
    const hD = getTerrainHeight(fx, fz - eps);
    const hU = getTerrainHeight(fx, fz + eps);
    _normal.set(hL - hR, 2 * eps, hD - hU).normalize();

    // In concave valleys the interpolated mesh triangle can sit slightly above analytic fy
    const chordAvg = (hL + hR + hD + hU) * 0.25;
    const meshSurfaceY = Math.max(fy, chordAvg);

    const slot = slots[nextCursor];
    nextCursor = (nextCursor + 1) % MAX_FOOTPRINTS;

    slot.mesh.position.set(
      fx + _normal.x * 0.16,
      meshSurfaceY + Math.max(0.14, _normal.y * 0.16),
      fz + _normal.z * 0.16,
    );
    _alignQuat.setFromUnitVectors(_up, _normal);
    _yawQuat.setFromAxisAngle(_up, yaw);
    slot.mesh.quaternion.copy(_alignQuat).multiply(_yawQuat);
    slot.mesh.scale.set(isLeft ? 1 : -1, 1, 1);

    slot.age = 0;
    slot.maxAge = FOOTPRINT_LIFETIME_SEC;
    slot.active = true;
    slot.mat.opacity = 0.9;
    slot.mesh.visible = true;
  };

  const update = (dtSec: number) => {
    let count = 0;
    for (let i = 0; i < slots.length; i++) {
      const slot = slots[i];
      if (!slot.active) continue;
      slot.age += dtSec;
      if (slot.age >= slot.maxAge) {
        slot.active = false;
        slot.mesh.visible = false;
        slot.mat.opacity = 0;
      } else {
        const lifeT = slot.age / slot.maxAge;
        // Hold clearly for the first ~35%, then fade smoothly away into the earth
        const fade = lifeT < 0.35 ? 1 : 1 - (lifeT - 0.35) / 0.65;
        slot.mat.opacity = 0.9 * fade * fade;
        count++;
      }
    }
    activeCount = count;
  };

  const clear = () => {
    for (let i = 0; i < slots.length; i++) {
      slots[i].active = false;
      slots[i].mesh.visible = false;
      slots[i].mat.opacity = 0;
    }
    activeCount = 0;
  };

  return {
    group,
    get activeCount() {
      return activeCount;
    },
    spawn,
    update,
    clear,
    dispose: () => {
      baseGeo.dispose();
      slots.forEach((s) => s.mat.dispose());
      texture.dispose();
    },
  };
}
