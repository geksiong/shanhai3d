import * as THREE from 'three';
import type { PlacementMode, ShanHaiEntity } from '../types/atlas';
import {
  getInlandSeaInfluence,
  getRiverCarveAndBank,
  getShiftingSandsInfluence,
  SHIFTING_SANDS_SPEC,
} from './hydrology';
import { getTerrainHeight, getUncarvedTerrainHeight } from './terrainMath';
import {
  createMonumentMaterials,
  type MonumentMaterialLibrary,
} from './sculptureMaterials';
import { computePedestalGroundingSpec, getMonumentScaleSpec } from './explorerMath';
import {
  buildEntitySculpture,
  buildRiverWaystone,
  buildSeaSculpture,
} from './shanhaiModels';

export { createMonumentMaterials, type MonumentMaterialLibrary };

export interface ProceduralTexturePack {
  terrainBump: THREE.CanvasTexture;
  waterColor: THREE.CanvasTexture;
  waterBump: THREE.CanvasTexture;
  riverFlowColor: THREE.CanvasTexture;
  riverFlowBump: THREE.CanvasTexture;
  contactShadow: THREE.CanvasTexture;
  compassRing: THREE.CanvasTexture;
  cloudPuff: THREE.CanvasTexture;
  dispose: () => void;
}

export interface MonumentHandle {
  entityId: string;
  placementMode: PlacementMode;
  parentHubId?: string;
  root: THREE.Group;
  modelGroup: THREE.Group;
  crystalGroup: THREE.Group;
  ringMesh: THREE.Mesh;
  beaconMesh: THREE.Mesh;
  hitProxy: THREE.Mesh;
  baseY: number;
  worldPos: THREE.Vector3;
  labelAnchor: THREE.Vector3;
  hubHaloMesh?: THREE.Mesh;
  riverMesh?: THREE.Mesh;
  tetherMesh?: THREE.Mesh;
  bloomScale: number;
  morphProgress: number;
  animatedParts: THREE.Object3D[];
}

/**
 * Builds a luminous faceted floating crystal cluster used in Explorer Mode when a landmark
 * is viewed from afar before transforming into its full 3D sculpture on approach.
 */
function buildFloatingCrystal(
  accentHex: string,
  mats: MonumentMaterialLibrary,
  scale = 1,
): THREE.Group {
  const group = new THREE.Group();
  group.name = 'explorer-floating-crystal';

  const crystalMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(accentHex),
    emissive: new THREE.Color(accentHex),
    emissiveIntensity: 0.58,
    roughness: 0.14,
    metalness: 0.32,
  });

  // Primary tall faceted crystal spire
  const mainGeo = new THREE.OctahedronGeometry(0.52 * scale, 0);
  mainGeo.scale(0.68, 1.58, 0.68);
  const mainShard = new THREE.Mesh(mainGeo, crystalMat);
  mainShard.userData.ownedMat = true;
  group.add(mainShard);

  // Delicate tilted gilded orbital ring framing the crystal
  const orbitRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.66 * scale, 0.032 * scale, 6, 22),
    mats.bronze,
  );
  orbitRing.rotation.x = Math.PI * 0.36;
  orbitRing.rotation.y = Math.PI * 0.2;
  group.add(orbitRing);

  // Two smaller hovering companion crystal shards
  const sideGeo = new THREE.OctahedronGeometry(0.18 * scale, 0);
  sideGeo.scale(0.68, 1.45, 0.68);
  const shardL = new THREE.Mesh(sideGeo, crystalMat);
  shardL.position.set(-0.5 * scale, -0.18 * scale, 0.18 * scale);
  shardL.rotation.z = 0.28;
  const shardR = new THREE.Mesh(sideGeo, crystalMat);
  shardR.position.set(0.48 * scale, 0.22 * scale, -0.16 * scale);
  shardR.rotation.z = -0.24;
  group.add(shardL, shardR);

  group.visible = false;
  return group;
}

function createCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  return [canvas, ctx];
}

/**
 * Generates zero-404 procedural CanvasTextures for terrain relief grain,
 * water ripples, soft contact shadows, outer cartographic compass ring, and mist clouds.
 */
