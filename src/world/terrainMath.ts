import type { CameraViewPreset, RealmId, ShanHaiEntity } from '../types/atlas';
import { getInlandSeaInfluence, getRiverCarveAndBank, getShiftingSandsInfluence } from './hydrology';

export interface MountainPeakSpec {
  x: number;
  z: number;
  height: number;
  radius: number;
  sharpness?: number;
}

/**
 * Inner Continent peaks (五藏山经 & 海内经, r <= 44) forming the core landmass
 * enclosed by the Four Seas water channel (r ~ 47..57).
 */
export const INNER_CONTINENT_PEAKS: readonly MountainPeakSpec[] = [
  // Central Realm — Zhongshan Highlands (8 sites)
  { x: 0, z: 0, height: 7.4, radius: 10.4, sharpness: 1.9 }, // Mount Taishi
  { x: -10, z: 6, height: 5.8, radius: 7.8, sharpness: 1.85 }, // Denglin Grove
  { x: 10, z: -6, height: 6.2, radius: 7.6, sharpness: 1.95 }, // Bifang
  { x: 4, z: 9, height: 5.5, radius: 7.5, sharpness: 1.85 }, // Paoxiao
  { x: -9, z: -7, height: 6.3, radius: 7.6, sharpness: 1.95 }, // Fuzhu
  { x: 11, z: 5, height: 5.6, radius: 7.4, sharpness: 1.85 }, // Ming She
  { x: -1, z: -11, height: 6.2, radius: 7.4, sharpness: 1.9 }, // Mount Gumi
  { x: -3, z: 12, height: 5.6, radius: 7.2, sharpness: 1.8 }, // Hua She
  { x: 1.5, z: -19.8, height: 5.0, radius: 8.2, sharpness: 1.65 }, // Rolling Yellow River valley foothills
  { x: 11.5, z: -13.5, height: 4.8, radius: 7.6, sharpness: 1.65 }, // Yellow River mid-valley saddle
  { x: -12.5, z: -17.2, height: 5.1, radius: 7.6, sharpness: 1.7 }, // Youze Marsh eastern rim saddle
  { x: 16, z: -12, height: 4.8, radius: 7.8, sharpness: 1.7 }, // Yellow River lower valley approaching Bohai
  { x: -20, z: 16, height: 5.7, radius: 8.8, sharpness: 1.65 }, // Red River southwestern highland valley
  { x: -26, z: -23, height: 5.5, radius: 8.4, sharpness: 1.75 }, // Black River northwestern gorge saddle

  // Inner West Realm — Kunlun Massif, Jade Mountain & Western Ranges (6 inner sites + Shifting Sands shelf)
  { x: -30, z: -3, height: 15.6, radius: 12.2, sharpness: 2.25 }, // Mount Kunlun
  { x: -25.0, z: -13.5, height: 10.4, radius: 8.6, sharpness: 2.15 }, // Xiwangmu
  { x: -28, z: 11, height: 9.4, radius: 8.5, sharpness: 2.0 }, // Luwu
  { x: -19, z: 1, height: 7.6, radius: 7.8, sharpness: 1.9 }, // Di Jiang
  { x: -37, z: 17, height: 8.6, radius: 8.0, sharpness: 2.0 }, // Qiongqi
  { x: -35, z: -19, height: 9.4, radius: 7.8, sharpness: 2.05 }, // Kaiming
  { x: -21, z: -34, height: 5.5, radius: 7.4, sharpness: 1.6 }, // Northwestern Shifting Sands ridge
  { x: -31, z: -28, height: 5.5, radius: 7.4, sharpness: 1.6 }, // Northwestern desert pass
  { x: -40.2, z: -11.5, height: 5.5, radius: 7.4, sharpness: 1.6 }, // Western desert sand-shelf ridge
  { x: -41.2, z: -1.5, height: 5.4, radius: 7.0, sharpness: 1.6 }, // Shifting Sands western dune corridor
  { x: -40.2, z: 10.5, height: 4.8, radius: 6.6, sharpness: 1.6 }, // Shifting Sands southwestern dune terrace

  // Inner South Realm — Qingqiu Hills, Danxue Cliffs & Southern Ranges (6 inner sites)
  { x: 0, z: 26, height: 9.2, radius: 10.2, sharpness: 1.9 }, // Mount Qingqiu
  { x: -12, z: 24, height: 8.2, radius: 8.4, sharpness: 1.95 }, // Nine-Tailed Fox
  { x: 14, z: 25, height: 9.8, radius: 9.0, sharpness: 2.05 }, // Fenghuang
  { x: 22, z: 33, height: 9.0, radius: 8.2, sharpness: 2.05 }, // Mount Danxue
  { x: -8, z: 37, height: 7.4, radius: 7.8, sharpness: 1.9 }, // Ba Snake
  { x: 7, z: 37, height: 7.1, radius: 7.6, sharpness: 1.9 }, // Xuan Gui

  // Inner North Realm — Mount Zhong & Northern Crags (6 inner sites)
  { x: -2, z: -28, height: 14.0, radius: 10.2, sharpness: 2.35 }, // Mount Zhong
  { x: -17, z: -28, height: 6.0, radius: 7.8, sharpness: 1.95 }, // Northern ridge foothill
  { x: 15, z: -24, height: 9.4, radius: 8.2, sharpness: 2.15 }, // Jingwei
  { x: -11, z: -39, height: 9.5, radius: 7.8, sharpness: 2.15 }, // Bo Steed
  { x: 15, z: -37, height: 9.0, radius: 7.6, sharpness: 2.15 }, // Feiyi
  { x: 24, z: -30, height: 9.0, radius: 7.8, sharpness: 2.15 }, // Zhujian

  // Inner East Realm — Coastal Ridges framing the Bohai Inland Sea (2 inner sites + coastal spits)
  { x: 22.5, z: 3.0, height: 6.9, radius: 7.8, sharpness: 1.95 }, // Dang Kang
  { x: 26, z: -18, height: 5.3, radius: 7.4, sharpness: 1.85 }, // Bohai northern coastal headland
  { x: 25, z: 14, height: 7.5, radius: 7.8, sharpness: 1.95 }, // Fei
  // Framing promontories partially enclosing Bohai Inland Sea like a natural classical gulf
  { x: 38, z: -15, height: 4.9, radius: 6.2, sharpness: 1.85 },
  { x: 37, z: 3, height: 4.8, radius: 6.2, sharpness: 1.85 },

  // Bestiary & Sacred Homelands — 12 Inner Continent Peaks
  { x: -24, z: 32, height: 8.6, radius: 7.8, sharpness: 2.0 }, // Mount Zhaoyao (招摇之山)
  { x: 14.5, z: 34.5, height: 8.2, radius: 7.6, sharpness: 2.0 }, // Mount Niuyang (杻阳之山)
  { x: -27.5, z: 18.0, height: 7.6, radius: 7.2, sharpness: 1.95 }, // Mount Xiaoci (小次之山)
  { x: -38.5, z: -12.5, height: 8.2, radius: 7.8, sharpness: 2.0 }, // Mount Taiqi (泰器之山)
  { x: -14.5, z: -27.5, height: 7.8, radius: 7.2, sharpness: 2.0 }, // Mount Danxun (丹熏之山)
  { x: -2.0, z: -40.5, height: 9.8, radius: 9.0, sharpness: 1.85 }, // Mount Qiaoming (谯明之山)
  { x: 27, z: -18.5, height: 7.2, radius: 7.2, sharpness: 1.95 }, // Mount Xunzhuang (栒状之山)
  { x: 37, z: 2, height: 7.4, radius: 7.4, sharpness: 1.95 }, // Mount Yuyue (余峩之山)
  { x: -11.0, z: 13.0, height: 7.4, radius: 7.0, sharpness: 1.95 }, // Mount Huo (霍山)
  { x: 12.0, z: 12.0, height: 7.6, radius: 7.2, sharpness: 1.95 }, // Mount Qingyao (青要之山)
  { x: 16.0, z: -1.0, height: 7.2, radius: 7.0, sharpness: 1.95 }, // Mount Manqu (蔓渠之山)
  { x: 6.5, z: -15.8, height: 7.4, radius: 7.0, sharpness: 2.0 }, // Mount Jinli (堇理之山)
];

