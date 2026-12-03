import * as THREE from 'three';

/**
 * Rich PBR Material & Procedural Texture Library calibrated for Shan Hai Jing
 * creatures, deities, sacred trees, and classical architecture.
 * Headless-safe (skips CanvasTexture generation when `document` is absent in Node unit tests).
 */
export interface MonumentMaterialLibrary {
  // Architectural & Mineral
  stone: THREE.MeshStandardMaterial;
  marble: THREE.MeshStandardMaterial;
  jade: THREE.MeshStandardMaterial;
  jadeLight: THREE.MeshStandardMaterial;
  vermilion: THREE.MeshStandardMaterial;
  crimson: THREE.MeshStandardMaterial;
  bronze: THREE.MeshStandardMaterial;
  gold: THREE.MeshStandardMaterial;
  silver: THREE.MeshStandardMaterial;
  darkSlate: THREE.MeshStandardMaterial;
  obsidian: THREE.MeshStandardMaterial;
  roofJade: THREE.MeshStandardMaterial;
  roofGold: THREE.MeshStandardMaterial;
  roofSlate: THREE.MeshStandardMaterial;

  // Botanical & Elemental
  bark: THREE.MeshStandardMaterial;
  redBark: THREE.MeshStandardMaterial;
  purpleBark: THREE.MeshStandardMaterial;
  foliage: THREE.MeshStandardMaterial;
  blossom: THREE.MeshStandardMaterial;
  goldBlossom: THREE.MeshStandardMaterial;
  crimsonBlossom: THREE.MeshStandardMaterial;
  sunGlow: THREE.MeshStandardMaterial;
  fireGlow: THREE.MeshStandardMaterial;
  waterCrystal: THREE.MeshStandardMaterial;
  sandGold: THREE.MeshStandardMaterial;

  // Organic Fur, Hide & Skin
  skin: THREE.MeshStandardMaterial;
  skinBronze: THREE.MeshStandardMaterial;
  ivoryFur: THREE.MeshStandardMaterial;
  snowWhite: THREE.MeshStandardMaterial;
  tigerFur: THREE.MeshStandardMaterial;
  leopardFur: THREE.MeshStandardMaterial;
  boarHide: THREE.MeshStandardMaterial;
  azureOxHide: THREE.MeshStandardMaterial;
  darkHide: THREE.MeshStandardMaterial;
  woolCream: THREE.MeshStandardMaterial;
  cinnabarTip: THREE.MeshStandardMaterial;
  hairDark: THREE.MeshStandardMaterial;
  hairCrimson: THREE.MeshStandardMaterial;

  // Scales & Plumage
  crimsonScale: THREE.MeshStandardMaterial;
  emeraldScale: THREE.MeshStandardMaterial;
  indigoScale: THREE.MeshStandardMaterial;
  ochreScale: THREE.MeshStandardMaterial;
  baSnakeScale: THREE.MeshStandardMaterial;
  tortoiseShell: THREE.MeshStandardMaterial;
  fiveColorPlumage: THREE.MeshStandardMaterial;
  azurePlumage: THREE.MeshStandardMaterial;
  bifangPlumage: THREE.MeshStandardMaterial;
  crowPlumage: THREE.MeshStandardMaterial;
  emeraldPlumage: THREE.MeshStandardMaterial;
  goldPlumage: THREE.MeshStandardMaterial;

  // Anatomical Accents
  eyeDark: THREE.MeshStandardMaterial;
  eyeWhite: THREE.MeshStandardMaterial;
  eyeGold: THREE.MeshStandardMaterial;
  eyeRed: THREE.MeshStandardMaterial;
  ivoryHorn: THREE.MeshStandardMaterial;
  clawDark: THREE.MeshStandardMaterial;

  // Utility
  shadowMat: THREE.MeshBasicMaterial;
  hitProxyMat: THREE.MeshBasicMaterial;
  dispose: () => void;
}

function makeCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] | null {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  return [canvas, ctx];
}

function finalizeTexture(
  canvas: HTMLCanvasElement,
  isColor: boolean,
  repeatX = 1,
  repeatY = 1,
  maxAniso = 4,
): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  if (isColor) {
    tex.colorSpace = THREE.SRGBColorSpace;
  }
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = Math.min(maxAniso, 8);
  return tex;
}