export function createProceduralTextures(maxAnisotropy: number): ProceduralTexturePack {
  // 1. Mineral silk & stone micro-relief bump map (linear data map)
  const [tbCanvas, tbCtx] = createCanvas(256, 256);
  tbCtx.fillStyle = '#808080';
  tbCtx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 1600; i++) {
    const x = (i * 73) % 256;
    const y = (i * 137) % 256;
    const len = 8 + (i % 18);
    const v = 104 + ((i * 29) % 48);
    tbCtx.strokeStyle = `rgb(${v},${v},${v})`;
    tbCtx.lineWidth = 1;
    tbCtx.beginPath();
    tbCtx.moveTo(x, y);
    tbCtx.lineTo(x + len, y + ((i % 3) - 1) * 3);
    tbCtx.stroke();
  }
  const terrainBump = new THREE.CanvasTexture(tbCanvas);
  terrainBump.wrapS = THREE.RepeatWrapping;
  terrainBump.wrapT = THREE.RepeatWrapping;
  terrainBump.repeat.set(10, 10);
  terrainBump.anisotropy = Math.min(maxAnisotropy, 8);

  // 2a. Flowing mineral turquoise ocean surface shimmer texture (SRGB color map)
  const [wcCanvas, wcCtx] = createCanvas(256, 256);
  wcCtx.fillStyle = '#25555d';
  wcCtx.fillRect(0, 0, 256, 256);
  for (let row = 0; row < 16; row++) {
    const y = row * 16 + 8;
    const xOff = (row % 2) * 16;
    for (let col = -1; col < 9; col++) {
      const cx = col * 32 + xOff;
      wcCtx.strokeStyle = 'rgba(130, 192, 194, 0.16)';
      wcCtx.lineWidth = 1.6;
      wcCtx.beginPath();
      wcCtx.arc(cx, y + 6, 14, Math.PI * 1.15, Math.PI * 1.85);
      wcCtx.stroke();

      wcCtx.strokeStyle = 'rgba(22, 58, 66, 0.22)';
      wcCtx.lineWidth = 1.4;
      wcCtx.beginPath();
      wcCtx.arc(cx, y + 11, 10, Math.PI * 1.18, Math.PI * 1.82);
      wcCtx.stroke();
    }
  }
  const waterColor = new THREE.CanvasTexture(wcCanvas);
  waterColor.colorSpace = THREE.SRGBColorSpace;
  waterColor.wrapS = THREE.RepeatWrapping;
  waterColor.wrapT = THREE.RepeatWrapping;
  waterColor.repeat.set(22, 22);
  waterColor.anisotropy = Math.min(maxAnisotropy, 8);

  // 2b. Classical stylized water wave normal/bump texture (linear data map)
  const [wbCanvas, wbCtx] = createCanvas(256, 256);
  wbCtx.fillStyle = '#787878';
  wbCtx.fillRect(0, 0, 256, 256);
  wbCtx.strokeStyle = '#aeaeae';
  wbCtx.lineWidth = 2;
  for (let row = 0; row < 16; row++) {
    const y = row * 16 + 8;
    const xOffset = (row % 2) * 16;
    for (let col = -1; col < 9; col++) {
      const cx = col * 32 + xOffset;
      wbCtx.beginPath();
      wbCtx.arc(cx, y + 6, 14, Math.PI * 1.15, Math.PI * 1.85);
      wbCtx.stroke();
      wbCtx.beginPath();
      wbCtx.arc(cx, y + 10, 9, Math.PI * 1.15, Math.PI * 1.85);
      wbCtx.stroke();
    }
  }
  const waterBump = new THREE.CanvasTexture(wbCanvas);
  waterBump.wrapS = THREE.RepeatWrapping;
  waterBump.wrapT = THREE.RepeatWrapping;
  waterBump.repeat.set(22, 22);
  waterBump.anisotropy = Math.min(maxAnisotropy, 8);

  // 2c. Feathered, organic flowing river current RGBA texture (SRGB color map)
  const [rfCanvas, rfCtx] = createCanvas(256, 256);
  rfCtx.clearRect(0, 0, 256, 256);

  const riverGrad = rfCtx.createLinearGradient(0, 0, 256, 0);
  riverGrad.addColorStop(0.0, 'rgba(218, 226, 224, 0.0)');
  riverGrad.addColorStop(0.16, 'rgba(222, 230, 228, 0.28)');
  riverGrad.addColorStop(0.34, 'rgba(232, 238, 236, 0.68)');
  riverGrad.addColorStop(0.5, 'rgba(244, 248, 246, 0.80)');
  riverGrad.addColorStop(0.66, 'rgba(232, 238, 236, 0.68)');
  riverGrad.addColorStop(0.84, 'rgba(222, 230, 228, 0.28)');
  riverGrad.addColorStop(1.0, 'rgba(218, 226, 224, 0.0)');
  rfCtx.fillStyle = riverGrad;
  rfCtx.fillRect(0, 0, 256, 256);

  const drawSeamlessStreak = (
    ctx: CanvasRenderingContext2D,
    baseX: number,
    amp: number,
    phase: number,
    width: number,
    stroke: string,
  ) => {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = width;
    ctx.lineCap = 'round';
    ctx.beginPath();
    for (let y = 0; y <= 256; y += 8) {
      const a = (y / 256) * Math.PI * 2;
      const x = baseX + Math.sin(a * 2 + phase) * amp;
      if (y === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  };

  drawSeamlessStreak(rfCtx, 82, 7, 0.4, 5, 'rgba(92, 108, 112, 0.24)');
  drawSeamlessStreak(rfCtx, 174, 7, 2.3, 5, 'rgba(92, 108, 112, 0.24)');
  drawSeamlessStreak(rfCtx, 118, 5, 1.2, 4, 'rgba(110, 126, 128, 0.18)');
  drawSeamlessStreak(rfCtx, 144, 5, 4.1, 4, 'rgba(110, 126, 128, 0.18)');

  for (let i = 0; i < 18; i++) {
    const u = 0.24 + ((i * 37) % 52) / 100;
    const sx = u * 256;
    const sy = (i * 53) % 256;
    const segLen = 28 + (i % 4) * 14;
    const drawSeg = (offsetY: number) => {
      const g = rfCtx.createLinearGradient(sx, sy + offsetY, sx, sy + offsetY + segLen);
      g.addColorStop(0, 'rgba(255, 252, 242, 0)');
      g.addColorStop(0.5, 'rgba(255, 252, 242, 0.56)');
      g.addColorStop(1, 'rgba(255, 252, 242, 0)');
      rfCtx.strokeStyle = g;
      rfCtx.lineWidth = i % 3 === 0 ? 3.2 : 2.0;
      rfCtx.beginPath();
      rfCtx.moveTo(sx, sy + offsetY);
      rfCtx.quadraticCurveTo(sx + ((i % 2 === 0 ? 1 : -1) * 5), sy + offsetY + segLen * 0.5, sx, sy + offsetY + segLen);
      rfCtx.stroke();
    };
    drawSeg(0);
    if (sy + segLen > 256) drawSeg(-256);
  }

  drawSeamlessStreak(rfCtx, 48, 5, 0.8, 2.2, 'rgba(250, 246, 232, 0.26)');
  drawSeamlessStreak(rfCtx, 208, 5, 3.6, 2.2, 'rgba(250, 246, 232, 0.26)');

  const riverFlowColor = new THREE.CanvasTexture(rfCanvas);
  riverFlowColor.colorSpace = THREE.SRGBColorSpace;
  riverFlowColor.wrapS = THREE.ClampToEdgeWrapping;
  riverFlowColor.wrapT = THREE.RepeatWrapping;
  riverFlowColor.anisotropy = Math.min(maxAnisotropy, 8);

  // 2d. Matching flowing river wavelet bump map (linear data map)
  const [rbCanvas, rbCtx] = createCanvas(256, 256);
  rbCtx.fillStyle = '#808080';
  rbCtx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 28; i++) {
    const sx = 28 + ((i * 43) % 200);
    const sy = (i * 61) % 256;
    const len = 24 + (i % 5) * 10;
    const drawWave = (offY: number) => {
      rbCtx.strokeStyle = i % 2 === 0 ? '#b8b8b8' : '#585858';
      rbCtx.lineWidth = 3;
      rbCtx.beginPath();
      rbCtx.moveTo(sx, sy + offY);
      rbCtx.quadraticCurveTo(sx + 6, sy + offY + len * 0.5, sx, sy + offY + len);
      rbCtx.stroke();
    };
    drawWave(0);
    if (sy + len > 256) drawWave(-256);
  }
  const riverFlowBump = new THREE.CanvasTexture(rbCanvas);
  riverFlowBump.wrapS = THREE.ClampToEdgeWrapping;
  riverFlowBump.wrapT = THREE.RepeatWrapping;
  riverFlowBump.anisotropy = Math.min(maxAnisotropy, 8);

  // 3. Soft radial contact shadow disc
  const [csCanvas, csCtx] = createCanvas(128, 128);
  const grad = csCtx.createRadialGradient(64, 64, 4, 64, 64, 60);
  grad.addColorStop(0, 'rgba(20, 18, 14, 0.55)');
  grad.addColorStop(0.55, 'rgba(20, 18, 14, 0.22)');
  grad.addColorStop(1, 'rgba(20, 18, 14, 0)');
  csCtx.fillStyle = grad;
  csCtx.fillRect(0, 0, 128, 128);
  const contactShadow = new THREE.CanvasTexture(csCanvas);

  // 4. Concentric Cartographic Four Seas & Outer Wilderness Compass Ring (SRGB color map)
  const [crCanvas, crCtx] = createCanvas(1024, 1024);
  crCtx.clearRect(0, 0, 1024, 1024);
  const cx = 512;
  const cy = 512;

  crCtx.strokeStyle = 'rgba(235, 220, 182, 0.34)';
  crCtx.lineWidth = 2;
  crCtx.setLineDash([12, 8]);
  crCtx.beginPath();
  crCtx.arc(cx, cy, 218, 0, Math.PI * 2);
  crCtx.stroke();
  crCtx.setLineDash([]);

  crCtx.strokeStyle = 'rgba(229, 213, 173, 0.44)';
  crCtx.lineWidth = 3;
  crCtx.beginPath();
  crCtx.arc(cx, cy, 474, 0, Math.PI * 2);
  crCtx.stroke();

  crCtx.strokeStyle = 'rgba(229, 213, 173, 0.24)';
  crCtx.lineWidth = 1.5;
  crCtx.beginPath();
  crCtx.arc(cx, cy, 452, 0, Math.PI * 2);
  crCtx.stroke();

  for (let i = 0; i < 72; i++) {
    const a = (i / 72) * Math.PI * 2;
    const isMajor = i % 9 === 0;
    const r0 = isMajor ? 438 : 452;
    const r1 = 474;
    crCtx.strokeStyle = isMajor ? 'rgba(235, 218, 178, 0.56)' : 'rgba(235, 218, 178, 0.25)';
    crCtx.lineWidth = isMajor ? 2.5 : 1.2;
    crCtx.beginPath();
    crCtx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
    crCtx.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
    crCtx.stroke();
  }

  crCtx.fillStyle = 'rgba(244, 232, 200, 0.74)';
  crCtx.font = '600 34px "Noto Serif SC", Georgia, serif';
  crCtx.textAlign = 'center';
  crCtx.textBaseline = 'middle';
  crCtx.fillText('北 · NORTH', cx, 78);
  crCtx.fillText('南 · SOUTH', cx, 946);
  crCtx.save();
  crCtx.translate(946, cy);
  crCtx.rotate(Math.PI / 2);
  crCtx.fillText('东 · EAST', 0, 0);
  crCtx.restore();
  crCtx.save();
  crCtx.translate(78, cy);
  crCtx.rotate(-Math.PI / 2);
  crCtx.fillText('西 · WEST', 0, 0);
  crCtx.restore();

  const compassRing = new THREE.CanvasTexture(crCanvas);
  compassRing.colorSpace = THREE.SRGBColorSpace;
  compassRing.anisotropy = Math.min(maxAnisotropy, 8);

  // 5. Soft ink-wash drifting cloud puff texture
  const [clCanvas, clCtx] = createCanvas(256, 128);
  const drawPuff = (px: number, py: number, rx: number, ry: number, alpha: number) => {
    clCtx.save();
    clCtx.translate(px, py);
    clCtx.scale(1, ry / rx);
    const g = clCtx.createRadialGradient(0, 0, rx * 0.1, 0, 0, rx);
    g.addColorStop(0, `rgba(248, 243, 232, ${alpha})`);
    g.addColorStop(0.6, `rgba(242, 235, 220, ${alpha * 0.45})`);
    g.addColorStop(1, 'rgba(242, 235, 220, 0)');
    clCtx.fillStyle = g;
    clCtx.beginPath();
    clCtx.arc(0, 0, rx, 0, Math.PI * 2);
    clCtx.fill();
    clCtx.restore();
  };
  drawPuff(128, 66, 92, 34, 0.52);
  drawPuff(84, 62, 56, 26, 0.4);
  drawPuff(174, 68, 58, 24, 0.42);
  const cloudPuff = new THREE.CanvasTexture(clCanvas);
  cloudPuff.colorSpace = THREE.SRGBColorSpace;

  return {
    terrainBump,
    waterColor,
    waterBump,
    riverFlowColor,
    riverFlowBump,
    contactShadow,
    compassRing,
    cloudPuff,
    dispose: () => {
      terrainBump.dispose();
      waterColor.dispose();
      waterBump.dispose();
      riverFlowColor.dispose();
      riverFlowBump.dispose();
      contactShadow.dispose();
      compassRing.dispose();
      cloudPuff.dispose();
    },
  };
}

/**
 * Builds a realistic, text-faithful composite 3D monument pivoted at bottom-center (y = 0)
 * so every Shan Hai Jing creature, deity, and landmark sits flush on getTerrainHeight(x, z).
 */
