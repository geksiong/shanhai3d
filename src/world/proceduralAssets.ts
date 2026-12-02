import * as THREE from 'three';
import type { MonumentStyle, PlacementMode, ShanHaiEntity } from '../types/atlas';
import { getInlandSeaInfluence, getRiverCarveAndBank } from './hydrology';
import { getTerrainHeight, getUncarvedTerrainHeight } from './terrainMath';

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
  ringMesh: THREE.Mesh;
  beaconMesh: THREE.Mesh;
  hitProxy: THREE.Mesh;
  baseY: number;
  labelAnchor: THREE.Vector3;
  hubHaloMesh?: THREE.Mesh;
  riverMesh?: THREE.Mesh;
  tetherMesh?: THREE.Mesh;
  bloomScale: number;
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
  // U runs across river width (feathered alpha = 0 at edges so rivers NEVER look like tape).
  // V tiles seamlessly along river flow direction for continuous animated current.
  const [rfCanvas, rfCtx] = createCanvas(256, 256);
  rfCtx.clearRect(0, 0, 256, 256);

  // Base horizontal feathered water gradient (soft translucent banks so rivers never look like tape)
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

  // Seamless vertically-tiling flowing current filaments & silver silk foam streaks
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

  // Subtle darker depth filaments flanking channel center
  drawSeamlessStreak(rfCtx, 82, 7, 0.4, 5, 'rgba(92, 108, 112, 0.24)');
  drawSeamlessStreak(rfCtx, 174, 7, 2.3, 5, 'rgba(92, 108, 112, 0.24)');
  drawSeamlessStreak(rfCtx, 118, 5, 1.2, 4, 'rgba(110, 126, 128, 0.18)');
  drawSeamlessStreak(rfCtx, 144, 5, 4.1, 4, 'rgba(110, 126, 128, 0.18)');

  // Bright silk-shimmer current lines (creates vivid flowing motion when V scrolls)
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

  // Soft shoreline ripple foam along inner margins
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

  // Inner Four Seas channel ring (corresponds to r ~ 52 on 178x178 plane => ~299px)
  crCtx.strokeStyle = 'rgba(235, 220, 182, 0.34)';
  crCtx.lineWidth = 2;
  crCtx.setLineDash([12, 8]);
  crCtx.beginPath();
  crCtx.arc(cx, cy, 298, 0, Math.PI * 2);
  crCtx.stroke();
  crCtx.setLineDash([]);

  // Outer Great Wilderness horizon compass border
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

  // Degree tick marks around outer ocean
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

  // Cardinal classical characters along outer horizon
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
 * Shared material palette for composite monuments with calibrated PBR contrast
 * (matte carved stone roughness 0.82 vs lacquered wood 0.42 vs burnished bronze/gold 0.24).
 */
export interface MonumentMaterialLibrary {
  stone: THREE.MeshStandardMaterial;
  jade: THREE.MeshStandardMaterial;
  vermilion: THREE.MeshStandardMaterial;
  bronze: THREE.MeshStandardMaterial;
  gold: THREE.MeshStandardMaterial;
  darkSlate: THREE.MeshStandardMaterial;
  blossom: THREE.MeshStandardMaterial;
  sunGlow: THREE.MeshStandardMaterial;
  shadowMat: THREE.MeshBasicMaterial;
  hitProxyMat: THREE.MeshBasicMaterial;
  dispose: () => void;
}