function buildScaleBumpTexture(maxAniso: number): THREE.CanvasTexture | null {
  const pair = makeCanvas(128, 128);
  if (!pair) return null;
  const [canvas, ctx] = pair;
  ctx.fillStyle = '#5a5a5a';
  ctx.fillRect(0, 0, 128, 128);
  const r = 10;
  for (let row = -1; row < 14; row++) {
    const y = row * 10;
    const xOff = (row % 2) * 10;
    for (let col = -1; col < 9; col++) {
      const x = col * 20 + xOff;
      const g = ctx.createRadialGradient(x, y - 2, 1, x, y, r);
      g.addColorStop(0, '#ededed');
      g.addColorStop(0.7, '#9e9e9e');
      g.addColorStop(1, '#343434');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  return finalizeTexture(canvas, false, 3, 5, maxAniso);
}

function buildFurBumpTexture(maxAniso: number): THREE.CanvasTexture | null {
  const pair = makeCanvas(128, 128);
  if (!pair) return null;
  const [canvas, ctx] = pair;
  ctx.fillStyle = '#7c7c7c';
  ctx.fillRect(0, 0, 128, 128);
  for (let i = 0; i < 650; i++) {
    const x = (i * 53) % 128;
    const y = (i * 97) % 128;
    const len = 7 + (i % 10);
    const v = 90 + ((i * 31) % 80);
    ctx.strokeStyle = `rgb(${v},${v},${v})`;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + ((i % 3) - 1) * 2, y + len);
    ctx.stroke();
  }
  return finalizeTexture(canvas, false, 2, 2, maxAniso);
}

function buildTigerColorTexture(maxAniso: number): THREE.CanvasTexture | null {
  const pair = makeCanvas(128, 128);
  if (!pair) return null;
  const [canvas, ctx] = pair;
  const grad = ctx.createLinearGradient(0, 0, 0, 128);
  grad.addColorStop(0, '#d88c34');
  grad.addColorStop(0.55, '#c97626');
  grad.addColorStop(1, '#ebd4ad');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);

  // Organic dark tiger stripes
  ctx.strokeStyle = '#231914';
  ctx.lineCap = 'round';
  for (let i = 0; i < 9; i++) {
    const x = 8 + i * 14;
    ctx.lineWidth = 4.5 + (i % 3);
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.quadraticCurveTo(x + (i % 2 === 0 ? 7 : -7), 44, x - 2, 92);
    ctx.stroke();
  }
  return finalizeTexture(canvas, true, 2, 1, maxAniso);
}

function buildLeopardColorTexture(maxAniso: number): THREE.CanvasTexture | null {
  const pair = makeCanvas(128, 128);
  if (!pair) return null;
  const [canvas, ctx] = pair;
  ctx.fillStyle = '#cfa052';
  ctx.fillRect(0, 0, 128, 128);
  for (let i = 0; i < 42; i++) {
    const x = (i * 41 + 13) % 128;
    const y = (i * 67 + 9) % 128;
    const rx = 4 + (i % 3);
    const ry = 3.5 + ((i + 1) % 3);
    ctx.strokeStyle = '#2c1e14';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, (i % 5) * 0.4, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = '#9f6c30';
    ctx.fill();
  }
  return finalizeTexture(canvas, true, 2, 2, maxAniso);
}

function buildBaSnakeColorTexture(maxAniso: number): THREE.CanvasTexture | null {
  // Shan Hai Jing: "其为蛇青黄赤黑" (azure, yellow, crimson, and black scales)
  const pair = makeCanvas(128, 128);
  if (!pair) return null;
  const [canvas, ctx] = pair;
  ctx.fillStyle = '#1b2226';
  ctx.fillRect(0, 0, 128, 128);
  const bands = ['#1c4d4a', '#c99c3c', '#9c2d23', '#1d2428'];
  for (let i = 0; i < 8; i++) {
    ctx.fillStyle = bands[i % bands.length];
    ctx.fillRect(0, i * 16, 128, 13);
    // Diamond dorsal markings
    ctx.fillStyle = bands[(i + 1) % bands.length];
    for (let x = 8; x < 128; x += 24) {
      ctx.beginPath();
      ctx.moveTo(x, i * 16 + 2);
      ctx.lineTo(x + 7, i * 16 + 8);
      ctx.lineTo(x, i * 16 + 14);
      ctx.lineTo(x - 7, i * 16 + 8);
      ctx.closePath();
      ctx.fill();
    }
  }
  return finalizeTexture(canvas, true, 1, 5, maxAniso);
}