/**
 * Outer Ring Islands & Lands BEYOND the Four Seas (海外经 & 大荒经, r ~ 60..71).
 * Separated from the Inner Continent by the navigable Four Seas ocean channel.
 */
export const OUTER_ISLAND_PEAKS: readonly MountainPeakSpec[] = [
  // Beyond the Eastern & Northeastern Sea (海外东经 · 大荒东经)
  { x: 61, z: -13, height: 8.8, radius: 8.4, sharpness: 2.0 }, // Penglai Isle
  { x: 70, z: -5, height: 7.4, radius: 9.0, sharpness: 1.8 }, // Country of Gentlemen (hub)
  { x: 66, z: 10, height: 7.6, radius: 9.2, sharpness: 1.85 }, // Fusang Sun-Tree Isle (hub)
  { x: 64, z: -27, height: 8.2, radius: 7.9, sharpness: 2.1 }, // Kui — Mount Liubo
  { x: 61.5, z: 20.5, height: 7.2, radius: 7.8, sharpness: 1.95 }, // Goumang Isle
  { x: 50, z: -43, height: 9.3, radius: 8.0, sharpness: 2.05 }, // Yinglong — Xiongli Mound

  // Beyond the Southern Sea (海外南经 · 大荒南经)
  { x: 3, z: 66, height: 7.8, radius: 9.4, sharpness: 1.8 }, // Land of Feathered Folk (hub)
  { x: -25, z: 61, height: 8.8, radius: 8.4, sharpness: 2.0 }, // Zhurong — Southern Fire Isle

  // Beyond the Western Sea (海外西经 · 大荒西经)
  { x: -64, z: -18, height: 12.9, radius: 9.6, sharpness: 2.2 }, // Mount Buzhou (hub)
  { x: -66, z: 6, height: 8.8, radius: 8.4, sharpness: 2.0 }, // Xing Tian — Mount Changyang

  // Beyond the Northern & Northwestern Sea (海外北经 · 大荒北经)
  { x: -2, z: -66, height: 11.4, radius: 9.2, sharpness: 2.15 }, // Mount Youdu (hub)
  { x: -26, z: -61, height: 9.2, radius: 8.8, sharpness: 1.95 }, // Xiangliu — Northern Flood Isle (hub)
  { x: -41.0, z: -52.0, height: 10.8, radius: 8.6, sharpness: 2.15 }, // Zhulong — Mount Zhangwei

  // Bestiary & Sacred Homelands — 8 Outer Sea Islands
  { x: 16.5, z: 62, height: 8.2, radius: 8.8, sharpness: 1.95 }, // Mount Ji (基山)
  { x: -13, z: 64, height: 8.6, radius: 8.8, sharpness: 2.0 }, // Mount Luwu (鹿吴之山)
  { x: -60.5, z: 22.5, height: 8.8, radius: 9.0, sharpness: 2.0 }, // Mount Yiwang (翼望之山)
  { x: -59, z: 34, height: 8.0, radius: 9.0, sharpness: 1.85 }, // Country of White Folk (白民之国)
  { x: 22, z: -62, height: 8.2, radius: 8.8, sharpness: 1.9 }, // Linshi Country (林氏国)
  { x: 34, z: -55, height: 9.4, radius: 9.0, sharpness: 2.1 }, // North Pole Heaven Pillar (北极天柜)
  { x: 51.5, z: 41.5, height: 8.6, radius: 9.0, sharpness: 2.0 }, // Mount Gufeng (姑逢之山)
  { x: 57.5, z: 31.0, height: 7.4, radius: 9.0, sharpness: 1.8 }, // Thunder Marsh (雷泽)
];