export function buildEntityMonument(
  entity: ShanHaiEntity,
  mats: MonumentMaterialLibrary,
  castShadow: boolean,
  isHub = false,
): MonumentHandle {
  const root = new THREE.Group();
  root.name = `monument-${entity.id}`;

  const { x, z } = entity.coordinates;
  const { sculptureScale, pedestalScale } = getMonumentScaleSpec(
    entity.id,
    entity.category,
    'world',
  );
  const grounding = computePedestalGroundingSpec(x, z, pedestalScale, false, isHub);
  const baseY = grounding.baseY;
  root.position.set(x, baseY, z);

  const modelGroup = new THREE.Group();
  modelGroup.name = `model-${entity.id}`;
  root.add(modelGroup);

  // Grounded contact shadow disc on gentle ground (suppressed on steep mountaintops)
  if (grounding.showShadowDisc) {
    const shadowDisc = new THREE.Mesh(
      new THREE.CircleGeometry((isHub ? 2.65 : 2.35) * pedestalScale, 24),
      mats.shadowMat,
    );
    shadowDisc.rotation.x = -Math.PI / 2;
    shadowDisc.position.y = 0.04;
    modelGroup.add(shadowDisc);
  }

  // Carved octagonal stone retaining bastion anchored well below the lowest perimeter slope
  const foundation = new THREE.Mesh(
    new THREE.CylinderGeometry(
      grounding.foundationTopRadius,
      grounding.foundationBottomRadius,
      grounding.foundationHeight,
      8,
    ),
    mats.stone,
  );
  foundation.position.y = grounding.foundationCenterY;
  foundation.castShadow = castShadow;
  foundation.receiveShadow = true;
  modelGroup.add(foundation);

  // Upper altar tier when hub has an outer terrace, ensuring all steps sit cleanly on solid masonry
  if (isHub) {
    const upperStoneTier = new THREE.Mesh(
      new THREE.CylinderGeometry(1.42 * pedestalScale, 1.56 * pedestalScale, 0.20 * pedestalScale, 8),
      mats.stone,
    );
    upperStoneTier.position.y = 0.25 * pedestalScale;
    upperStoneTier.castShadow = castShadow;
    upperStoneTier.receiveShadow = true;
    modelGroup.add(upperStoneTier);
  }

  const plinthStep = new THREE.Mesh(
    new THREE.CylinderGeometry(1.26 * pedestalScale, 1.4 * pedestalScale, 0.14 * pedestalScale, 8),
    mats.darkSlate,
  );
  plinthStep.position.y = 0.36 * pedestalScale;
  plinthStep.castShadow = castShadow;
  plinthStep.receiveShadow = true;
  modelGroup.add(plinthStep);

  // Status ring hugging the stone plinth shoulder (zero floating overhang)
  const ringMat = new THREE.MeshStandardMaterial({
    color: 0x8e7c62,
    roughness: 0.32,
    metalness: 0.75,
  });
  const ringMesh = new THREE.Mesh(
    new THREE.TorusGeometry(1.45 * pedestalScale, 0.075 * pedestalScale, 10, 32),
    ringMat,
  );
  ringMesh.rotation.x = Math.PI / 2;
  ringMesh.position.y = 0.34 * pedestalScale;
  modelGroup.add(ringMesh);

  // Expandable hub indicator: bronze-gold compass halo resting directly on the lower stone terrace ledge
  let hubHaloMesh: THREE.Mesh | undefined;
  if (isHub) {
    const haloMat = new THREE.MeshStandardMaterial({
      color: 0xc59a45,
      emissive: 0x5c4110,
      emissiveIntensity: 0.16,
      roughness: 0.28,
      metalness: 0.82,
    });
    hubHaloMesh = new THREE.Mesh(
      new THREE.TorusGeometry(1.86 * pedestalScale, 0.06 * pedestalScale, 8, 40),
      haloMat,
    );
    hubHaloMesh.rotation.x = Math.PI / 2;
    hubHaloMesh.position.y = 0.21 * pedestalScale;
    modelGroup.add(hubHaloMesh);
  }

  // Build entity-specific realistic 3D sculpture matched to Shan Hai Jing text
  const { sculpture, height, animatedParts } = buildEntitySculpture(entity, mats, castShadow);
  sculpture.scale.setScalar(sculptureScale);
  sculpture.position.y = 0.435 * pedestalScale;

  // Present quadrupeds in heroic 3/4 profile (head + full flank + legs + tails visible)
  // and front-facing deities/phoenixes slightly angled toward the south-southeast focus camera
  const profileQuadrupeds = new Set([
    'nine-tailed-fox',
    'luwu',
    'kaiming',
    'qiongqi',
    'xuan-gui',
    'kui',
    'fei',
    'dang-kang',
    'bo-steed',
    'zhujian',
    'fuzhu',
    'yingzhao',
    'tianwu',
    'hua-she',
    'zheng',
    'tiangou',
    'yayu',
    'zhuru',
    'qiongqiong',
    'jiliang',
  ]);
  if (profileQuadrupeds.has(entity.id)) {
    sculpture.rotation.y = -0.68;
  } else if (entity.category === 'creature') {
    sculpture.rotation.y = 0.36;
  }
  modelGroup.add(sculpture);

  // Top celestial finial orb floating cleanly above the sculpture's crown
  const beaconY = 0.42 * pedestalScale + height * sculptureScale + 0.52;
  const beaconMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(entity.accentHex),
    emissive: new THREE.Color(entity.accentHex),
    emissiveIntensity: 0.14,
    roughness: 0.22,
    metalness: 0.78,
  });
  const beaconMesh = new THREE.Mesh(new THREE.OctahedronGeometry(0.24, 0), beaconMat);
  beaconMesh.position.y = beaconY;
  modelGroup.add(beaconMesh);

  // Floating crystal representation for Explorer Mode when viewed from afar
  const crystalGroup = buildFloatingCrystal(entity.accentHex, mats, 0.88);
  crystalGroup.position.y = 1.75;
  root.add(crystalGroup);

  // Invisible generous raycast target cylinder for crisp click & hover picking
  const hitHeight = Math.max(3.8, beaconY + 0.7);
  const hitRadius = Math.max(1.4, 2.15 * pedestalScale);
  const hitProxy = new THREE.Mesh(
    new THREE.CylinderGeometry(hitRadius, hitRadius, hitHeight, 12),
    mats.hitProxyMat,
  );
  hitProxy.position.y = hitHeight * 0.5;
  hitProxy.userData.entityId = entity.id;
  root.add(hitProxy);

  return {
    entityId: entity.id,
    placementMode: 'world',
    root,
    modelGroup,
    crystalGroup,
    ringMesh,
    beaconMesh,
    hitProxy,
    baseY,
    worldPos: new THREE.Vector3(x, baseY, z),
    labelAnchor: new THREE.Vector3(x, baseY + beaconY + 0.72, z),
    hubHaloMesh,
    bloomScale: 1,
    morphProgress: 1,
    animatedParts,
  };
}

/**
 * Builds the Weak River (弱水) as a luminous celadon Sea of Clouds & celestial fog bank
 * swirling around Mount Kunlun's upper crown (-30, -3) at high altitude (~10.2..11.8).
 */