function buildFiveColorPlumageTexture(maxAniso: number): THREE.CanvasTexture | null {
  // Fenghuang: five colors — cinnabar, malachite, azurite, ivory, gold
  const pair = makeCanvas(128, 128);
  if (!pair) return null;
  const [canvas, ctx] = pair;
  const g = ctx.createLinearGradient(0, 0, 128, 128);
  g.addColorStop(0, '#c03526');
  g.addColorStop(0.28, '#e1ae45');
  g.addColorStop(0.54, '#2d775d');
  g.addColorStop(0.78, '#285678');
  g.addColorStop(1, '#ede4d0');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  // Feather barbs & eye-spots
  ctx.strokeStyle = 'rgba(255, 245, 220, 0.32)';
  ctx.lineWidth = 1.2;
  for (let y = 6; y < 128; y += 10) {
    for (let x = 4; x < 128; x += 16) {
      ctx.beginPath();
      ctx.arc(x + ((y / 10) % 2) * 8, y, 6, Math.PI * 0.1, Math.PI * 0.9);
      ctx.stroke();
    }
  }
  return finalizeTexture(canvas, true, 1, 1, maxAniso);
}

function buildBifangPlumageTexture(maxAniso: number): THREE.CanvasTexture | null {
  // Bifang: "赤文青质" (crimson markings upon azure plumage)
  const pair = makeCanvas(128, 128);
  if (!pair) return null;
  const [canvas, ctx] = pair;
  ctx.fillStyle = '#255873';
  ctx.fillRect(0, 0, 128, 128);
  ctx.strokeStyle = '#cf3c28';
  ctx.lineWidth = 3.2;
  ctx.lineCap = 'round';
  for (let i = 0; i < 22; i++) {
    const x = (i * 29 + 7) % 128;
    const y = (i * 47 + 5) % 128;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + 8, y + 7, x + 2, y + 18);
    ctx.stroke();
  }
  return finalizeTexture(canvas, true, 2, 2, maxAniso);
}

function buildRoofTileBumpTexture(maxAniso: number): THREE.CanvasTexture | null {
  const pair = makeCanvas(128, 128);
  if (!pair) return null;
  const [canvas, ctx] = pair;
  ctx.fillStyle = '#707070';
  ctx.fillRect(0, 0, 128, 128);
  for (let x = 0; x < 128; x += 8) {
    const g = ctx.createLinearGradient(x, 0, x + 8, 0);
    g.addColorStop(0, '#3a3a3a');
    g.addColorStop(0.5, '#dcdcdc');
    g.addColorStop(1, '#3a3a3a');
    ctx.fillStyle = g;
    ctx.fillRect(x, 0, 8, 128);
  }
  ctx.strokeStyle = '#383838';
  ctx.lineWidth = 1.5;
  for (let y = 16; y < 128; y += 16) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(128, y);
    ctx.stroke();
  }
  return finalizeTexture(canvas, false, 4, 2, maxAniso);
}

function buildBarkBumpTexture(maxAniso: number): THREE.CanvasTexture | null {
  const pair = makeCanvas(128, 128);
  if (!pair) return null;
  const [canvas, ctx] = pair;
  ctx.fillStyle = '#787878';
  ctx.fillRect(0, 0, 128, 128);
  for (let i = 0; i < 90; i++) {
    const x = (i * 19) % 128;
    ctx.strokeStyle = i % 2 === 0 ? '#404040' : '#bdbdbd';
    ctx.lineWidth = 1.5 + (i % 3);
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.bezierCurveTo(x + 5, 42, x - 5, 86, x + 2, 128);
    ctx.stroke();
  }
  return finalizeTexture(canvas, false, 2, 3, maxAniso);
}

function buildStoneBumpTexture(maxAniso: number): THREE.CanvasTexture | null {
  const pair = makeCanvas(128, 128);
  if (!pair) return null;
  const [canvas, ctx] = pair;
  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, 128, 128);
  for (let i = 0; i < 480; i++) {
    const x = (i * 37) % 128;
    const y = (i * 71) % 128;
    const v = 96 + ((i * 23) % 64);
    ctx.fillStyle = `rgb(${v},${v},${v})`;
    ctx.fillRect(x, y, 2 + (i % 3), 2 + ((i + 1) % 3));
  }
  return finalizeTexture(canvas, false, 2, 2, maxAniso);
}

