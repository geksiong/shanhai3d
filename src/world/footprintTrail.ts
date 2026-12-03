import * as THREE from 'three';
import { getTerrainHeight } from './terrainMath';

interface FootprintSlot {
  mesh: THREE.Mesh;
  mat: THREE.MeshBasicMaterial;
  age: number;
  maxAge: number;
  active: boolean;
}

export interface FootprintTrailHandle {
  group: THREE.Group;
  readonly activeCount: number;
  spawn: (x: number, z: number, yaw: number, isLeft: boolean) => void;
  update: (dtSec: number) => void;
  clear: () => void;
  dispose: () => void;
}

const MAX_FOOTPRINTS = 48;
const FOOTPRINT_LIFETIME_SEC = 9.5;

const _up = new THREE.Vector3(0, 1, 0);
const _normal = new THREE.Vector3();
const _alignQuat = new THREE.Quaternion();
const _yawQuat = new THREE.Quaternion();

function createFootprintTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 96;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, 64, 96);

  // Crisp cloth-boot sole imprint (forefoot + heel in deep mineral earth umber)
  const drawPad = (cx: number, cy: number, rx: number, ry: number, alpha: number) => {
    const g = ctx.createRadialGradient(cx, cy, 2, cx, cy, Math.max(rx, ry));
    g.addColorStop(0, `rgba(28, 22, 16, ${alpha})`);
    g.addColorStop(0.76, `rgba(38, 30, 22, ${alpha * 0.84})`);
    g.addColorStop(1, 'rgba(38, 30, 22, 0)');
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(rx / Math.max(rx, ry), ry / Math.max(rx, ry));
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, Math.max(rx, ry), 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };

  // Forefoot pad (forward = -Y in canvas UV -> +Z in plane after rotateX(-PI/2))
  drawPad(32, 30, 19, 25, 0.98);
  // Heel pad
  drawPad(32, 72, 15, 16, 0.94);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Pooled fading ground footprint trail aligned to sculpted mountain slopes.
 * Spawned in sync with each left/right foot touchdown while walking on land.
 */
export function createFootprintTrail(): FootprintTrailHandle {
  const group = new THREE.Group();
  group.name = 'explorer-footprint-trail';

  const texture = createFootprintTexture();
  const baseGeo = new THREE.PlaneGeometry(0.4, 0.62);
  baseGeo.rotateX(-Math.PI / 2);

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
    const fx = x + rightX * 0.22 * sideSign;
    const fz = z + rightZ * 0.22 * sideSign;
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
      fx + _normal.x * 0.14,
      meshSurfaceY + Math.max(0.12, _normal.y * 0.14),
      fz + _normal.z * 0.14,
    );
    _alignQuat.setFromUnitVectors(_up, _normal);
    _yawQuat.setFromAxisAngle(_up, yaw);
    slot.mesh.quaternion.copy(_alignQuat).multiply(_yawQuat);
    slot.mesh.scale.set(isLeft ? 1 : -1, 1, 1);

    slot.age = 0;
    slot.maxAge = FOOTPRINT_LIFETIME_SEC;
    slot.active = true;
    slot.mat.opacity = 0.86;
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
        // Hold clearly for the first ~30%, then fade smoothly away into the earth
        const fade = lifeT < 0.3 ? 1 : 1 - (lifeT - 0.3) / 0.7;
        slot.mat.opacity = 0.86 * fade * fade;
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