function buildWeakRiverCloudSea(
  entity: ShanHaiEntity,
  mats: MonumentMaterialLibrary,
  textures: ProceduralTexturePack,
): MonumentHandle {
  const root = new THREE.Group();
  root.name = `river-${entity.id}`;

  const kunlunX = -30;
  const kunlunZ = -3;
  const cloudAltitude = 10.15;
  const innerR = 3.0;
  const outerR = 10.2;
  const ringSegs = 64;
  const radCols = 4;
  const colU = [0.0, 0.28, 0.72, 1.0];

  const positions = new Float32Array((ringSegs + 1) * radCols * 3);
  const uvs = new Float32Array((ringSegs + 1) * radCols * 2);
  const colors = new Float32Array((ringSegs + 1) * radCols * 4);
  const indices: number[] = [];

  for (let i = 0; i <= ringSegs; i++) {
    const t = i / ringSegs;
    const ang = t * Math.PI * 2;
    const cosA = Math.cos(ang);
    const sinA = Math.sin(ang);
    const billow =
      0.62 * Math.sin(ang * 3 + 0.6) +
      0.34 * Math.cos(ang * 5 - 1.1);
    const rOuter = outerR + billow * 1.15;
    const rInner = innerR + Math.sin(ang * 2 + 0.4) * 0.3;

    for (let c = 0; c < radCols; c++) {
      const u = colU[c];
      const radius = rInner + (rOuter - rInner) * u;
      const vx = kunlunX + cosA * radius;
      const vz = kunlunZ + sinA * radius;
      const crestLift = Math.sin(u * Math.PI) * 0.72 + billow * 0.3;
      const vy = cloudAltitude + crestLift;

      const idx = i * radCols + c;
      positions[idx * 3] = vx;
      positions[idx * 3 + 1] = vy;
      positions[idx * 3 + 2] = vz;

      uvs[idx * 2] = u;
      uvs[idx * 2 + 1] = t * 3.0;

      // Dense misty core fading softly at outer fringe & cliff contact
      const radAlpha = c === 0 ? 0.58 : c === radCols - 1 ? 0.0 : 0.94;
      const shade = c === 1 || c === 2 ? 1.0 : 0.93;
      colors[idx * 4] = shade;
      colors[idx * 4 + 1] = shade;
      colors[idx * 4 + 2] = shade;
      colors[idx * 4 + 3] = radAlpha;
    }

    if (i < ringSegs) {
      for (let c = 0; c < radCols - 1; c++) {
        const a = i * radCols + c;
        const b = a + 1;
        const d = (i + 1) * radCols + c;
        const e = d + 1;
        indices.push(a, d, b, b, d, e);
      }
    }
  }

  const cloudHaloGeo = new THREE.BufferGeometry();
  cloudHaloGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  cloudHaloGeo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  cloudHaloGeo.setAttribute('color', new THREE.BufferAttribute(colors, 4));
  cloudHaloGeo.setIndex(indices);
  cloudHaloGeo.computeVertexNormals();

  const colorHex = entity.riverPath?.colorHex ?? entity.accentHex;
  const riverMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#E3F2EF'),
    emissive: new THREE.Color(colorHex),
    emissiveIntensity: 0.1,
    vertexColors: true,
    transparent: true,
    depthWrite: false,
    opacity: 0.88,
    roughness: 0.92,
    metalness: 0.0,
    side: THREE.DoubleSide,
  });
  const riverMesh = new THREE.Mesh(cloudHaloGeo, riverMat);
  riverMesh.renderOrder = 3;
  root.add(riverMesh);

  // Thick volumetric multi-tier 3D cloud billows + layered drifting mist planes encircling Kunlun
  const animatedParts: THREE.Object3D[] = [];
  const cloudRingPivot = new THREE.Group();
  cloudRingPivot.position.set(kunlunX, cloudAltitude + 0.52, kunlunZ);
  cloudRingPivot.rotation.x = Math.PI / 2;
  root.add(cloudRingPivot);

  const cloudRingSpin = new THREE.Group();
  cloudRingSpin.userData.animRole = 'spinSlow';
  cloudRingSpin.userData.phase = 0;
  cloudRingPivot.add(cloudRingSpin);
  animatedParts.push(cloudRingSpin);

  const billowGeo = new THREE.SphereGeometry(1.0, 10, 8);
  const billowInnerMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#EDF7F5'),
    emissive: new THREE.Color('#9CD1C9'),
    emissiveIntensity: 0.14,
    roughness: 0.94,
    metalness: 0.0,
    transparent: true,
    depthWrite: false,
    opacity: 0.84,
  });
  const billowOuterMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#D4EAE6'),
    emissive: new THREE.Color('#7EB8B0'),
    emissiveIntensity: 0.1,
    roughness: 0.95,
    metalness: 0.0,
    transparent: true,
    depthWrite: false,
    opacity: 0.72,
  });

  // 22 thick volumetric 3D cloud-bank pillows stacked across two rings around Kunlun's crown
  for (let i = 0; i < 22; i++) {
    const ang = (i / 22) * Math.PI * 2 + (i % 2) * 0.12;
    const isOuter = i % 2 === 1;
    const rad = isOuter ? 6.5 + (i % 3) * 0.55 : 4.4 + (i % 3) * 0.42;
    const billow = new THREE.Mesh(billowGeo, isOuter ? billowOuterMat : billowInnerMat);
    billow.userData.ownedMat = true;
    billow.position.set(
      Math.cos(ang) * rad,
      Math.sin(ang) * rad,
      isOuter ? -0.35 + (i % 3) * 0.24 : 0.35 + (i % 2) * 0.38,
    );
    // In tilted cloudRingPivot (rot.x = PI/2), local Z corresponds to vertical height thickness
    billow.scale.set(
      isOuter ? 2.1 : 1.75,
      isOuter ? 2.9 : 2.35,
      isOuter ? 0.72 : 0.86,
    );
    billow.rotation.z = ang;
    billow.renderOrder = 4;
    cloudRingSpin.add(billow);
  }

  const puffGeo = new THREE.PlaneGeometry(8.2, 4.4);
  const innerMistMat = new THREE.MeshBasicMaterial({
    map: textures.cloudPuff,
    color: 0xeef7f5,
    transparent: true,
    depthWrite: false,
    opacity: 0.78,
    side: THREE.DoubleSide,
  });
  const outerMistMat = new THREE.MeshBasicMaterial({
    map: textures.cloudPuff,
    color: 0xd0e7e2,
    transparent: true,
    depthWrite: false,
    opacity: 0.64,
    side: THREE.DoubleSide,
  });

  for (let i = 0; i < 24; i++) {
    const ang = (i / 24) * Math.PI * 2;
    const isOuter = i % 2 === 1;
    const rad = isOuter ? 7.4 + (i % 3) * 0.55 : 4.7 + (i % 3) * 0.42;
    const puff = new THREE.Mesh(puffGeo, isOuter ? outerMistMat : innerMistMat);
    puff.userData.ownedMat = true;
    puff.position.set(
      Math.cos(ang) * rad,
      Math.sin(ang) * rad,
      isOuter ? -0.65 + (i % 3) * 0.32 : 0.45 - (i % 2) * 0.25,
    );
    puff.rotation.set(0.24 * Math.sin(i * 1.4), 0.16 * Math.cos(i), ang + Math.PI / 2);
    puff.scale.setScalar(isOuter ? 1.32 : 1.08);
    puff.renderOrder = 5;
    cloudRingSpin.add(puff);
  }

  // Carved shrine waystone overlooking the Weak River Sea of Clouds from Kunlun's upper shoulder
  const mx = entity.coordinates.x;
  const mz = entity.coordinates.z;
  const my = Math.max(0.24, getTerrainHeight(mx, mz) + 0.35);

  const modelGroup = new THREE.Group();
  modelGroup.position.set(mx, my, mz);
  root.add(modelGroup);

  const waystone = buildRiverWaystone(mats, false);
  waystone.position.set(0, 0.04, 0);
  modelGroup.add(waystone);

  const ringMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(colorHex),
    roughness: 0.3,
    metalness: 0.72,
  });
  const ringMesh = new THREE.Mesh(new THREE.TorusGeometry(0.92, 0.08, 8, 24), ringMat);
  ringMesh.rotation.x = Math.PI / 2;
  ringMesh.position.set(0, 0.06, 0);
  modelGroup.add(ringMesh);

  const beaconMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(colorHex),
    emissive: new THREE.Color(colorHex),
    emissiveIntensity: 0.2,
    roughness: 0.22,
    metalness: 0.75,
  });
  const beaconMesh = new THREE.Mesh(new THREE.OctahedronGeometry(0.24, 0), beaconMat);
  beaconMesh.position.set(0, 1.56, 0);
  modelGroup.add(beaconMesh);

  const crystalGroup = buildFloatingCrystal(colorHex, mats, 0.92);
  crystalGroup.position.set(mx, my + 1.85, mz);
  root.add(crystalGroup);

  // Generous ring raycast collider wrapping the cloud sea around Mount Kunlun
  const hitPoints: THREE.Vector3[] = [];
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    hitPoints.push(
      new THREE.Vector3(kunlunX + Math.cos(a) * 6.0, cloudAltitude + 0.4, kunlunZ + Math.sin(a) * 6.0),
    );
  }
  const hitCurve = new THREE.CatmullRomCurve3(hitPoints, true);
  const hitGeo = new THREE.TubeGeometry(hitCurve, 36, 1.9, 6, true);
  const hitProxy = new THREE.Mesh(hitGeo, mats.hitProxyMat);
  hitProxy.userData.entityId = entity.id;
  root.add(hitProxy);

  return {
    entityId: entity.id,
    placementMode: 'waterway',
    root,
    modelGroup,
    crystalGroup,
    ringMesh,
    beaconMesh,
    hitProxy,
    baseY: my,
    worldPos: new THREE.Vector3(mx, my, mz),
    labelAnchor: new THREE.Vector3(mx, my + 2.15, mz),
    riverMesh,
    bloomScale: 1,
    morphProgress: 1,
    animatedParts,
  };
}

/**
 * Builds an organic, recessed, bank-feathered flowing 3D river nestled inside its carved
 * terrain valley, with animated flowing UV coordinates and clean coastal/inland-sea dissolution
 * so rivers never look like flat floating tapes or protrude out into open ocean.
 */