export function createMonumentMaterials(
  contactShadowTex: THREE.CanvasTexture,
): MonumentMaterialLibrary {
  const stone = new THREE.MeshStandardMaterial({
    color: 0xd8cdb8,
    roughness: 0.84,
    metalness: 0.04,
  });
  const jade = new THREE.MeshStandardMaterial({
    color: 0x4b7d69,
    roughness: 0.34,
    metalness: 0.08,
  });
  const vermilion = new THREE.MeshStandardMaterial({
    color: 0xa62b22,
    roughness: 0.44,
    metalness: 0.08,
  });
  const bronze = new THREE.MeshStandardMaterial({
    color: 0x7e6542,
    roughness: 0.38,
    metalness: 0.72,
  });
  const gold = new THREE.MeshStandardMaterial({
    color: 0xd8aa4c,
    roughness: 0.24,
    metalness: 0.88,
  });
  const darkSlate = new THREE.MeshStandardMaterial({
    color: 0x2c3c48,
    roughness: 0.72,
    metalness: 0.14,
  });
  const blossom = new THREE.MeshStandardMaterial({
    color: 0xd7968a,
    roughness: 0.65,
    metalness: 0.02,
  });
  const sunGlow = new THREE.MeshStandardMaterial({
    color: 0xf4c45c,
    emissive: 0xd6891f,
    emissiveIntensity: 0.45,
    roughness: 0.22,
    metalness: 0.4,
  });
  const shadowMat = new THREE.MeshBasicMaterial({
    map: contactShadowTex,
    transparent: true,
    depthWrite: false,
    opacity: 0.75,
  });
  const hitProxyMat = new THREE.MeshBasicMaterial({
    transparent: true,
    opacity: 0,
    depthWrite: false,
  });

  return {
    stone,
    jade,
    vermilion,
    bronze,
    gold,
    darkSlate,
    blossom,
    sunGlow,
    shadowMat,
    hitProxyMat,
    dispose: () => {
      stone.dispose();
      jade.dispose();
      vermilion.dispose();
      bronze.dispose();
      gold.dispose();
      darkSlate.dispose();
      blossom.dispose();
      sunGlow.dispose();
      shadowMat.dispose();
      hitProxyMat.dispose();
    },
  };
}