function buildTortoiseShellTexture(maxAniso: number): THREE.CanvasTexture | null {
  const pair = makeCanvas(128, 128);
  if (!pair) return null;
  const [canvas, ctx] = pair;
  ctx.fillStyle = '#334232';
  ctx.fillRect(0, 0, 128, 128);
  ctx.strokeStyle = '#7f724c';
  ctx.lineWidth = 2.5;
  const r = 18;
  for (let row = 0; row < 5; row++) {
    for (let col = 0; col < 5; col++) {
      const cx = col * 30 + (row % 2) * 15;
      const cy = row * 26;
      ctx.beginPath();
      for (let k = 0; k < 6; k++) {
        const a = (k / 6) * Math.PI * 2 + Math.PI / 6;
        const px = cx + Math.cos(a) * r;
        const py = cy + Math.sin(a) * r;
        if (k === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.stroke();
    }
  }
  return finalizeTexture(canvas, true, 1, 1, maxAniso);
}

export function createMonumentMaterials(
  contactShadowTex?: THREE.CanvasTexture | null,
  maxAnisotropy = 4,
): MonumentMaterialLibrary {
  const ownedTextures: THREE.Texture[] = [];
  const track = <T extends THREE.Texture | null>(t: T): T => {
    if (t) ownedTextures.push(t);
    return t;
  };

  const scaleBump = track(buildScaleBumpTexture(maxAnisotropy));
  const furBump = track(buildFurBumpTexture(maxAnisotropy));
  const tigerMap = track(buildTigerColorTexture(maxAnisotropy));
  const leopardMap = track(buildLeopardColorTexture(maxAnisotropy));
  const baSnakeMap = track(buildBaSnakeColorTexture(maxAnisotropy));
  const fiveColorMap = track(buildFiveColorPlumageTexture(maxAnisotropy));
  const bifangMap = track(buildBifangPlumageTexture(maxAnisotropy));
  const roofTileBump = track(buildRoofTileBumpTexture(maxAnisotropy));
  const barkBump = track(buildBarkBumpTexture(maxAnisotropy));
  const stoneBump = track(buildStoneBumpTexture(maxAnisotropy));
  const tortoiseMap = track(buildTortoiseShellTexture(maxAnisotropy));

  const stone = new THREE.MeshStandardMaterial({
    color: 0xd8cdb8,
    roughness: 0.86,
    metalness: 0.04,
    bumpMap: stoneBump,
    bumpScale: 0.06,
  });
  const marble = new THREE.MeshStandardMaterial({
    color: 0xece6d8,
    roughness: 0.42,
    metalness: 0.05,
    bumpMap: stoneBump,
    bumpScale: 0.025,
  });
  const jade = new THREE.MeshStandardMaterial({
    color: 0x3f7a64,
    roughness: 0.28,
    metalness: 0.08,
  });
  const jadeLight = new THREE.MeshStandardMaterial({
    color: 0x7cb89e,
    roughness: 0.26,
    metalness: 0.06,
  });
  const vermilion = new THREE.MeshStandardMaterial({
    color: 0xa62b22,
    roughness: 0.42,
    metalness: 0.08,
  });
  const crimson = new THREE.MeshStandardMaterial({
    color: 0xbe3424,
    roughness: 0.38,
    metalness: 0.1,
  });
  const bronze = new THREE.MeshStandardMaterial({
    color: 0x7a603e,
    roughness: 0.34,
    metalness: 0.78,
  });
  const gold = new THREE.MeshStandardMaterial({
    color: 0xd9ac4e,
    roughness: 0.22,
    metalness: 0.9,
  });
  const silver = new THREE.MeshStandardMaterial({
    color: 0xd0d6db,
    roughness: 0.24,
    metalness: 0.85,
  });
  const darkSlate = new THREE.MeshStandardMaterial({
    color: 0x2a3945,
    roughness: 0.74,
    metalness: 0.12,
    bumpMap: stoneBump,
    bumpScale: 0.08,
  });
  const obsidian = new THREE.MeshStandardMaterial({
    color: 0x161d24,
    roughness: 0.28,
    metalness: 0.22,
    bumpMap: stoneBump,
    bumpScale: 0.05,
  });
  const roofJade = new THREE.MeshStandardMaterial({
    color: 0x356d5c,
    roughness: 0.32,
    metalness: 0.14,
    bumpMap: roofTileBump,
    bumpScale: 0.08,
  });
  const roofGold = new THREE.MeshStandardMaterial({
    color: 0xd8a642,
    roughness: 0.24,
    metalness: 0.78,
    bumpMap: roofTileBump,
    bumpScale: 0.08,
  });
  const roofSlate = new THREE.MeshStandardMaterial({
    color: 0x2f3f4c,
    roughness: 0.46,
    metalness: 0.16,
    bumpMap: roofTileBump,
    bumpScale: 0.08,
  });

  const bark = new THREE.MeshStandardMaterial({
    color: 0x5c4330,
    roughness: 0.86,
    metalness: 0.04,
    bumpMap: barkBump,
    bumpScale: 0.1,
  });
  const redBark = new THREE.MeshStandardMaterial({
    color: 0x853425,
    roughness: 0.78,
    metalness: 0.06,
    bumpMap: barkBump,
    bumpScale: 0.1,
  });
  const purpleBark = new THREE.MeshStandardMaterial({
    color: 0x58365c,
    roughness: 0.72,
    metalness: 0.1,
    bumpMap: barkBump,
    bumpScale: 0.09,
  });
  const foliage = new THREE.MeshStandardMaterial({
    color: 0x2f684e,
    roughness: 0.74,
    metalness: 0.04,
    bumpMap: furBump,
    bumpScale: 0.05,
  });
  const blossom = new THREE.MeshStandardMaterial({
    color: 0xe2a09a,
    roughness: 0.64,
    metalness: 0.02,
  });
  const goldBlossom = new THREE.MeshStandardMaterial({
    color: 0xecc24c,
    emissive: 0x8a6412,
    emissiveIntensity: 0.22,
    roughness: 0.46,
    metalness: 0.08,
  });
  const crimsonBlossom = new THREE.MeshStandardMaterial({
    color: 0xd43d2d,
    emissive: 0x7a1a10,
    emissiveIntensity: 0.28,
    roughness: 0.44,
    metalness: 0.06,
  });
  const sunGlow = new THREE.MeshStandardMaterial({
    color: 0xf9cd62,
    emissive: 0xe68f1e,
    emissiveIntensity: 0.65,
    roughness: 0.2,
    metalness: 0.32,
  });
  const fireGlow = new THREE.MeshStandardMaterial({
    color: 0xf47936,
    emissive: 0xd63c12,
    emissiveIntensity: 0.62,
    roughness: 0.28,
    metalness: 0.12,
  });
  const waterCrystal = new THREE.MeshStandardMaterial({
    color: 0x3b8692,
    roughness: 0.18,
    metalness: 0.28,
  });
  const sandGold = new THREE.MeshStandardMaterial({
    color: 0xd5b16d,
    roughness: 0.88,
    metalness: 0.04,
    bumpMap: stoneBump,
    bumpScale: 0.06,
  });

  // Organic Fur, Hide & Skin
  const skin = new THREE.MeshStandardMaterial({
    color: 0xe4c6a8,
    roughness: 0.56,
    metalness: 0.03,
  });
  const skinBronze = new THREE.MeshStandardMaterial({
    color: 0xb67b54,
    roughness: 0.52,
    metalness: 0.12,
  });
  const ivoryFur = new THREE.MeshStandardMaterial({
    color: 0xf1e8d6,
    roughness: 0.84,
    metalness: 0.02,
    bumpMap: furBump,
    bumpScale: 0.06,
  });
  const snowWhite = new THREE.MeshStandardMaterial({
    color: 0xf6f4ee,
    roughness: 0.78,
    metalness: 0.03,
    bumpMap: furBump,
    bumpScale: 0.05,
  });
  const tigerFur = new THREE.MeshStandardMaterial({
    color: tigerMap ? 0xffffff : 0xcf7f2e,
    map: tigerMap,
    roughness: 0.82,
    metalness: 0.02,
    bumpMap: furBump,
    bumpScale: 0.07,
  });
  const leopardFur = new THREE.MeshStandardMaterial({
    color: leopardMap ? 0xffffff : 0xcfa052,
    map: leopardMap,
    roughness: 0.82,
    metalness: 0.02,
    bumpMap: furBump,
    bumpScale: 0.07,
  });
  const boarHide = new THREE.MeshStandardMaterial({
    color: 0x8d6945,
    roughness: 0.86,
    metalness: 0.03,
    bumpMap: furBump,
    bumpScale: 0.08,
  });
  const azureOxHide = new THREE.MeshStandardMaterial({
    color: 0x3b6073,
    roughness: 0.74,
    metalness: 0.08,
    bumpMap: furBump,
    bumpScale: 0.07,
  });
  const darkHide = new THREE.MeshStandardMaterial({
    color: 0x2b2826,
    roughness: 0.82,
    metalness: 0.05,
    bumpMap: furBump,
    bumpScale: 0.07,
  });
  const woolCream = new THREE.MeshStandardMaterial({
    color: 0xdfd3be,
    roughness: 0.92,
    metalness: 0.01,
    bumpMap: furBump,
    bumpScale: 0.09,
  });
  const cinnabarTip = new THREE.MeshStandardMaterial({
    color: 0xc43b2a,
    roughness: 0.74,
    metalness: 0.03,
    bumpMap: furBump,
    bumpScale: 0.05,
  });
  const hairDark = new THREE.MeshStandardMaterial({
    color: 0x1e1d20,
    roughness: 0.68,
    metalness: 0.08,
  });
  const hairCrimson = new THREE.MeshStandardMaterial({
    color: 0xa6261d,
    roughness: 0.62,
    metalness: 0.08,
  });

  // Scales & Plumage
  const crimsonScale = new THREE.MeshStandardMaterial({
    color: 0xb92f22,
    roughness: 0.34,
    metalness: 0.18,
    bumpMap: scaleBump,
    bumpScale: 0.09,
  });
  const emeraldScale = new THREE.MeshStandardMaterial({
    color: 0x2c6e58,
    roughness: 0.32,
    metalness: 0.2,
    bumpMap: scaleBump,
    bumpScale: 0.09,
  });
  const indigoScale = new THREE.MeshStandardMaterial({
    color: 0x24465c,
    roughness: 0.34,
    metalness: 0.22,
    bumpMap: scaleBump,
    bumpScale: 0.09,
  });
  const ochreScale = new THREE.MeshStandardMaterial({
    color: 0xb6863c,
    roughness: 0.34,
    metalness: 0.24,
    bumpMap: scaleBump,
    bumpScale: 0.09,
  });
  const baSnakeScale = new THREE.MeshStandardMaterial({
    color: baSnakeMap ? 0xffffff : 0x274d44,
    map: baSnakeMap,
    roughness: 0.32,
    metalness: 0.22,
    bumpMap: scaleBump,
    bumpScale: 0.1,
  });
  const tortoiseShell = new THREE.MeshStandardMaterial({
    color: tortoiseMap ? 0xffffff : 0x3b4a36,
    map: tortoiseMap,
    roughness: 0.56,
    metalness: 0.08,
    bumpMap: stoneBump,
    bumpScale: 0.08,
  });
  const fiveColorPlumage = new THREE.MeshStandardMaterial({
    color: fiveColorMap ? 0xffffff : 0xc03526,
    map: fiveColorMap,
    roughness: 0.46,
    metalness: 0.14,
    bumpMap: furBump,
    bumpScale: 0.05,
  });
  const azurePlumage = new THREE.MeshStandardMaterial({
    color: 0x286f86,
    roughness: 0.46,
    metalness: 0.14,
    bumpMap: furBump,
    bumpScale: 0.05,
  });
  const bifangPlumage = new THREE.MeshStandardMaterial({
    color: bifangMap ? 0xffffff : 0x255873,
    map: bifangMap,
    roughness: 0.48,
    metalness: 0.12,
    bumpMap: furBump,
    bumpScale: 0.05,
  });
  const crowPlumage = new THREE.MeshStandardMaterial({
    color: 0x262d36,
    roughness: 0.52,
    metalness: 0.16,
    bumpMap: furBump,
    bumpScale: 0.05,
  });
  const emeraldPlumage = new THREE.MeshStandardMaterial({
    color: 0x2a765c,
    roughness: 0.48,
    metalness: 0.14,
    bumpMap: furBump,
    bumpScale: 0.05,
  });
  const goldPlumage = new THREE.MeshStandardMaterial({
    color: 0xdca742,
    roughness: 0.38,
    metalness: 0.34,
    bumpMap: furBump,
    bumpScale: 0.05,
  });

  // Anatomical Accents
  const eyeDark = new THREE.MeshStandardMaterial({
    color: 0x101114,
    roughness: 0.1,
    metalness: 0.12,
  });
  const eyeWhite = new THREE.MeshStandardMaterial({
    color: 0xf7f5ef,
    roughness: 0.16,
    metalness: 0.02,
  });
  const eyeGold = new THREE.MeshStandardMaterial({
    color: 0xf7cf52,
    emissive: 0xd8931a,
    emissiveIntensity: 0.55,
    roughness: 0.14,
    metalness: 0.25,
  });
  const eyeRed = new THREE.MeshStandardMaterial({
    color: 0xd92d20,
    emissive: 0x991b14,
    emissiveIntensity: 0.45,
    roughness: 0.14,
    metalness: 0.15,
  });
  const ivoryHorn = new THREE.MeshStandardMaterial({
    color: 0xede5d2,
    roughness: 0.34,
    metalness: 0.06,
  });
  const clawDark = new THREE.MeshStandardMaterial({
    color: 0x2a2420,
    roughness: 0.26,
    metalness: 0.18,
  });

  const shadowMat = new THREE.MeshBasicMaterial({
    map: contactShadowTex ?? undefined,
    transparent: true,
    depthWrite: false,
    opacity: 0.75,
  });
  const hitProxyMat = new THREE.MeshBasicMaterial({
    transparent: true,
    opacity: 0,
    depthWrite: false,
  });

  const allMaterials: THREE.Material[] = [
    stone,
    marble,
    jade,
    jadeLight,
    vermilion,
    crimson,
    bronze,
    gold,
    silver,
    darkSlate,
    obsidian,
    roofJade,
    roofGold,
    roofSlate,
    bark,
    redBark,
    purpleBark,
    foliage,
    blossom,
    goldBlossom,
    crimsonBlossom,
    sunGlow,
    fireGlow,
    waterCrystal,
    sandGold,
    skin,
    skinBronze,
    ivoryFur,
    snowWhite,
    tigerFur,
    leopardFur,
    boarHide,
    azureOxHide,
    darkHide,
    woolCream,
    cinnabarTip,
    hairDark,
    hairCrimson,
    crimsonScale,
    emeraldScale,
    indigoScale,
    ochreScale,
    baSnakeScale,
    tortoiseShell,
    fiveColorPlumage,
    azurePlumage,
    bifangPlumage,
    crowPlumage,
    emeraldPlumage,
    goldPlumage,
    eyeDark,
    eyeWhite,
    eyeGold,
    eyeRed,
    ivoryHorn,
    clawDark,
    shadowMat,
    hitProxyMat,
  ];

  return {
    stone,
    marble,
    jade,
    jadeLight,
    vermilion,
    crimson,
    bronze,
    gold,
    silver,
    darkSlate,
    obsidian,
    roofJade,
    roofGold,
    roofSlate,
    bark,
    redBark,
    purpleBark,
    foliage,
    blossom,
    goldBlossom,
    crimsonBlossom,
    sunGlow,
    fireGlow,
    waterCrystal,
    sandGold,
    skin,
    skinBronze,
    ivoryFur,
    snowWhite,
    tigerFur,
    leopardFur,
    boarHide,
    azureOxHide,
    darkHide,
    woolCream,
    cinnabarTip,
    hairDark,
    hairCrimson,
    crimsonScale,
    emeraldScale,
    indigoScale,
    ochreScale,
    baSnakeScale,
    tortoiseShell,
    fiveColorPlumage,
    azurePlumage,
    bifangPlumage,
    crowPlumage,
    emeraldPlumage,
    goldPlumage,
    eyeDark,
    eyeWhite,
    eyeGold,
    eyeRed,
    ivoryHorn,
    clawDark,
    shadowMat,
    hitProxyMat,
    dispose: () => {
      for (const m of allMaterials) m.dispose();
      for (const t of ownedTextures) t.dispose();
    },
  };
}