export function buildRiverRibbon(
  entity: ShanHaiEntity,
  mats: MonumentMaterialLibrary,
  textures: ProceduralTexturePack,
): MonumentHandle {
  if (entity.id === 'weak-river') {
    return buildWeakRiverCloudSea(entity, mats, textures);
  }

  const root = new THREE.Group();
  root.name = `river-${entity.id}`;

  const spec = entity.riverPath;
  const waypoints = spec?.waypoints ?? [[entity.coordinates.x, entity.coordinates.z]];
  const colorHex = spec?.colorHex ?? entity.accentHex;
  const baseWidth = spec?.width ?? 1.85;

  const curvePoints = waypoints.map(([wx, wz]) => new THREE.Vector3(wx, 0, wz));
  const curve = new THREE.CatmullRomCurve3(curvePoints, false, 'catmullrom', 0.48);

  const smoothstep = (e0: number, e1: number, x: number) => {
    const t = Math.max(0, Math.min(1, (x - e0) / (e1 - e0)));
    return t * t * (3 - 2 * t);
  };

  // Sample dense centerline and terminate cleanly at outer coastline (never extending out to sea)
  const maxSamples = 144;
  const sampled: Array<{ x: number; y: number; z: number; t: number; alpha: number }> = [];
  let reachedOuterSea = false;

  for (let i = 0; i <= maxSamples; i++) {
    const t = i / maxSamples;
    const pt = curve.getPoint(t);
    const carvedH = getTerrainHeight(pt.x, pt.z);
    const uncarvedH = getUncarvedTerrainHeight(pt.x, pt.z);
    const inland = getInlandSeaInfluence(pt.x, pt.z);

    // Stop cleanly the moment the river reaches the outer ocean beyond the coastline
    if (t > 0.15 && uncarvedH <= -0.04 && !inland.insideBasin) {
      reachedOuterSea = true;
    }

    // Water surface sits cleanly recessed down inside the excavated U-shaped channel
    const waterY = Math.max(0.03, carvedH + 0.22);

    // Smoothly fade alpha at mountain spring, estuary mouth, coastline, and where meeting inland seas
    const springFade = smoothstep(0.0, 0.08, t);
    const mouthFade = 1 - smoothstep(0.85, 1.0, t);
    const coastFade = smoothstep(-0.04, 0.65, uncarvedH);
    const inlandFade = 1 - smoothstep(0.35, 1.85, inland.carveDepth);
    const alpha = reachedOuterSea ? 0 : springFade * mouthFade * coastFade * inlandFade;

    sampled.push({ x: pt.x, y: waterY, z: pt.z, t, alpha });

    if (reachedOuterSea) break;
  }

  // Build 4-column contoured water ribbon (left-edge, left-mid, right-mid, right-edge)
  // recessed cleanly inside the carved channel so sculpted riverbank slopes frame the current
  const count = sampled.length;
  const cols = 4;
  const colU = [0.0, 0.28, 0.72, 1.0];
  const positions = new Float32Array(count * cols * 3);
  const uvs = new Float32Array(count * cols * 2);
  const colors = new Float32Array(count * cols * 4);
  const indices: number[] = [];

  const tangent = new THREE.Vector3();
  const side = new THREE.Vector3();
  const up = new THREE.Vector3(0, 1, 0);
  let arcLength = 0;

  for (let i = 0; i < count; i++) {
    const p = sampled[i];
    if (i > 0) {
      arcLength += Math.hypot(p.x - sampled[i - 1].x, p.z - sampled[i - 1].z);
    }

    const prev = sampled[Math.max(0, i - 1)];
    const next = sampled[Math.min(count - 1, i + 1)];
    tangent.set(next.x - prev.x, 0, next.z - prev.z);
    if (tangent.lengthSq() < 1e-6) tangent.set(1, 0, 0);
    tangent.normalize();
    side.crossVectors(up, tangent).normalize();

    // Organic width profile matched to excavated trough width so banks frame both shores cleanly
    const meanderSwell = 1 + 0.14 * Math.sin(arcLength * 0.42 + p.t * 5.0);
    const deltaFlare = 1 + smoothstep(0.76, 1.0, p.t) * 0.45;
    const taper = (0.5 + Math.pow(p.t, 0.75) * 0.56) * meanderSwell * deltaFlare;
    const halfW = baseWidth * 0.46 * taper;
    const vCoord = arcLength * 0.18;

    for (let c = 0; c < cols; c++) {
      const u = colU[c];
      const lateral = (u * 2 - 1) * halfW;
      const vx = p.x + side.x * lateral;
      const vz = p.z + side.z * lateral;
      const isEdge = c === 0 || c === cols - 1;

      const bankTerrain = getTerrainHeight(vx, vz);
      const vy = isEdge
        ? Math.max(0.02, Math.min(p.y - 0.02, bankTerrain + 0.02))
        : Math.max(0.04, p.y);

      const vIdx = i * cols + c;
      positions[vIdx * 3] = vx;
      positions[vIdx * 3 + 1] = vy;
      positions[vIdx * 3 + 2] = vz;

      uvs[vIdx * 2] = u;
      uvs[vIdx * 2 + 1] = vCoord;

      const edgeTint = isEdge ? 0.9 : 1.0;
      colors[vIdx * 4] = edgeTint;
      colors[vIdx * 4 + 1] = edgeTint;
      colors[vIdx * 4 + 2] = edgeTint;
      colors[vIdx * 4 + 3] = p.alpha;
    }

    if (i < count - 1) {
      for (let c = 0; c < cols - 1; c++) {
        const a = i * cols + c;
        const b = a + 1;
        const d = (i + 1) * cols + c;
        const e = d + 1;
        indices.push(a, d, b, b, d, e);
      }
    }
  }

  const ribbonGeo = new THREE.BufferGeometry();
  ribbonGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  ribbonGeo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  ribbonGeo.setAttribute('color', new THREE.BufferAttribute(colors, 4));
  ribbonGeo.setIndex(indices);
  ribbonGeo.computeVertexNormals();

  const riverMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(colorHex),
    emissive: new THREE.Color(colorHex),
    emissiveIntensity: 0.04,
    map: textures.riverFlowColor,
    bumpMap: textures.riverFlowBump,
    bumpScale: 0.16,
    vertexColors: true,
    transparent: true,
    depthWrite: false,
    roughness: 0.16,
    metalness: 0.22,
    side: THREE.DoubleSide,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1,
  });

  const riverMesh = new THREE.Mesh(ribbonGeo, riverMat);
  riverMesh.receiveShadow = true;
  riverMesh.renderOrder = 2;
  root.add(riverMesh);

  // Carved jade & bronze river shrine waystone at river label midpoint
  const mx = entity.coordinates.x;
  const mz = entity.coordinates.z;
  const my = Math.max(0.24, getTerrainHeight(mx, mz) + 0.44);

  // Local container centered at the waystone so morph scaling pivots cleanly around (mx, my, mz)
  const modelGroup = new THREE.Group();
  modelGroup.position.set(mx, my, mz);
  root.add(modelGroup);

  const waystone = buildRiverWaystone(mats, false);
  waystone.position.set(0, 0.04, 0);
  modelGroup.add(waystone);

  const ringMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(colorHex),
    roughness: 0.3,
    metalness: 0.72,
  });
  const ringMesh = new THREE.Mesh(new THREE.TorusGeometry(0.92, 0.08, 8, 24), ringMat);
  ringMesh.rotation.x = Math.PI / 2;
  ringMesh.position.set(0, 0.06, 0);
  modelGroup.add(ringMesh);

  const beaconMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(colorHex),
    emissive: new THREE.Color(colorHex),
    emissiveIntensity: 0.2,
    roughness: 0.22,
    metalness: 0.75,
  });
  const beaconMesh = new THREE.Mesh(new THREE.OctahedronGeometry(0.24, 0), beaconMat);
  beaconMesh.position.set(0, 1.56, 0);
  modelGroup.add(beaconMesh);

  const crystalGroup = buildFloatingCrystal(colorHex, mats, 0.92);
  crystalGroup.position.set(mx, my + 1.85, mz);
  root.add(crystalGroup);

  // Invisible generous tube raycast proxy spanning the visible river course
  const hitPoints = sampled.map((s) => new THREE.Vector3(s.x, s.y, s.z));
  const hitCurve = new THREE.CatmullRomCurve3(hitPoints, false);
  const hitGeo = new THREE.TubeGeometry(hitCurve, 44, Math.max(1.3, baseWidth * 0.85), 6, false);
  const hitProxy = new THREE.Mesh(hitGeo, mats.hitProxyMat);
  hitProxy.userData.entityId = entity.id;
  root.add(hitProxy);

  return {
    entityId: entity.id,
    placementMode: 'waterway',
    root,
    modelGroup,
    crystalGroup,
    ringMesh,
    beaconMesh,
    hitProxy,
    baseY: my,
    worldPos: new THREE.Vector3(mx, my, mz),
    labelAnchor: new THREE.Vector3(mx, my + 2.15, mz),
    riverMesh,
    bloomScale: 1,
    morphProgress: 1,
    animatedParts: [],
  };
}

/**
 * Builds a bronze-and-jade sculpted sea landmark resting gently on the outer Four Seas plane.
 */
export function buildSeaMarker(
  entity: ShanHaiEntity,
  mats: MonumentMaterialLibrary,
  castShadow = false,
): MonumentHandle {
  const root = new THREE.Group();
  root.name = `sea-${entity.id}`;

  const { x, z } = entity.coordinates;
  const baseY = 0.16;
  root.position.set(x, baseY, z);

  const modelGroup = new THREE.Group();
  modelGroup.name = `model-sea-${entity.id}`;
  root.add(modelGroup);

  const { sculptureScale, pedestalScale } = getMonumentScaleSpec(
    entity.id,
    entity.category,
    'sea',
  );

  // Outer carved bronze cartographic medallion ring
  const ringMat = new THREE.MeshStandardMaterial({
    color: 0xc59a45,
    roughness: 0.28,
    metalness: 0.82,
  });
  const ringMesh = new THREE.Mesh(
    new THREE.TorusGeometry(2.35 * pedestalScale, 0.11 * pedestalScale, 10, 36),
    ringMat,
  );
  ringMesh.rotation.x = Math.PI / 2;
  ringMesh.position.y = 0.08;
  modelGroup.add(ringMesh);

  // Bespoke 3D sea-realm sculpture (waves, whirlpool vortex, dunes, bubbling jade spring)
  const seaSculpture = buildSeaSculpture(entity, mats, castShadow);
  seaSculpture.scale.setScalar(sculptureScale);
  modelGroup.add(seaSculpture);

  const animatedParts: THREE.Object3D[] = [];
  seaSculpture.traverse((obj) => {
    const role = obj.userData?.animRole as string | undefined;
    if (role) {
      obj.userData.baseY = obj.position.y;
      obj.userData.baseRotZ = obj.rotation.z;
      obj.userData.baseRotY = obj.rotation.y;
      obj.userData.phase = (animatedParts.length * 1.13 + x * 0.09) % (Math.PI * 2);
      animatedParts.push(obj);
    }
  });

  // Central gilded sea-beacon spire above the sculpture
  const beaconMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(entity.accentHex),
    emissive: new THREE.Color(entity.accentHex),
    emissiveIntensity: 0.22,
    roughness: 0.22,
    metalness: 0.8,
  });
  const beaconMesh = new THREE.Mesh(new THREE.OctahedronGeometry(0.30, 0), beaconMat);
  beaconMesh.position.y = 1.55 * sculptureScale + 0.25;
  modelGroup.add(beaconMesh);

  const crystalGroup = buildFloatingCrystal(entity.accentHex, mats, 0.92);
  crystalGroup.position.y = 1.85;
  root.add(crystalGroup);

  // Generous clickable raycast disc/cylinder over open water
  const seaHitRadius = Math.max(1.8, 3.2 * pedestalScale);
  const hitProxy = new THREE.Mesh(
    new THREE.CylinderGeometry(seaHitRadius, seaHitRadius, 2.8, 14),
    mats.hitProxyMat,
  );
  hitProxy.position.y = 1.1;
  hitProxy.userData.entityId = entity.id;
  root.add(hitProxy);

  return {
    entityId: entity.id,
    placementMode: 'sea',
    root,
    modelGroup,
    crystalGroup,
    ringMesh,
    beaconMesh,
    hitProxy,
    baseY,
    worldPos: new THREE.Vector3(x, baseY, z),
    labelAnchor: new THREE.Vector3(x, baseY + 2.35, z),
    bloomScale: 1,
    morphProgress: 1,
    animatedParts,
  };
}

/**
 * Builds a nested satellite bespoke 3D sculpture (scale 0.78) around a parent hub,
 * paired with a delicate gilded Bezier silk tether arc that blooms smoothly on hub dive.
 */