/**
 * Builds a composite 5-10 part procedural 3D monument pivoted at bottom-center (y = 0)
 * so every entity sits flush on getTerrainHeight(x, z) with distinct silhouette and PBR craft.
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
  const baseY = Math.max(0.15, getTerrainHeight(x, z));
  root.position.set(x, baseY, z);

  // Grounded contact shadow disc
  const shadowDisc = new THREE.Mesh(new THREE.CircleGeometry(2.3, 24), mats.shadowMat);
  shadowDisc.rotation.x = -Math.PI / 2;
  shadowDisc.position.y = 0.04;
  root.add(shadowDisc);

  // Subtle base plinth embedded slightly into slope so nothing ever floats on hillsides
  const foundation = new THREE.Mesh(new THREE.CylinderGeometry(1.35, 1.75, 1.0, 8), mats.stone);
  foundation.position.y = -0.15;
  foundation.castShadow = castShadow;
  foundation.receiveShadow = true;
  root.add(foundation);

  // Status ring circling the plinth (updated dynamically for discovered / favorite / selected state)
  const ringMat = new THREE.MeshStandardMaterial({
    color: 0x8e7c62,
    roughness: 0.32,
    metalness: 0.75,
  });
  const ringMesh = new THREE.Mesh(new THREE.TorusGeometry(1.62, 0.09, 10, 32), ringMat);
  ringMesh.rotation.x = Math.PI / 2;
  ringMesh.position.y = 0.34;
  root.add(ringMesh);

  // Expandable hub indicator: subtle outer bronze-gold compass halo
  let hubHaloMesh: THREE.Mesh | undefined;
  if (isHub) {
    const haloMat = new THREE.MeshStandardMaterial({
      color: 0xc59a45,
      emissive: 0x5c4110,
      emissiveIntensity: 0.16,
      roughness: 0.28,
      metalness: 0.82,
    });
    hubHaloMesh = new THREE.Mesh(new THREE.TorusGeometry(2.22, 0.055, 8, 40), haloMat);
    hubHaloMesh.rotation.x = Math.PI / 2;
    hubHaloMesh.position.y = 0.22;
    root.add(hubHaloMesh);
  }

  // Build style-specific 4–9 part sculptural miniature
  const sculpture = buildSculptureByStyle(entity.monumentStyle, mats, castShadow);
  sculpture.position.y = 0.34;
  root.add(sculpture);

  // Top celestial finial orb that gently signifies discovery / selection
  const beaconMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(entity.accentHex),
    emissive: new THREE.Color(entity.accentHex),
    emissiveIntensity: 0.12,
    roughness: 0.22,
    metalness: 0.78,
  });
  const beaconMesh = new THREE.Mesh(new THREE.OctahedronGeometry(0.32, 0), beaconMat);
  beaconMesh.position.y = getBeaconHeight(entity.monumentStyle);
  root.add(beaconMesh);

  // Invisible generous raycast target cylinder for crisp click & hover picking
  const hitProxy = new THREE.Mesh(
    new THREE.CylinderGeometry(2.1, 2.1, 5.2, 12),
    mats.hitProxyMat,
  );
  hitProxy.position.y = 2.5;
  hitProxy.userData.entityId = entity.id;
  root.add(hitProxy);

  return {
    entityId: entity.id,
    placementMode: 'world',
    root,
    ringMesh,
    beaconMesh,
    hitProxy,
    baseY,
    labelAnchor: new THREE.Vector3(x, baseY + beaconMesh.position.y + 0.95, z),
    hubHaloMesh,
    bloomScale: 1,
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
  const maxSamples = 128;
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

    // Water surface sits recessed inside the carved valley trough (always >= 0.05 above sea plane)
    const waterY = Math.max(0.05, carvedH + 0.34);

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
  // so outer edges tuck softly into the valley banks while the center carries flowing current shimmer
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

    // Organic width profile: narrow mountain headwaters, subtle meander swell, flared estuary delta
    const meanderSwell = 1 + 0.14 * Math.sin(arcLength * 0.42 + p.t * 5.0);
    const deltaFlare = 1 + smoothstep(0.76, 1.0, p.t) * 0.48;
    const taper = (0.5 + Math.pow(p.t, 0.75) * 0.56) * meanderSwell * deltaFlare;
    const halfW = baseWidth * 0.5 * taper;
    const vCoord = arcLength * 0.18;

    for (let c = 0; c < cols; c++) {
      const u = colU[c];
      const lateral = (u * 2 - 1) * halfW;
      const vx = p.x + side.x * lateral;
      const vz = p.z + side.z * lateral;
      const isEdge = c === 0 || c === cols - 1;

      const bankTerrain = getTerrainHeight(vx, vz);
      const vy = isEdge
        ? Math.max(0.03, Math.min(p.y + 0.03, bankTerrain + 0.1))
        : Math.max(0.05, Math.max(p.y, bankTerrain + 0.14));

      const vIdx = i * cols + c;
      positions[vIdx * 3] = vx;
      positions[vIdx * 3 + 1] = vy;
      positions[vIdx * 3 + 2] = vz;

      uvs[vIdx * 2] = u;
      uvs[vIdx * 2 + 1] = vCoord;

      const edgeTint = isEdge ? 0.92 : 1.0;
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
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -2,
  });

  const riverMesh = new THREE.Mesh(ribbonGeo, riverMat);
  riverMesh.receiveShadow = true;
  riverMesh.renderOrder = 2;
  root.add(riverMesh);

  // Subtle carved jade & bronze waystone ring at river label midpoint
  const mx = entity.coordinates.x;
  const mz = entity.coordinates.z;
  const my = Math.max(0.24, getTerrainHeight(mx, mz) + 0.44);

  const ringMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(colorHex),
    roughness: 0.3,
    metalness: 0.72,
  });
  const ringMesh = new THREE.Mesh(new THREE.TorusGeometry(0.92, 0.08, 8, 24), ringMat);
  ringMesh.rotation.x = Math.PI / 2;
  ringMesh.position.set(mx, my + 0.06, mz);
  root.add(ringMesh);

  const beaconMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(colorHex),
    emissive: new THREE.Color(colorHex),
    emissiveIntensity: 0.2,
    roughness: 0.22,
    metalness: 0.75,
  });
  const beaconMesh = new THREE.Mesh(new THREE.OctahedronGeometry(0.28, 0), beaconMat);
  beaconMesh.position.set(mx, my + 0.85, mz);
  root.add(beaconMesh);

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
    ringMesh,
    beaconMesh,
    hitProxy,
    baseY: my,
    labelAnchor: new THREE.Vector3(mx, my + 1.55, mz),
    riverMesh,
    bloomScale: 1,
  };
}

/**
 * Builds a bronze-and-jade sea compass medallion resting gently on the outer Four Seas plane.
 */