export const MASSIF_PEAKS: readonly MountainPeakSpec[] = [
  ...INNER_CONTINENT_PEAKS,
  ...OUTER_ISLAND_PEAKS,
];

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

function pseudoNoise2D(x: number, z: number): number {
  const s1 = Math.sin(x * 0.19 + z * 0.13) * Math.cos(z * 0.21 - x * 0.1);
  const s2 = Math.sin(x * 0.41 - z * 0.31) * 0.4;
  const s3 = Math.cos(x * 0.78 + z * 0.69) * 0.16;
  return s1 * 0.65 + s2 + s3;
}

/**
 * Multi-octave ridged multifractal crease noise [0..1] giving mountains serrated rock spines & gullies.
 */
function ridgedNoise2D(x: number, z: number): number {
  const r1 = 1 - Math.abs(Math.sin(x * 0.16 + z * 0.12 + 0.42 * Math.cos(z * 0.11 - x * 0.09)));
  const r2 = 1 - Math.abs(Math.sin(x * 0.34 - z * 0.27 + 0.35 * Math.sin(x * 0.22 + z * 0.18)));
  const r3 = 1 - Math.abs(Math.cos(x * 0.68 + z * 0.61));
  return r1 * r1 * 0.56 + r2 * r2 * 0.29 + r3 * r3 * 0.15;
}