export function buildNestedSatellite(
  entity: ShanHaiEntity,
  parentHub: ShanHaiEntity,
  mats: MonumentMaterialLibrary,
  castShadow: boolean,
): MonumentHandle {
  const root = new THREE.Group();
  root.name = `nested-${entity.id}`;

  const { x, z } = entity.coordinates;
  const { sculptureScale: nestedScale, pedestalScale } = getMonumentScaleSpec(
    entity.id,
    entity.category,
    'nested',
  );
  const grounding = computePedestalGroundingSpec(x, z, pedestalScale, true);
  const baseY = grounding.baseY;
  root.position.set(x, baseY, z);

  const modelGroup = new THREE.Group();
  modelGroup.name = `model-nested-${entity.id}`;
  root.add(modelGroup);

  // Compact stone retaining bastion embedded deeply into the hillside slope
  const foundation = new THREE.Mesh(
    new THREE.CylinderGeometry(
      grounding.foundationTopRadius,
      grounding.foundationBottomRadius,
      grounding.foundationHeight,
      8,
    ),
    mats.stone,
  );
  foundation.position.y = grounding.foundationCenterY;
  foundation.castShadow = castShadow;
  foundation.receiveShadow = true;
  modelGroup.add(foundation);

  const nestedCap = new THREE.Mesh(
    new THREE.CylinderGeometry(0.92 * pedestalScale, 1.02 * pedestalScale, 0.1 * pedestalScale, 8),
    mats.darkSlate,
  );
  nestedCap.position.y = 0.25 * pedestalScale;
  nestedCap.receiveShadow = true;
  modelGroup.add(nestedCap);

  const ringMat = new THREE.MeshStandardMaterial({
    color: 0xc59a45,
    roughness: 0.3,
    metalness: 0.78,
  });
  const ringMesh = new THREE.Mesh(
    new THREE.TorusGeometry(1.12 * pedestalScale, 0.07 * pedestalScale, 8, 28),
    ringMat,
  );
  ringMesh.rotation.x = Math.PI / 2;
  ringMesh.position.y = 0.24 * pedestalScale;
  modelGroup.add(ringMesh);

  // Bespoke compact text-faithful nested sculpture
  const { sculpture, height, animatedParts } = buildEntitySculpture(entity, mats, castShadow);
  sculpture.scale.setScalar(nestedScale);
  sculpture.position.y = 0.3 * pedestalScale;
  if (entity.id === 'yingzhao' || entity.id === 'tianwu') {
    sculpture.rotation.y = -0.68;
  } else if (entity.category === 'creature') {
    sculpture.rotation.y = 0.36;
  }
  modelGroup.add(sculpture);

  const beaconY = 0.24 * pedestalScale + height * nestedScale + 0.38;
  const beaconMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(entity.accentHex),
    emissive: new THREE.Color(entity.accentHex),
    emissiveIntensity: 0.24,
    roughness: 0.22,
    metalness: 0.8,
  });
  const beaconMesh = new THREE.Mesh(new THREE.OctahedronGeometry(0.20, 0), beaconMat);
  beaconMesh.position.y = beaconY;
  modelGroup.add(beaconMesh);

  const crystalGroup = buildFloatingCrystal(entity.accentHex, mats, 0.76);
  crystalGroup.position.y = 1.45;
  root.add(crystalGroup);

  const hitProxyHeight = Math.max(3.2, beaconY + 0.55);
  const nestedHitRadius = Math.max(1.1, 1.6 * pedestalScale);
  const hitProxy = new THREE.Mesh(
    new THREE.CylinderGeometry(nestedHitRadius, nestedHitRadius, hitProxyHeight, 10),
    mats.hitProxyMat,
  );
  hitProxy.position.y = hitProxyHeight * 0.5;
  hitProxy.userData.entityId = entity.id;
  root.add(hitProxy);

  // Gilded Bezier silk tether arc connecting parent hub to this nested satellite (in world space)
  const hx = parentHub.coordinates.x;
  const hz = parentHub.coordinates.z;
  const hy = Math.max(0.15, getTerrainHeight(hx, hz)) + 0.5;
  const midX = (hx + x) * 0.5;
  const midZ = (hz + z) * 0.5;
  const midY = Math.max(hy, baseY + 0.5) + 1.8;
  const tetherCurve = new THREE.QuadraticBezierCurve3(
    new THREE.Vector3(hx, hy, hz),
    new THREE.Vector3(midX, midY, midZ),
    new THREE.Vector3(x, baseY + 0.4, z),
  );
  const tetherGeo = new THREE.TubeGeometry(tetherCurve, 18, 0.05, 6, false);
  const tetherMat = new THREE.MeshBasicMaterial({
    color: 0xd4a448,
    transparent: true,
    opacity: 0,
    depthWrite: false,
  });
  const tetherMesh = new THREE.Mesh(tetherGeo, tetherMat);
  tetherMesh.visible = false;

  // Nested satellites start dormant (collapsed) until user dives into parentHub
  root.scale.setScalar(0.001);
  root.visible = false;
  hitProxy.visible = false;

  return {
    entityId: entity.id,
    placementMode: 'nested',
    parentHubId: entity.parentHubId,
    root,
    modelGroup,
    crystalGroup,
    ringMesh,
    beaconMesh,
    hitProxy,
    baseY,
    worldPos: new THREE.Vector3(x, baseY, z),
    labelAnchor: new THREE.Vector3(x, baseY + beaconY + 0.68, z),
    tetherMesh,
    bloomScale: 0,
    morphProgress: 1,
    animatedParts,
  };
}

/**
 * Builds an animated golden flowing Shifting Sands (流沙) ribbon issuing from Mount Zhong,
 * sweeping west and south past Kunlun's western marches, and fanning into the southwestern sea.
 */
export function buildShiftingSandsRibbon(
  textures: ProceduralTexturePack,
): {
  mesh: THREE.Mesh;
  dispose: () => void;
} {
  const curvePoints = SHIFTING_SANDS_SPEC.waypoints.map(([wx, wz]) => new THREE.Vector3(wx, 0, wz));
  const curve = new THREE.CatmullRomCurve3(curvePoints, false, 'catmullrom', 0.48);

  const smoothstep = (e0: number, e1: number, x: number) => {
    const t = Math.max(0, Math.min(1, (x - e0) / (e1 - e0)));
    return t * t * (3 - 2 * t);
  };

  const maxSamples = 140;
  const sampled: Array<{ x: number; y: number; z: number; t: number; alpha: number }> = [];

  for (let i = 0; i <= maxSamples; i++) {
    const t = i / maxSamples;
    const pt = curve.getPoint(t);
    const carvedH = getTerrainHeight(pt.x, pt.z);
    const uncarvedH = getUncarvedTerrainHeight(pt.x, pt.z);

    // Stop cleanly once the sand delta has dissolved into the southwestern sea
    if (t > 0.78 && uncarvedH < -1.1) {
      sampled.push({ x: pt.x, y: 0.04, z: pt.z, t, alpha: 0 });
      break;
    }

    const sandY = Math.max(0.06, carvedH + 0.16);
    const headFade = smoothstep(0.05, 0.14, t);
    const mouthFade = 1 - smoothstep(0.84, 0.96, t);
    const coastFade = smoothstep(-0.6, 0.65, uncarvedH);
    const alpha = headFade * mouthFade * coastFade * 0.92;

    sampled.push({ x: pt.x, y: sandY, z: pt.z, t, alpha });
  }

  const count = sampled.length;
  const cols = 6;
  const colU = [0.0, 0.18, 0.38, 0.62, 0.82, 1.0];
  const positions = new Float32Array(count * cols * 3);
  const uvs = new Float32Array(count * cols * 2);
  const colors = new Float32Array(count * cols * 4);
  const indices: number[] = [];

  const tangent = new THREE.Vector3();
  const side = new THREE.Vector3();
  const up = new THREE.Vector3(0, 1, 0);
  let arcLength = 0;

  for (let i = 0; i < count; i++) {
    const p = sampled[i];
    if (i > 0) {
      arcLength += Math.hypot(p.x - sampled[i - 1].x, p.z - sampled[i - 1].z);
    }

    const prev = sampled[Math.max(0, i - 1)];
    const next = sampled[Math.min(count - 1, i + 1)];
    tangent.set(next.x - prev.x, 0, next.z - prev.z);
    if (tangent.lengthSq() < 1e-6) tangent.set(1, 0, 0);
    tangent.normalize();
    side.crossVectors(up, tangent).normalize();

    const duneSwell = 1 + 0.16 * Math.sin(arcLength * 0.28 + p.t * 4.2);
    const deltaFan = 1 + smoothstep(0.72, 0.96, p.t) * 0.68;
    const taper = (0.55 + Math.pow(p.t, 0.58) * 0.68) * duneSwell * deltaFan;
    const halfW = SHIFTING_SANDS_SPEC.width * 0.5 * taper;
    const vCoord = arcLength * 0.12;

    for (let c = 0; c < cols; c++) {
      const u = colU[c];
      const lateral = (u * 2 - 1) * halfW;
      const vx = p.x + side.x * lateral;
      const vz = p.z + side.z * lateral;
      const isEdge = c === 0 || c === cols - 1;

      const bankTerrain = getTerrainHeight(vx, vz);
      const vy = isEdge
        ? Math.max(0.03, Math.min(p.y + 0.02, bankTerrain + 0.08))
        : Math.max(0.06, Math.max(p.y, bankTerrain + 0.12));

      const vIdx = i * cols + c;
      positions[vIdx * 3] = vx;
      positions[vIdx * 3 + 1] = vy;
      positions[vIdx * 3 + 2] = vz;

      uvs[vIdx * 2] = u;
      uvs[vIdx * 2 + 1] = vCoord;

      const edgeTint = isEdge ? 0.88 : 1.0;
      colors[vIdx * 4] = edgeTint;
      colors[vIdx * 4 + 1] = edgeTint;
      colors[vIdx * 4 + 2] = edgeTint;
      colors[vIdx * 4 + 3] = isEdge ? p.alpha * 0.65 : p.alpha;
    }

    if (i < count - 1) {
      for (let c = 0; c < cols - 1; c++) {
        const a = i * cols + c;
        const b = a + 1;
        const d = (i + 1) * cols + c;
        const e = d + 1;
        indices.push(a, d, b, b, d, e);
      }
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 4));
  geo.setIndex(indices);
  geo.computeVertexNormals();

  const mat = new THREE.MeshStandardMaterial({
    color: 0xdcb056,
    emissive: 0x9b6e24,
    emissiveIntensity: 0.14,
    map: textures.riverFlowColor,
    bumpMap: textures.riverFlowBump,
    bumpScale: 0.22,
    vertexColors: true,
    transparent: true,
    depthWrite: false,
    roughness: 0.62,
    metalness: 0.06,
    side: THREE.DoubleSide,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -2,
  });

  const mesh = new THREE.Mesh(geo, mat);
  mesh.name = 'shifting-sands-ribbon';
  mesh.receiveShadow = true;
  mesh.renderOrder = 2;

  return {
    mesh,
    dispose: () => {
      geo.dispose();
      mat.dispose();
    },
  };
}