export function buildSeaMarker(
  entity: ShanHaiEntity,
  mats: MonumentMaterialLibrary,
): MonumentHandle {
  const root = new THREE.Group();
  root.name = `sea-${entity.id}`;

  const { x, z } = entity.coordinates;
  const baseY = 0.16;
  root.position.set(x, baseY, z);

  // Outer carved bronze cartographic medallion ring
  const ringMat = new THREE.MeshStandardMaterial({
    color: 0xc59a45,
    roughness: 0.28,
    metalness: 0.82,
  });
  const ringMesh = new THREE.Mesh(new THREE.TorusGeometry(2.35, 0.11, 10, 36), ringMat);
  ringMesh.rotation.x = Math.PI / 2;
  ringMesh.position.y = 0.08;
  root.add(ringMesh);

  // Inner jade ring & cardinal compass needles
  const innerRing = new THREE.Mesh(new THREE.TorusGeometry(1.45, 0.07, 8, 28), mats.jade);
  innerRing.rotation.x = Math.PI / 2;
  innerRing.position.y = 0.06;
  root.add(innerRing);

  const crossBarGeo = new THREE.BoxGeometry(3.7, 0.06, 0.14);
  const nsBar = new THREE.Mesh(crossBarGeo, mats.bronze);
  nsBar.position.y = 0.06;
  root.add(nsBar);

  const ewBar = new THREE.Mesh(crossBarGeo, mats.bronze);
  ewBar.rotation.y = Math.PI / 2;
  ewBar.position.y = 0.06;
  root.add(ewBar);

  // Central gilded sea-beacon spire
  const beaconMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(entity.accentHex),
    emissive: new THREE.Color(entity.accentHex),
    emissiveIntensity: 0.22,
    roughness: 0.22,
    metalness: 0.8,
  });
  const beaconMesh = new THREE.Mesh(new THREE.OctahedronGeometry(0.42, 0), beaconMat);
  beaconMesh.position.y = 0.95;
  root.add(beaconMesh);

  // Generous clickable raycast disc/cylinder over open water
  const hitProxy = new THREE.Mesh(
    new THREE.CylinderGeometry(3.2, 3.2, 2.8, 14),
    mats.hitProxyMat,
  );
  hitProxy.position.y = 1.0;
  hitProxy.userData.entityId = entity.id;
  root.add(hitProxy);

  return {
    entityId: entity.id,
    placementMode: 'sea',
    root,
    ringMesh,
    beaconMesh,
    hitProxy,
    baseY,
    labelAnchor: new THREE.Vector3(x, baseY + 1.85, z),
    bloomScale: 1,
  };
}