function evaluatePeaks(x: number, z: number, peaks: readonly MountainPeakSpec[]): number {
  let maxPeak = 0;
  let softSum = 0;

  for (let i = 0; i < peaks.length; i++) {
    const p = peaks[i];
    const dx = x - p.x;
    const dz = z - p.z;
    const distSq = dx * dx + dz * dz;
    const rSq = p.radius * p.radius;
    if (distSq < rSq * 5.2) {
      const d = Math.sqrt(distSq) / p.radius;
      const angle = Math.atan2(dz, dx);
      const basePhase = i * 1.6180339 + p.x * 0.07 + p.z * 0.05;

      // Sharp primary spine + radial alpine spurs fanning down flanks while keeping summit solid
      const ridgeCrest = 1 - Math.abs(Math.sin(angle + basePhase));
      const spurCrest = 1 - Math.abs(Math.sin(angle * 1.5 + basePhase * 1.37));
      const flankBlend = Math.min(1, d / 0.18);
      const ridgeStretch = 1 + flankBlend * (0.28 * ridgeCrest + 0.16 * spurCrest);
      const effectiveD = d / ridgeStretch;

      // Steep concave alpine peak spire resting on a natural dry foothill apron
      const shapedD = (effectiveD * effectiveD) / Math.sqrt(effectiveD * effectiveD + 0.024);
      const sharpness = p.sharpness ?? 1.9;
      const decay = 0.88 + sharpness * 0.42;
      const cragShape = 0.71 * Math.exp(-shapedD * decay) + 0.29 * Math.exp(-d * d * 0.94);
      const contrib = p.height * cragShape;
      if (contrib > maxPeak) maxPeak = contrib;
      softSum += contrib;
    }
  }

  return maxPeak * 0.8 + Math.min(softSum, maxPeak * 1.38) * 0.2;
}

/**
 * Uncarved continental & outer-island elevation before riverbed / inland-sea excavation.
 * Useful for detecting true coastlines where rivers should dissolve into the sea.
 */