/**
 * Altitude-zoned tree & boulder scatter across the terrain:
 * - Lowland (0.48 < h <= 2.35): Broadleaf & spring blossom riverbank groves
 * - Mid-altitude (2.35 < h <= 5.85): Classical Chinese mountain pines (迎客松)
 * - High-altitude (5.85 < h <= 10.6): Tall alpine fir/cypress spires (with frost tips above 7.8)
 */
export function buildInstancedLandscapeProps(
  entities: readonly ShanHaiEntity[],
  castShadow: boolean,
): {
  group: THREE.Group;
  counts: { lowland: number; mid: number; alpine: number; rocks: number };
  dispose: () => void;
} {
  const group = new THREE.Group();
  const lowlandPositions: Array<{ x: number; y: number; z: number; s: number; rot: number; tint: number }> = [];
  const midPositions: Array<{ x: number; y: number; z: number; s: number; rot: number; tint: number }> = [];
  const alpinePositions: Array<{ x: number; y: number; z: number; s: number; rot: number; tint: number; frost: number }> = [];
  const rockPositions: Array<{ x: number; y: number; z: number; sx: number; sy: number; sz: number; rot: number }> = [];

  // Deterministic pseudo-random helper so every session renders identically
  let seed = 4219;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  const isNearEntity = (x: number, z: number, minDist: number) => {
    for (const e of entities) {
      const dx = x - e.coordinates.x;
      const dz = z - e.coordinates.z;
      if (dx * dx + dz * dz < minDist * minDist) return true;
    }
    return false;
  };

  for (let i = 0; i < 6400; i++) {
    const angle = rand() * Math.PI * 2;
    const radius = 3 + rand() * 154;
    const x = Math.cos(angle) * radius;
    const z = Math.sin(angle) * radius;
    const h = getTerrainHeight(x, z);

    // Keep trees out of carved river channels, inland sea basins, and arid Shifting Sands dunes
    const river = getRiverCarveAndBank(x, z);
    const inland = getInlandSeaInfluence(x, z);
    const sands = getShiftingSandsInfluence(x, z);
    if (river.carveDepth > 0.14 || inland.insideBasin) continue;

    if (sands.sandFactor > 0.24) {
      if (h > 0.45 && !isNearEntity(x, z, 3.2) && rockPositions.length < 260 && rand() < 0.14) {
        rockPositions.push({
          x,
          y: h,
          z,
          sx: 0.42 + rand() * 0.65,
          sy: 0.28 + rand() * 0.4,
          sz: 0.42 + rand() * 0.65,
          rot: rand() * Math.PI * 2,
        });
      }
      continue;
    }

    if (h > 0.45 && h <= 2.35 && !isNearEntity(x, z, 3.5) && lowlandPositions.length < 260) {
      lowlandPositions.push({
        x,
        y: h,
        z,
        s: 0.74 + rand() * 0.44,
        rot: rand() * Math.PI * 2,
        tint: rand(),
      });
    } else if (h > 2.35 && h <= 4.75 && !isNearEntity(x, z, 3.4) && midPositions.length < 260) {
      midPositions.push({
        x,
        y: h,
        z,
        s: 0.74 + rand() * 0.46,
        rot: rand() * Math.PI * 2,
        tint: rand(),
      });
    } else if (h > 4.75 && h <= 11.2 && !isNearEntity(x, z, 2.75) && alpinePositions.length < 180) {
      alpinePositions.push({
        x,
        y: h,
        z,
        s: 0.72 + rand() * 0.44,
        rot: rand() * Math.PI * 2,
        tint: rand(),
        frost: Math.max(0, Math.min(1, (h - 7.0) / 3.0)),
      });
    } else if (h > 0.4 && h < 11.4 && !isNearEntity(x, z, 3.1) && rockPositions.length < 260) {
      rockPositions.push({
        x,
        y: h,
        z,
        sx: 0.45 + rand() * 0.75,
        sy: 0.35 + rand() * 0.55,
        sz: 0.45 + rand() * 0.75,
        rot: rand() * Math.PI * 2,
      });
    }
  }

  const disposables: Array<{ dispose: () => void }> = [];
  const dummy = new THREE.Object3D();
  const color = new THREE.Color();

  // ---------------------------------------------------------------------------
  // 1. Lowland Broadleaf & Spring Blossom Groves (0.50 < h <= 2.35)
  // ---------------------------------------------------------------------------
  if (lowlandPositions.length > 0) {
    const lowTrunkGeo = new THREE.CylinderGeometry(0.055, 0.115, 1.15, 6);
    lowTrunkGeo.rotateZ(-0.06);
    lowTrunkGeo.translate(0.02, 0.55, 0);
    const lowTrunkMat = new THREE.MeshStandardMaterial({
      color: 0x6a503a,
      roughness: 0.88,
      metalness: 0.02,
    });

    const domeMainGeo = new THREE.DodecahedronGeometry(0.56, 1);
    domeMainGeo.scale(1.22, 0.88, 1.16);
    domeMainGeo.translate(0.04, 1.38, 0);

    const domeSideAGeo = new THREE.DodecahedronGeometry(0.42, 1);
    domeSideAGeo.scale(1.14, 0.82, 1.08);
    domeSideAGeo.translate(-0.34, 1.16, 0.14);

    const domeSideBGeo = new THREE.DodecahedronGeometry(0.38, 1);
    domeSideBGeo.scale(1.1, 0.85, 1.06);
    domeSideBGeo.translate(0.35, 1.22, -0.12);

    const lowFoliageMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.76,
      metalness: 0.03,
    });

    disposables.push(lowTrunkGeo, lowTrunkMat, domeMainGeo, domeSideAGeo, domeSideBGeo, lowFoliageMat);

    const n = lowlandPositions.length;
    const lowTrunks = new THREE.InstancedMesh(lowTrunkGeo, lowTrunkMat, n);
    const lowMain = new THREE.InstancedMesh(domeMainGeo, lowFoliageMat, n);
    const lowSideA = new THREE.InstancedMesh(domeSideAGeo, lowFoliageMat, n);
    const lowSideB = new THREE.InstancedMesh(domeSideBGeo, lowFoliageMat, n);

    lowTrunks.castShadow = castShadow;
    lowMain.castShadow = castShadow;
    lowSideA.castShadow = castShadow;
    lowSideB.castShadow = castShadow;
    lowMain.receiveShadow = true;
    lowSideA.receiveShadow = true;
    lowSideB.receiveShadow = true;

    for (let i = 0; i < n; i++) {
      const p = lowlandPositions[i];
      dummy.position.set(p.x, p.y - 0.1, p.z);
      dummy.rotation.set(0, p.rot, 0);
      dummy.scale.setScalar(p.s);
      dummy.updateMatrix();
      lowTrunks.setMatrixAt(i, dummy.matrix);
      lowMain.setMatrixAt(i, dummy.matrix);
      lowSideA.setMatrixAt(i, dummy.matrix);
      lowSideB.setMatrixAt(i, dummy.matrix);

      // Vibrant celadon/jade broadleaf with occasional poetic peach/plum blossom trees
      if (p.tint > 0.86) {
        color.setRGB(0.66 + (p.tint - 0.86) * 0.5, 0.37, 0.39);
      } else {
        color.setRGB(0.16 + p.tint * 0.11, 0.35 + p.tint * 0.13, 0.17 + p.tint * 0.08);
      }
      lowMain.setColorAt(i, color);
      color.offsetHSL(0, 0.02, -0.025);
      lowSideA.setColorAt(i, color);
      color.offsetHSL(0.01, 0.01, 0.035);
      lowSideB.setColorAt(i, color);
    }

    lowTrunks.instanceMatrix.needsUpdate = true;
    lowMain.instanceMatrix.needsUpdate = true;
    lowSideA.instanceMatrix.needsUpdate = true;
    lowSideB.instanceMatrix.needsUpdate = true;
    if (lowMain.instanceColor) lowMain.instanceColor.needsUpdate = true;
    if (lowSideA.instanceColor) lowSideA.instanceColor.needsUpdate = true;
    if (lowSideB.instanceColor) lowSideB.instanceColor.needsUpdate = true;

    lowTrunks.computeBoundingSphere();
    lowMain.computeBoundingSphere();
    lowSideA.computeBoundingSphere();
    lowSideB.computeBoundingSphere();
    group.add(lowTrunks, lowMain, lowSideA, lowSideB);
  }

  // ---------------------------------------------------------------------------
  // 2. Mid-Altitude Classical Mountain Pines / 迎客松 (2.35 < h <= 5.85)
  // ---------------------------------------------------------------------------
  if (midPositions.length > 0) {
    const trunkGeo = new THREE.CylinderGeometry(0.06, 0.14, 1.32, 6);
    trunkGeo.rotateZ(0.08);
    trunkGeo.translate(0.04, 0.62, 0);
    const trunkMat = new THREE.MeshStandardMaterial({
      color: 0x5c4634,
      roughness: 0.88,
      metalness: 0.02,
    });

    const lowerPadGeo = new THREE.DodecahedronGeometry(0.68, 1);
    lowerPadGeo.scale(1.18, 0.36, 0.96);
    lowerPadGeo.translate(-0.18, 1.05, 0.08);

    const midPadGeo = new THREE.DodecahedronGeometry(0.58, 1);
    midPadGeo.scale(1.15, 0.34, 1.02);
    midPadGeo.translate(0.24, 1.38, -0.06);

    const crownPadGeo = new THREE.DodecahedronGeometry(0.46, 1);
    crownPadGeo.scale(1.12, 0.38, 1.05);
    crownPadGeo.translate(0.04, 1.72, 0);

    const foliageMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.8,
      metalness: 0.04,
    });

    disposables.push(trunkGeo, trunkMat, lowerPadGeo, midPadGeo, crownPadGeo, foliageMat);

    const count = midPositions.length;
    const trunks = new THREE.InstancedMesh(trunkGeo, trunkMat, count);
    const lowerPads = new THREE.InstancedMesh(lowerPadGeo, foliageMat, count);
    const midPads = new THREE.InstancedMesh(midPadGeo, foliageMat, count);
    const crownPads = new THREE.InstancedMesh(crownPadGeo, foliageMat, count);

    trunks.castShadow = castShadow;
    lowerPads.castShadow = castShadow;
    midPads.castShadow = castShadow;
    crownPads.castShadow = castShadow;
    lowerPads.receiveShadow = true;
    midPads.receiveShadow = true;
    crownPads.receiveShadow = true;

    for (let i = 0; i < count; i++) {
      const p = midPositions[i];
      dummy.position.set(p.x, p.y - 0.12, p.z);
      dummy.rotation.set(0, p.rot, 0);
      dummy.scale.setScalar(p.s);
      dummy.updateMatrix();
      trunks.setMatrixAt(i, dummy.matrix);
      lowerPads.setMatrixAt(i, dummy.matrix);
      midPads.setMatrixAt(i, dummy.matrix);
      crownPads.setMatrixAt(i, dummy.matrix);

      color.setRGB(0.08 + p.tint * 0.045, 0.2 + p.tint * 0.075, 0.145 + p.tint * 0.055);
      lowerPads.setColorAt(i, color);
      color.offsetHSL(0, 0.015, 0.025);
      midPads.setColorAt(i, color);
      color.offsetHSL(0, 0.02, 0.03);
      crownPads.setColorAt(i, color);
    }

    trunks.instanceMatrix.needsUpdate = true;
    lowerPads.instanceMatrix.needsUpdate = true;
    midPads.instanceMatrix.needsUpdate = true;
    crownPads.instanceMatrix.needsUpdate = true;
    if (lowerPads.instanceColor) lowerPads.instanceColor.needsUpdate = true;
    if (midPads.instanceColor) midPads.instanceColor.needsUpdate = true;
    if (crownPads.instanceColor) crownPads.instanceColor.needsUpdate = true;

    trunks.computeBoundingSphere();
    lowerPads.computeBoundingSphere();
    midPads.computeBoundingSphere();
    crownPads.computeBoundingSphere();
    group.add(trunks, lowerPads, midPads, crownPads);
  }

  // ---------------------------------------------------------------------------
  // 3. High-Altitude Alpine Fir / Cypress Spires (5.85 < h <= 10.6)
  // ---------------------------------------------------------------------------
  if (alpinePositions.length > 0) {
    const alpineTrunkGeo = new THREE.CylinderGeometry(0.04, 0.095, 1.56, 6);
    alpineTrunkGeo.translate(0, 0.76, 0);
    const alpineTrunkMat = new THREE.MeshStandardMaterial({
      color: 0x453830,
      roughness: 0.9,
      metalness: 0.02,
    });

    const coneLowGeo = new THREE.ConeGeometry(0.54, 0.82, 7);
    coneLowGeo.translate(0, 0.96, 0);
    const coneMidGeo = new THREE.ConeGeometry(0.41, 0.78, 7);
    coneMidGeo.translate(0, 1.44, 0);
    const coneTopGeo = new THREE.ConeGeometry(0.28, 0.74, 7);
    coneTopGeo.translate(0, 1.9, 0);

    const alpineMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.82,
      metalness: 0.04,
    });

    disposables.push(alpineTrunkGeo, alpineTrunkMat, coneLowGeo, coneMidGeo, coneTopGeo, alpineMat);

    const n = alpinePositions.length;
    const alpineTrunks = new THREE.InstancedMesh(alpineTrunkGeo, alpineTrunkMat, n);
    const coneLow = new THREE.InstancedMesh(coneLowGeo, alpineMat, n);
    const coneMid = new THREE.InstancedMesh(coneMidGeo, alpineMat, n);
    const coneTop = new THREE.InstancedMesh(coneTopGeo, alpineMat, n);

    alpineTrunks.castShadow = castShadow;
    coneLow.castShadow = castShadow;
    coneMid.castShadow = castShadow;
    coneTop.castShadow = castShadow;
    coneLow.receiveShadow = true;
    coneMid.receiveShadow = true;
    coneTop.receiveShadow = true;

    for (let i = 0; i < n; i++) {
      const p = alpinePositions[i];
      dummy.position.set(p.x, p.y - 0.14, p.z);
      dummy.rotation.set(0, p.rot, 0);
      dummy.scale.set(p.s * 0.92, p.s * 1.12, p.s * 0.92);
      dummy.updateMatrix();
      alpineTrunks.setMatrixAt(i, dummy.matrix);
      coneLow.setMatrixAt(i, dummy.matrix);
      coneMid.setMatrixAt(i, dummy.matrix);
      coneTop.setMatrixAt(i, dummy.matrix);

      // Deep cold azurite-spruce at base, transitioning to frost/snow-dusted crown near alpine summits
      const baseR = 0.06 + p.tint * 0.035;
      const baseG = 0.15 + p.tint * 0.06;
      const baseB = 0.19 + p.tint * 0.07;
      color.setRGB(baseR, baseG, baseB);
      coneLow.setColorAt(i, color);

      const midFrost = p.frost * 0.32;
      color.setRGB(
        baseR * (1 - midFrost) + 0.56 * midFrost,
        baseG * (1 - midFrost) + 0.62 * midFrost,
        baseB * (1 - midFrost) + 0.66 * midFrost,
      );
      coneMid.setColorAt(i, color);

      const topFrost = p.frost * 0.72;
      color.setRGB(
        baseR * (1 - topFrost) + 0.68 * topFrost,
        baseG * (1 - topFrost) + 0.72 * topFrost,
        baseB * (1 - topFrost) + 0.74 * topFrost,
      );
      coneTop.setColorAt(i, color);
    }

    alpineTrunks.instanceMatrix.needsUpdate = true;
    coneLow.instanceMatrix.needsUpdate = true;
    coneMid.instanceMatrix.needsUpdate = true;
    coneTop.instanceMatrix.needsUpdate = true;
    if (coneLow.instanceColor) coneLow.instanceColor.needsUpdate = true;
    if (coneMid.instanceColor) coneMid.instanceColor.needsUpdate = true;
    if (coneTop.instanceColor) coneTop.instanceColor.needsUpdate = true;

    alpineTrunks.computeBoundingSphere();
    coneLow.computeBoundingSphere();
    coneMid.computeBoundingSphere();
    coneTop.computeBoundingSphere();
    group.add(alpineTrunks, coneLow, coneMid, coneTop);
  }

  // ---------------------------------------------------------------------------
  // 4. Mountain & Desert Boulders
  // ---------------------------------------------------------------------------
  if (rockPositions.length > 0) {
    const rockGeo = new THREE.DodecahedronGeometry(0.75, 0);
    const rockMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.88,
      metalness: 0.06,
    });
    disposables.push(rockGeo, rockMat);

    const rocks = new THREE.InstancedMesh(rockGeo, rockMat, rockPositions.length);
    rocks.receiveShadow = true;
    for (let i = 0; i < rockPositions.length; i++) {
      const r = rockPositions[i];
      dummy.position.set(r.x, r.y - 0.15, r.z);
      dummy.rotation.set(r.rot * 0.3, r.rot, r.rot * 0.2);
      dummy.scale.set(r.sx, r.sy, r.sz);
      dummy.updateMatrix();
      rocks.setMatrixAt(i, dummy.matrix);
      const shade = 0.28 + (i % 7) * 0.025;
      color.setRGB(shade * 0.98, shade * 0.92, shade * 0.82);
      rocks.setColorAt(i, color);
    }
    rocks.instanceMatrix.needsUpdate = true;
    if (rocks.instanceColor) rocks.instanceColor.needsUpdate = true;
    rocks.computeBoundingSphere();
    group.add(rocks);
  }

  return {
    group,
    counts: {
      lowland: lowlandPositions.length,
      mid: midPositions.length,
      alpine: alpinePositions.length,
      rocks: rockPositions.length,
    },
    dispose: () => {
      for (const d of disposables) d.dispose();
    },
  };
}