/**
 * Builds a miniature nested satellite totem (scale 0.68) around a parent hub,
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
  const baseY = Math.max(0.15, getTerrainHeight(x, z));
  root.position.set(x, baseY, z);

  // Compact stone base plinth
  const foundation = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.25, 0.8, 8), mats.stone);
  foundation.position.y = -0.14;
  foundation.castShadow = castShadow;
  foundation.receiveShadow = true;
  root.add(foundation);

  const ringMat = new THREE.MeshStandardMaterial({
    color: 0xc59a45,
    roughness: 0.3,
    metalness: 0.78,
  });
  const ringMesh = new THREE.Mesh(new THREE.TorusGeometry(1.12, 0.075, 8, 28), ringMat);
  ringMesh.rotation.x = Math.PI / 2;
  ringMesh.position.y = 0.24;
  root.add(ringMesh);

  // Miniature 0.68x sculptural totem
  const sculpture = buildSculptureByStyle(entity.monumentStyle, mats, castShadow);
  sculpture.scale.setScalar(0.68);
  sculpture.position.y = 0.24;
  root.add(sculpture);

  const beaconMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(entity.accentHex),
    emissive: new THREE.Color(entity.accentHex),
    emissiveIntensity: 0.24,
    roughness: 0.22,
    metalness: 0.8,
  });
  const beaconMesh = new THREE.Mesh(new THREE.OctahedronGeometry(0.24, 0), beaconMat);
  beaconMesh.position.y = getBeaconHeight(entity.monumentStyle) * 0.68 + 0.28;
  root.add(beaconMesh);

  const hitProxy = new THREE.Mesh(
    new THREE.CylinderGeometry(1.55, 1.55, 3.8, 10),
    mats.hitProxyMat,
  );
  hitProxy.position.y = 1.8;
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
    ringMesh,
    beaconMesh,
    hitProxy,
    baseY,
    labelAnchor: new THREE.Vector3(x, baseY + beaconMesh.position.y + 0.72, z),
    tetherMesh,
    bloomScale: 0,
  };
}

function getBeaconHeight(style: MonumentStyle): number {
  switch (style) {
    case 'kunlun_citadel':
      return 4.55;
    case 'fusang_tree':
      return 4.65;
    case 'penglai_pavilion':
      return 4.35;
    case 'overseas_pavilion':
      return 4.25;
    case 'broken_pillar':
      return 4.4;
    case 'zhongshan_beacon':
      return 4.1;
    default:
      return 3.65;
  }
}

function buildSculptureByStyle(
  style: MonumentStyle,
  mats: MonumentMaterialLibrary,
  castShadow: boolean,
): THREE.Group {
  const g = new THREE.Group();
  const addPart = (mesh: THREE.Mesh, x: number, y: number, z: number) => {
    mesh.position.set(x, y, z);
    mesh.castShadow = castShadow;
    mesh.receiveShadow = true;
    g.add(mesh);
    return mesh;
  };

  if (style === 'kunlun_citadel') {
    // 3-tier imperial palace pagoda atop Mount Kunlun
    addPart(new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.3, 0.45, 6), mats.stone), 0, 0.22, 0);
    // Four crimson pillars
    const pillarGeo = new THREE.CylinderGeometry(0.09, 0.09, 1.25, 8);
    for (const [px, pz] of [
      [-0.55, -0.55],
      [0.55, -0.55],
      [-0.55, 0.55],
      [0.55, 0.55],
    ]) {
      addPart(new THREE.Mesh(pillarGeo, mats.vermilion), px, 1.05, pz);
    }
    // Lower pavilion core & golden eaves
    addPart(new THREE.Mesh(new THREE.BoxGeometry(0.92, 1.05, 0.92), mats.stone), 0, 0.98, 0);
    addPart(new THREE.Mesh(new THREE.ConeGeometry(1.55, 0.65, 4), mats.gold), 0, 1.88, 0).rotation.y =
      Math.PI / 4;
    // Upper chamber & crowning eave
    addPart(new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.8, 0.65), mats.vermilion), 0, 2.48, 0);
    addPart(new THREE.Mesh(new THREE.ConeGeometry(1.15, 0.6, 4), mats.gold), 0, 3.12, 0).rotation.y =
      Math.PI / 4;
    // Roof finial spire
    addPart(new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.12, 0.72, 8), mats.gold), 0, 3.68, 0);
    return g;
  }

  if (style === 'fusang_tree') {
    // Sculpted bronze-trunk solar mulberry tree with golden sun orbs
    addPart(new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.52, 2.0, 9), mats.bronze), -0.14, 1.0, 0);
    addPart(new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.42, 1.85, 9), mats.bronze), 0.2, 0.92, 0.1);
    // Spreading jade-malachite canopy tiers
    addPart(new THREE.Mesh(new THREE.DodecahedronGeometry(0.95, 1), mats.jade), -0.65, 2.3, 0.1).scale.set(1.25, 0.58, 1.05);
    addPart(new THREE.Mesh(new THREE.DodecahedronGeometry(0.9, 1), mats.jade), 0.72, 2.45, -0.15).scale.set(1.2, 0.55, 1.05);
    addPart(new THREE.Mesh(new THREE.DodecahedronGeometry(1.05, 1), mats.jade), 0, 3.05, 0).scale.set(1.3, 0.56, 1.15);
    // Golden solar orbs resting in branches
    const sunGeo = new THREE.SphereGeometry(0.24, 12, 12);
    for (const [sx, sy, sz] of [
      [-0.85, 2.65, 0.55],
      [0.88, 2.8, 0.35],
      [0, 3.55, 0],
      [-0.25, 2.55, -0.65],
    ]) {
      addPart(new THREE.Mesh(sunGeo, mats.sunGlow), sx, sy, sz);
    }
    return g;
  }

  if (style === 'penglai_pavilion') {
    // Sea-cliff hexagonal immortal tower
    addPart(new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.25, 0.65, 6), mats.darkSlate), 0, 0.32, 0);
    addPart(new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.76, 1.2, 6), mats.stone), 0, 1.22, 0);
    addPart(new THREE.Mesh(new THREE.ConeGeometry(1.38, 0.55, 6), mats.jade), 0, 2.02, 0);
    addPart(new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.52, 0.95, 6), mats.vermilion), 0, 2.62, 0);
    addPart(new THREE.Mesh(new THREE.ConeGeometry(1.02, 0.55, 6), mats.gold), 0, 3.3, 0);
    addPart(new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.09, 0.55, 8), mats.gold), 0, 3.72, 0);
    return g;
  }

  if (style === 'qingqiu_shrine') {
    // Traditional vermilion archway (Paifang) & jade incense cauldron
    addPart(new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.25, 0.8), mats.stone), 0, 0.12, 0);
    addPart(new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.14, 2.15, 8), mats.vermilion), -0.78, 1.2, 0);
    addPart(new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.14, 2.15, 8), mats.vermilion), 0.78, 1.2, 0);
    addPart(new THREE.Mesh(new THREE.BoxGeometry(2.05, 0.22, 0.24), mats.vermilion), 0, 2.18, 0);
    addPart(new THREE.Mesh(new THREE.BoxGeometry(2.45, 0.28, 0.62), mats.jade), 0, 2.48, 0);
    addPart(new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.24, 0.52, 10), mats.bronze), 0, 0.55, 0.1);
    return g;
  }

  if (style === 'zhongshan_beacon') {
    // Northern obsidian stepped cairn + coiled bronze sun-ring
    addPart(new THREE.Mesh(new THREE.CylinderGeometry(0.9, 1.25, 0.8, 6), mats.darkSlate), 0, 0.4, 0);
    addPart(new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.85, 0.9, 6), mats.darkSlate), 0, 1.22, 0);
    addPart(new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.52, 0.85, 6), mats.stone), 0, 2.02, 0);
    const coil = addPart(new THREE.Mesh(new THREE.TorusGeometry(0.86, 0.11, 10, 24), mats.vermilion), 0, 2.45, 0);
    coil.rotation.x = Math.PI * 0.18;
    addPart(new THREE.Mesh(new THREE.SphereGeometry(0.38, 14, 14), mats.sunGlow), 0, 2.9, 0);
    return g;
  }

  if (style === 'denglin_grove') {
    // Sacred peach tree on carved stone terrace
    addPart(new THREE.Mesh(new THREE.CylinderGeometry(1.05, 1.2, 0.35, 8), mats.stone), 0, 0.18, 0);
    addPart(new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.34, 1.75, 8), mats.bronze), 0, 1.15, 0);
    addPart(new THREE.Mesh(new THREE.DodecahedronGeometry(0.85, 1), mats.blossom), -0.45, 2.25, 0.18).scale.set(1.15, 0.68, 1.0);
    addPart(new THREE.Mesh(new THREE.DodecahedronGeometry(0.82, 1), mats.blossom), 0.52, 2.35, -0.15).scale.set(1.1, 0.66, 1.0);
    addPart(new THREE.Mesh(new THREE.DodecahedronGeometry(0.75, 1), mats.blossom), 0.05, 2.75, 0).scale.set(1.1, 0.65, 1.0);
    return g;
  }

  if (style === 'broken_pillar') {
    // Fractured cosmic pillar (Mount Buzhou / Mount Youdu) with tilted crown stone
    addPart(new THREE.Mesh(new THREE.CylinderGeometry(1.0, 1.32, 0.55, 6), mats.darkSlate), 0, 0.28, 0);
    addPart(new THREE.Mesh(new THREE.CylinderGeometry(0.64, 0.78, 1.9, 6), mats.darkSlate), -0.08, 1.45, 0);
    const brokenCrown = addPart(
      new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.62, 1.15, 6), mats.stone),
      0.24,
      2.85,
      0.08,
    );
    brokenCrown.rotation.z = -0.32;
    addPart(new THREE.Mesh(new THREE.TorusGeometry(0.88, 0.08, 8, 24), mats.gold), 0, 2.2, 0).rotation.x =
      Math.PI / 2.2;
    return g;
  }

  if (style === 'jade_altar') {
    // Stepped ritual jade & bronze bi-disc altar (Mount Taishi / Mount Danxue / Mount Gumi)
    addPart(new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.32, 1.9), mats.stone), 0, 0.16, 0);
    addPart(new THREE.Mesh(new THREE.BoxGeometry(1.38, 0.34, 1.38), mats.stone), 0, 0.48, 0);
    addPart(new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.56, 0.75, 8), mats.bronze), 0, 1.02, 0);
    const biDisc = addPart(
      new THREE.Mesh(new THREE.TorusGeometry(0.72, 0.22, 10, 26), mats.jade),
      0,
      2.15,
      0,
    );
    biDisc.rotation.y = Math.PI / 6;
    addPart(new THREE.Mesh(new THREE.SphereGeometry(0.24, 12, 12), mats.gold), 0, 2.15, 0);
    return g;
  }

  if (style === 'overseas_pavilion') {
    // Curved-eave maritime timber hall for Overseas Kingdoms (Gentlemen / Feathered Folk)
    addPart(new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.28, 0.4, 8), mats.stone), 0, 0.2, 0);
    addPart(new THREE.Mesh(new THREE.BoxGeometry(1.2, 1.15, 0.95), mats.stone), 0, 0.96, 0);
    addPart(new THREE.Mesh(new THREE.BoxGeometry(1.38, 0.18, 1.12), mats.vermilion), 0, 1.56, 0);
    addPart(new THREE.Mesh(new THREE.ConeGeometry(1.5, 0.75, 4), mats.jade), 0, 2.18, 0).rotation.y =
      Math.PI / 4;
    addPart(new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.14, 0.16), mats.gold), 0, 2.58, 0);
    addPart(new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 10), mats.gold), 0, 2.86, 0);
    return g;
  }

  if (style === 'avian_spirit') {
    // Sculpted bronze & gold avian totem crest on jade pedestal
    addPart(new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.85, 0.95, 8), mats.jade), 0, 0.48, 0);
    addPart(new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.42, 0.95, 8), mats.bronze), 0, 1.4, 0);
    // Swept bronze-gold wings
    const wingGeo = new THREE.BoxGeometry(1.35, 0.16, 0.52);
    const leftWing = addPart(new THREE.Mesh(wingGeo, mats.gold), -0.78, 2.1, 0);
    leftWing.rotation.z = 0.48;
    const rightWing = addPart(new THREE.Mesh(wingGeo, mats.gold), 0.78, 2.1, 0);
    rightWing.rotation.z = -0.48;
    // Crested head & vermilion plume
    addPart(new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.85, 6), mats.vermilion), 0, 2.48, 0.12);
    return g;
  }

  if (style === 'serpent_deity') {
    // Interlocking celestial armillary rings & carved jade stele core
    addPart(new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.88, 0.75, 8), mats.darkSlate), 0, 0.38, 0);
    addPart(new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.36, 1.45, 8), mats.jade), 0, 1.4, 0);
    const outerRing = addPart(
      new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.09, 10, 28), mats.gold),
      0,
      2.15,
      0,
    );
    outerRing.rotation.y = Math.PI / 5;
    const innerRing = addPart(
      new THREE.Mesh(new THREE.TorusGeometry(0.66, 0.08, 10, 24), mats.vermilion),
      0,
      2.15,
      0,
    );
    innerRing.rotation.x = Math.PI / 3;
    innerRing.rotation.y = -Math.PI / 4;
    return g;
  }

  // Default: 'guardian_beast' — Ceremonial bronze stele with twin jade horns & vermilion seal disc
  addPart(new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.55, 0.9), mats.stone), 0, 0.28, 0);
  addPart(new THREE.Mesh(new THREE.BoxGeometry(0.85, 1.55, 0.44), mats.bronze), 0, 1.32, 0);
  addPart(new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.14, 18), mats.vermilion), 0, 1.95, 0.25).rotation.x =
    Math.PI / 2;
  const hornGeo = new THREE.ConeGeometry(0.18, 0.9, 6);
  const leftHorn = addPart(new THREE.Mesh(hornGeo, mats.gold), -0.45, 2.38, 0);
  leftHorn.rotation.z = 0.35;
  const rightHorn = addPart(new THREE.Mesh(hornGeo, mats.gold), 0.45, 2.38, 0);
  rightHorn.rotation.z = -0.35;
  return g;
}

/**
 * Creates InstancedMesh classical Chinese mountain pines and mineral boulders
 * scattered organically across foothills while keeping clear of entity monuments.
 */