export function getUncarvedTerrainHeight(x: number, z: number): number {
  const radialDist = Math.hypot(x, z);
  const theta = Math.atan2(z, x);

  // Organic multi-harmonic coastline distortion creating bays, coves, and rocky capes
  const westShelfBoost = 2.6 * Math.exp(-Math.pow(Math.cos((theta - 0.05) * 0.5), 2) * 3.0);
  const rawInnerWarp =
    2.9 * Math.sin(theta * 3 + 0.72) +
    2.1 * Math.cos(theta * 5 - 1.15) +
    1.3 * Math.sin(theta * 7 + 1.9) +
    0.9 * pseudoNoise2D(x * 0.28, z * 0.28) +
    westShelfBoost;
  const innerCoastWarp = Math.max(-5.2, Math.min(3.1, rawInnerWarp));

  // Inner continent drops into the Four Seas channel across an irregular organic coastline
  const innerStart = 41.6 + innerCoastWarp;
  const innerEnd = 47.6 + innerCoastWarp * 0.78;
  const innerFalloff = Math.max(0, Math.min(1, 1 - Math.max(0, radialDist - innerStart) / (innerEnd - innerStart)));
  const innerLand = evaluatePeaks(x, z, INNER_CONTINENT_PEAKS) * innerFalloff;

  // Outer Overseas & Great Wilderness islands rise beyond the Four Seas with organic archipelagic shores
  const outerWarp =
    1.8 * Math.sin(theta * 4 - 0.8) +
    1.2 * Math.cos(theta * 7 + 1.4) +
    0.85 * pseudoNoise2D(x * 0.22, z * 0.22);
  const clampedOuterWarp = Math.max(-2.6, Math.min(2.8, outerWarp));
  const outerInnerMask = Math.max(0, Math.min(1, (radialDist - (54.8 + clampedOuterWarp * 0.55)) / 4.4));
  const outerEdgeFalloff = Math.max(
    0,
    Math.min(1, 1 - Math.max(0, radialDist - (78.8 + clampedOuterWarp * 0.7)) / 8.5),
  );
  const outerLand = evaluatePeaks(x, z, OUTER_ISLAND_PEAKS) * outerInnerMask * outerEdgeFalloff;

  const rawLand = Math.max(innerLand, outerLand);
  // Keep coastal noise active down to sea level for crinkled coves and tidal promontories
  const coastPresence = smoothstep(-2.4, 0.5, rawLand - 2.1);
  const mountainPresence = smoothstep(2.4, 8.2, rawLand);

  const detail = pseudoNoise2D(x, z) * (0.44 * coastPresence + 0.16 * mountainPresence);
  const crags = (ridgedNoise2D(x, z) - 0.36) * 1.45 * mountainPresence;

  let h = rawLand - 2.1 + detail + crags;
  if (h > 1.4) {
    h += Math.sin(h * 1.7) * 0.08;
  }
  return Math.max(-2.5, h);
}

/**
 * Deterministic elevation function shared across the 3D terrain mesh,
 * carved riverbeds, Shifting Sands desert trough, three inland sea basins, outer islands,
 * landmark placement, instanced groves, and unit tests.
 */
export function getTerrainHeight(x: number, z: number): number {
  const uncarved = getUncarvedTerrainHeight(x, z);
  let h = uncarved;

  // Carve inland seas, river valleys, and the Shifting Sands trough inside the Inner Continent
  const rSq = x * x + z * z;
  if (rSq < 51 * 51) {
    const inland = getInlandSeaInfluence(x, z);
    if (inland.carveDepth > 0) {
      h -= inland.carveDepth;
    }

    const river = getRiverCarveAndBank(x, z);
    if (river.carveDepth > 0) {
      const radial = Math.sqrt(rSq);
      const inlandFloor = !inland.insideBasin && uncarved > 0.35
        ? 0.18 * (1 - smoothstep(26, 40, radial))
        : -2.5;
      h = Math.max(inlandFloor, h - river.carveDepth);
    }

    const sands = getShiftingSandsInfluence(x, z);
    if (sands.carveDepth > 0) {
      const sandsFloor = uncarved > 0.35 ? 0.22 * (1 - smoothstep(32, 45, Math.sqrt(rSq))) : -2.5;
      h = Math.max(sandsFloor, h - sands.carveDepth);
    }
  }

  if (h < -2.5) {
    h = -2.5;
  }
  return h;
}

/**
 * Classical Qinglu Shanshui (Blue-and-Green Mineral Pigment) RGB values in [0, 1],
 * enriched with warm ochre riverbanks, Shifting Sands desert gold, and emerald-silt shorelines.
 */
export function getTerrainColor(x: number, z: number, height: number): [number, number, number] {
  const n = pseudoNoise2D(x * 0.45, z * 0.45) * 0.026;
  const ridgeShade = (ridgedNoise2D(x * 0.85, z * 0.85) - 0.5) * 0.055;
  const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

  let r: number;
  let g: number;
  let b: number;

  if (height < -0.1) {
    r = 0.11 + n;
    g = 0.24 + n;
    b = 0.27 + n;
  } else if (height < 1.35) {
    const t = Math.max(0, Math.min(1, (height + 0.1) / 1.45));
    r = 0.62 * (1 - t) + 0.34 * t + n;
    g = 0.51 * (1 - t) + 0.42 * t + n;
    b = 0.32 * (1 - t) + 0.26 * t + n;
  } else if (height < 4.9) {
    const t = (height - 1.35) / 3.55;
    const northShift = z < -20 ? 0.055 : 0;
    r = 0.34 * (1 - t) + 0.11 * t - northShift * 0.5 + n + ridgeShade * 0.4;
    g = 0.42 * (1 - t) + 0.33 * t - northShift * 0.25 + n + ridgeShade * 0.4;
    b = 0.26 * (1 - t) + 0.24 * t + northShift * 0.85 + n + ridgeShade * 0.4;
  } else if (height < 8.6) {
    const t = (height - 4.9) / 3.7;
    r = 0.11 * (1 - t) + 0.14 * t + n + ridgeShade;
    g = 0.33 * (1 - t) + 0.25 * t + n + ridgeShade * 0.9;
    b = 0.24 * (1 - t) + 0.33 * t + n + ridgeShade * 0.8;
  } else {
    const t = Math.max(0, Math.min(1, (height - 8.6) / 3.8));
    r = 0.14 * (1 - t) + 0.72 * t + ridgeShade * 0.5;
    g = 0.25 * (1 - t) + 0.69 * t + ridgeShade * 0.5;
    b = 0.33 * (1 - t) + 0.63 * t + ridgeShade * 0.5;
  }

  // Blend natural sandy-silt banks, inland sea shores, and golden Shifting Sands desert corridor
  if (height >= -0.2 && x * x + z * z < 50 * 50) {
    const river = getRiverCarveAndBank(x, z);
    if (river.bankFactor > 0.04) {
      const bf = river.bankFactor * 0.58;
      const bankR = height < 2.2 ? 0.58 : 0.32;
      const bankG = height < 2.2 ? 0.5 : 0.44;
      const bankB = height < 2.2 ? 0.34 : 0.28;
      r = r * (1 - bf) + bankR * bf;
      g = g * (1 - bf) + bankG * bf;
      b = b * (1 - bf) + bankB * bf;
    }

    const inland = getInlandSeaInfluence(x, z);
    if (inland.shoreFactor > 0.05 && height < 1.6) {
      const sf = inland.shoreFactor * 0.48;
      r = r * (1 - sf) + 0.59 * sf;
      g = g * (1 - sf) + 0.52 * sf;
      b = b * (1 - sf) + 0.35 * sf;
    }

    const sands = getShiftingSandsInfluence(x, z);
    if (sands.sandFactor > 0.04) {
      const sf = Math.min(0.88, sands.sandFactor * 0.92);
      const duneRipple = Math.sin(x * 0.75 + z * 0.65) * 0.03;
      const sandR = 0.76 + duneRipple;
      const sandG = 0.61 + duneRipple * 0.8;
      const sandB = 0.34 + duneRipple * 0.4;
      r = r * (1 - sf) + sandR * sf;
      g = g * (1 - sf) + sandG * sf;
      b = b * (1 - sf) + sandB * sf;
    }
  }

  return [clamp01(r), clamp01(g), clamp01(b)];
}

export const WORLD_OVERVIEW_CAMERA: CameraViewPreset = {
  position: [4, 92, 132],
  target: [0, 1.5, 4],
};