export function buildInstancedLandscapeProps(
  entities: readonly ShanHaiEntity[],
  castShadow: boolean,
): {
  group: THREE.Group;
  dispose: () => void;
} {
  const group = new THREE.Group();
  const pinePositions: Array<{ x: number; y: number; z: number; s: number; rot: number; tint: number }> = [];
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

  for (let i = 0; i < 960; i++) {
    const angle = rand() * Math.PI * 2;
    const radius = 3 + rand() * 74;
    const x = Math.cos(angle) * radius;
    const z = Math.sin(angle) * radius;
    const h = getTerrainHeight(x, z);

    // Keep pines and boulders out of carved river channels and inland sea basins
    const river = getRiverCarveAndBank(x, z);
    const inland = getInlandSeaInfluence(x, z);
    if (river.carveDepth > 0.14 || inland.insideBasin) continue;

    if (h > 0.85 && h < 7.6 && !isNearEntity(x, z, 3.6)) {
      pinePositions.push({
        x,
        y: h,
        z,
        s: 0.75 + rand() * 0.48,
        rot: rand() * Math.PI * 2,
        tint: rand(),
      });
    } else if (h > 0.4 && h < 10.2 && !isNearEntity(x, z, 3.0) && rockPositions.length < 180) {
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

  // Pine trunks & layered foliage crowns (3-part composite instanced look)
  const trunkGeo = new THREE.CylinderGeometry(0.08, 0.14, 1.15, 6);
  trunkGeo.translate(0, 0.52, 0);
  const trunkMat = new THREE.MeshStandardMaterial({
    color: 0x5d4a38,
    roughness: 0.88,
    metalness: 0.02,
  });

  const lowerCanopyGeo = new THREE.ConeGeometry(0.68, 0.78, 7);
  lowerCanopyGeo.translate(0, 1.2, 0);
  const upperCanopyGeo = new THREE.ConeGeometry(0.48, 0.68, 7);
  upperCanopyGeo.translate(0, 1.68, 0);

  const foliageMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.78,
    metalness: 0.04,
  });

  const count = pinePositions.length;
  const trunks = new THREE.InstancedMesh(trunkGeo, trunkMat, count);
  const lowerCanopies = new THREE.InstancedMesh(lowerCanopyGeo, foliageMat, count);
  const upperCanopies = new THREE.InstancedMesh(upperCanopyGeo, foliageMat, count);

  trunks.castShadow = castShadow;
  lowerCanopies.castShadow = castShadow;
  upperCanopies.castShadow = castShadow;
  lowerCanopies.receiveShadow = true;
  upperCanopies.receiveShadow = true;

  const dummy = new THREE.Object3D();
  const color = new THREE.Color();

  for (let i = 0; i < count; i++) {
    const p = pinePositions[i];
    dummy.position.set(p.x, p.y - 0.12, p.z);
    dummy.rotation.set(0, p.rot, 0);
    dummy.scale.setScalar(p.s);
    dummy.updateMatrix();
    trunks.setMatrixAt(i, dummy.matrix);
    lowerCanopies.setMatrixAt(i, dummy.matrix);
    upperCanopies.setMatrixAt(i, dummy.matrix);

    // Deep ink-pine & malachite tint variation
    color.setRGB(0.08 + p.tint * 0.05, 0.21 + p.tint * 0.08, 0.15 + p.tint * 0.06);
    lowerCanopies.setColorAt(i, color);
    color.offsetHSL(0, 0.02, 0.03);
    upperCanopies.setColorAt(i, color);
  }

  trunks.instanceMatrix.needsUpdate = true;
  lowerCanopies.instanceMatrix.needsUpdate = true;
  upperCanopies.instanceMatrix.needsUpdate = true;
  if (lowerCanopies.instanceColor) lowerCanopies.instanceColor.needsUpdate = true;
  if (upperCanopies.instanceColor) upperCanopies.instanceColor.needsUpdate = true;

  trunks.computeBoundingSphere();
  lowerCanopies.computeBoundingSphere();
  upperCanopies.computeBoundingSphere();

  group.add(trunks, lowerCanopies, upperCanopies);

  // Mountain boulders
  const rockGeo = new THREE.DodecahedronGeometry(0.75, 0);
  const rockMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.88,
    metalness: 0.06,
  });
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

  return {
    group,
    dispose: () => {
      trunkGeo.dispose();
      trunkMat.dispose();
      lowerCanopyGeo.dispose();
      upperCanopyGeo.dispose();
      foliageMat.dispose();
      rockGeo.dispose();
      rockMat.dispose();
    },
  };
}