export function getRealmCameraPreset(realm: RealmId | 'all'): CameraViewPreset {
  switch (realm) {
    case 'central':
      return { position: [10, 30, 32], target: [0, 2.8, 1] };
    case 'west':
      return { position: [-18, 42, 38], target: [-42, 4.5, -4] };
    case 'south':
      return { position: [4, 42, 86], target: [0, 3.2, 38] };
    case 'east':
      return { position: [84, 42, 34], target: [44, 3.0, -2] };
    case 'north':
      return { position: [6, 44, -10], target: [-4, 4.4, -44] };
    case 'all':
    default:
      return WORLD_OVERVIEW_CAMERA;
  }
}

export function getFilteredAtlasCameraPreset(
  entities: readonly ShanHaiEntity[],
  explicitRealm: RealmId | 'all',
): CameraViewPreset {
  if (explicitRealm !== 'all') {
    return getRealmCameraPreset(explicitRealm);
  }
  if (entities.length === 0) {
    return WORLD_OVERVIEW_CAMERA;
  }
  const firstRealm = entities[0].realm;
  const allSameRealm = entities.every((e) => e.realm === firstRealm);
  return allSameRealm ? getRealmCameraPreset(firstRealm) : WORLD_OVERVIEW_CAMERA;
}

/**
 * Deterministically positions a nested satellite around its parent landmark hub
 * using golden-offset radial angles so satellites bloom cleanly without overlapping.
 */
export function computeNestedSatelliteCoords(
  hubCoords: { x: number; z: number },
  index: number,
  total: number,
  radius = 4.6,
  startAngle = Math.PI * 0.28,
): { x: number; z: number } {
  const safeTotal = Math.max(1, total);
  const angle = startAngle + (index / safeTotal) * Math.PI * 2;
  const x = Number((hubCoords.x + Math.cos(angle) * radius).toFixed(2));
  const z = Number((hubCoords.z + Math.sin(angle) * radius).toFixed(2));
  return { x, z };
}

export function getHubDiveCameraPreset(hub: ShanHaiEntity): CameraViewPreset {
  const { x, z } = hub.coordinates;
  const h = hub.placementMode === 'sea' ? 0.2 : Math.max(0.4, getTerrainHeight(x, z));
  return {
    position: [x + 6.5, h + 11.4, z + 15.2],
    target: [x, h + 1.4, z],
  };
}

export function getEntityCameraPreset(entity: ShanHaiEntity): CameraViewPreset {
  const { x, z } = entity.coordinates;

  if (entity.placementMode === 'sea') {
    const dirLen = Math.max(1, Math.hypot(x, z));
    // For inland seas (inside inner continent), view gently from the south-southeast
    if (dirLen < 42) {
      return {
        position: [x + 7, 19, z + 16],
        target: [x, 0.3, z],
      };
    }
    const pullX = (x / dirLen) * 14;
    const pullZ = (z / dirLen) * 14;
    return {
      position: [x + pullX * 0.65 + 4, 22, z + pullZ * 0.65 + 15],
      target: [x, 0.5, z],
    };
  }

  if (entity.placementMode === 'waterway') {
    const h = Math.max(0.3, getTerrainHeight(x, z));
    return {
      position: [x + 9, h + 21, z + 21],
      target: [x, h + 0.8, z],
    };
  }

  if (entity.placementMode === 'nested') {
    const h = Math.max(0.4, getTerrainHeight(x, z));
    return {
      position: [x + 3.4, h + 6.8, z + 7.6],
      target: [x, h + 1.4, z],
    };
  }

  const h = Math.max(0.4, getTerrainHeight(x, z));
  const angle = Math.atan2(z + 22, x + 8);
  const dist = 9.2;
  const offsetX = Math.cos(angle) * dist * 0.34 + 3.2;
  const offsetZ = Math.abs(Math.sin(angle)) * dist * 0.4 + 6.6;

  return {
    position: [x + offsetX, h + 7.2, z + offsetZ],
    target: [x, h + 1.9, z],
  };
}
