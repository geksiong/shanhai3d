import type { CameraViewPreset, RealmId, ShanHaiEntity } from '../types/atlas';
import { getInlandSeaInfluence, getRiverCarveAndBank } from './hydrology';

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
  { x: 0, z: 0, height: 6.4, radius: 9.8, sharpness: 1.8 }, // Mount Taishi
  { x: -10, z: 6, height: 5.2, radius: 7.4, sharpness: 1.8 }, // Denglin Grove
  { x: 10, z: -6, height: 5.5, radius: 7.2, sharpness: 1.9 }, // Bifang
  { x: 4, z: 9, height: 4.9, radius: 7.2, sharpness: 1.8 }, // Paoxiao
  { x: -9, z: -7, height: 5.6, radius: 7.3, sharpness: 1.9 }, // Fuzhu
  { x: 11, z: 5, height: 5.0, radius: 7.0, sharpness: 1.8 }, // Ming She
  { x: -1, z: -11, height: 5.2, radius: 6.6, sharpness: 1.9 }, // Mount Gumi
  { x: -3, z: 12, height: 4.8, radius: 6.6, sharpness: 1.7 }, // Hua She
  { x: 6, z: -15, height: 4.2, radius: 7.2, sharpness: 1.7 }, // Rolling Yellow River valley foothills
  { x: -7, z: -17, height: 3.8, radius: 6.4, sharpness: 1.7 }, // Youze Marsh eastern rim saddle
  { x: 16, z: -12, height: 4.1, radius: 7.4, sharpness: 1.7 }, // Yellow River lower valley approaching Bohai
  { x: -20, z: 16, height: 4.6, radius: 7.4, sharpness: 1.7 }, // Red River southwestern highland valley
  { x: -26, z: -23, height: 4.6, radius: 7.5, sharpness: 1.7 }, // Black River northwestern gorge saddle

  // Inner West Realm — Kunlun Massif, Jade Mountain & Western Ranges (6 inner sites)
  { x: -30, z: -3, height: 13.6, radius: 11.2, sharpness: 2.2 }, // Mount Kunlun
  { x: -23, z: -13, height: 9.2, radius: 8.2, sharpness: 2.1 }, // Xiwangmu
  { x: -28, z: 11, height: 8.4, radius: 8.2, sharpness: 1.9 }, // Luwu
  { x: -19, z: 1, height: 6.8, radius: 7.5, sharpness: 1.8 }, // Di Jiang
  { x: -37, z: 17, height: 7.6, radius: 7.6, sharpness: 1.9 }, // Qiongqi
  { x: -35, z: -19, height: 8.4, radius: 7.4, sharpness: 2.0 }, // Kaiming

  // Inner South Realm — Qingqiu Hills, Danxue Cliffs & Southern Ranges (6 inner sites)
  { x: 0, z: 26, height: 8.2, radius: 9.8, sharpness: 1.8 }, // Mount Qingqiu
  { x: -12, z: 24, height: 7.4, radius: 8.0, sharpness: 1.9 }, // Nine-Tailed Fox
  { x: 14, z: 25, height: 8.8, radius: 8.6, sharpness: 2.0 }, // Fenghuang
  { x: 22, z: 33, height: 8.0, radius: 7.8, sharpness: 2.0 }, // Mount Danxue
  { x: -8, z: 37, height: 6.6, radius: 7.4, sharpness: 1.8 }, // Ba Snake
  { x: 7, z: 37, height: 6.4, radius: 7.2, sharpness: 1.8 }, // Xuan Gui

  // Inner North Realm — Mount Zhong & Northern Crags (6 inner sites)
  { x: -2, z: -28, height: 12.2, radius: 9.4, sharpness: 2.3 }, // Mount Zhong
  { x: -17, z: -28, height: 5.4, radius: 7.4, sharpness: 1.9 }, // Northern ridge foothill
  { x: 15, z: -24, height: 8.4, radius: 7.8, sharpness: 2.1 }, // Jingwei
  { x: -11, z: -39, height: 8.4, radius: 7.4, sharpness: 2.1 }, // Bo Steed
  { x: 15, z: -37, height: 8.0, radius: 7.2, sharpness: 2.1 }, // Feiyi
  { x: 24, z: -30, height: 8.0, radius: 7.4, sharpness: 2.1 }, // Zhujian

  // Inner East Realm — Coastal Ridges framing the Bohai Inland Sea (2 inner sites + coastal spits)
  { x: 20, z: 4, height: 6.2, radius: 7.4, sharpness: 1.9 }, // Dang Kang
  { x: 26, z: -18, height: 4.8, radius: 7.0, sharpness: 1.8 }, // Bohai northern coastal headland
  { x: 25, z: 14, height: 6.8, radius: 7.4, sharpness: 1.9 }, // Fei
  // Framing promontories partially enclosing Bohai Inland Sea like a natural classical gulf
  { x: 38, z: -15, height: 4.5, radius: 5.8, sharpness: 1.8 },
  { x: 37, z: 3, height: 4.4, radius: 5.8, sharpness: 1.8 },
];

/**
 * Outer Ring Islands & Lands BEYOND the Four Seas (海外经 & 大荒经, r ~ 60..71).
 * Separated from the Inner Continent by the navigable Four Seas ocean channel.
 */
export const OUTER_ISLAND_PEAKS: readonly MountainPeakSpec[] = [
  // Beyond the Eastern & Northeastern Sea (海外东经 · 大荒东经)
  { x: 61, z: -13, height: 7.8, radius: 7.8, sharpness: 2.0 }, // Penglai Isle
  { x: 70, z: -5, height: 6.2, radius: 8.2, sharpness: 1.8 }, // Country of Gentlemen (hub)
  { x: 66, z: 10, height: 6.6, radius: 8.4, sharpness: 1.9 }, // Fusang Sun-Tree Isle (hub)
  { x: 64, z: -27, height: 7.2, radius: 7.5, sharpness: 2.1 }, // Kui — Mount Liubo
  { x: 59, z: 24, height: 6.4, radius: 7.4, sharpness: 1.9 }, // Goumang Isle
  { x: 50, z: -43, height: 8.2, radius: 7.6, sharpness: 2.0 }, // Yinglong — Xiongli Mound

  // Beyond the Southern Sea (海外南经 · 大荒南经)
  { x: 3, z: 66, height: 6.4, radius: 8.5, sharpness: 1.8 }, // Land of Feathered Folk (hub)
  { x: -25, z: 61, height: 7.8, radius: 8.0, sharpness: 1.9 }, // Zhurong — Southern Fire Isle

  // Beyond the Western Sea (海外西经 · 大荒西经)
  { x: -64, z: -18, height: 11.4, radius: 9.0, sharpness: 2.1 }, // Mount Buzhou (hub)
  { x: -66, z: 6, height: 7.8, radius: 8.0, sharpness: 1.9 }, // Xing Tian — Mount Changyang

  // Beyond the Northern & Northwestern Sea (海外北经 · 大荒北经)
  { x: -2, z: -66, height: 10.0, radius: 8.8, sharpness: 2.1 }, // Mount Youdu (hub)
  { x: -26, z: -61, height: 8.0, radius: 7.8, sharpness: 2.0 }, // Xiangliu — Northern Flood Isle (hub)
  { x: -46, z: -48, height: 9.6, radius: 8.2, sharpness: 2.1 }, // Zhulong — Mount Zhangwei
];

export const MASSIF_PEAKS: readonly MountainPeakSpec[] = [
  ...INNER_CONTINENT_PEAKS,
  ...OUTER_ISLAND_PEAKS,
];

function pseudoNoise2D(x: number, z: number): number {
  const s1 = Math.sin(x * 0.19 + z * 0.13) * Math.cos(z * 0.21 - x * 0.1);
  const s2 = Math.sin(x * 0.41 - z * 0.31) * 0.4;
  const s3 = Math.cos(x * 0.78 + z * 0.69) * 0.16;
  return s1 * 0.65 + s2 + s3;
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
    if (distSq < rSq * 4.4) {
      const normalized = distSq / rSq;
      const sharpness = p.sharpness ?? 1.9;
      const contrib = p.height * Math.exp(-Math.pow(normalized, sharpness * 0.56));
      if (contrib > maxPeak) maxPeak = contrib;
      softSum += contrib;
    }
  }

  return maxPeak * 0.76 + Math.min(softSum, maxPeak * 1.4) * 0.24;
}

/**
 * Uncarved continental & outer-island elevation before riverbed / inland-sea excavation.
 * Useful for detecting true coastlines where rivers should dissolve into the sea.
 */
export function getUncarvedTerrainHeight(x: number, z: number): number {
  const radialDist = Math.hypot(x, z);

  // Inner continent drops cleanly into the Four Seas channel between r = 42.5 and r = 49.5
  const innerFalloff = Math.max(0, Math.min(1, 1 - Math.max(0, radialDist - 42.5) / 7.0));
  const innerLand = evaluatePeaks(x, z, INNER_CONTINENT_PEAKS) * innerFalloff;

  // Outer Overseas & Great Wilderness islands rise beyond the Four Seas (r >= 54)
  // and drop underwater before the edge of the 184x184 terrain mesh (r = 82..90)
  const outerInnerMask = Math.max(0, Math.min(1, (radialDist - 54.5) / 4.5));
  const outerEdgeFalloff = Math.max(0, Math.min(1, 1 - Math.max(0, radialDist - 79.0) / 8.5));
  const outerLand = evaluatePeaks(x, z, OUTER_ISLAND_PEAKS) * outerInnerMask * outerEdgeFalloff;

  const rawLand = Math.max(innerLand, outerLand);
  const landPresence = Math.min(1, rawLand / 2.2);
  const detail = pseudoNoise2D(x, z) * 0.48 * landPresence;

  let h = rawLand - 2.1 + detail;
  if (h > 1.0) {
    h += Math.sin(h * 1.9) * 0.12;
  }
  return Math.max(-2.5, h);
}

/**
 * Deterministic elevation function shared across the 3D terrain mesh,
 * carved riverbeds, three inland sea basins, outer beyond-sea islands,
 * landmark placement, instanced pine groves, and unit tests.
 */
export function getTerrainHeight(x: number, z: number): number {
  let h = getUncarvedTerrainHeight(x, z);

  // Only carve inland seas and river valleys inside the Inner Continent
  if (x * x + z * z < 51 * 51) {
    const inland = getInlandSeaInfluence(x, z);
    if (inland.carveDepth > 0) {
      h -= inland.carveDepth;
    }

    const river = getRiverCarveAndBank(x, z);
    if (river.carveDepth > 0) {
      // Gently excavate riverbeds into realistic sunken troughs without piercing deep below sea floor
      h -= river.carveDepth;
    }
  }

  if (h < -2.5) {
    h = -2.5;
  }
  return h;
}

/**
 * Classical Qinglu Shanshui (Blue-and-Green Mineral Pigment) RGB values in [0, 1],
 * enriched with warm ochre riverbanks and emerald-silt shorelines around inland seas.
 */
export function getTerrainColor(x: number, z: number, height: number): [number, number, number] {
  const n = pseudoNoise2D(x * 0.45, z * 0.45) * 0.026;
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
    r = 0.34 * (1 - t) + 0.11 * t - northShift * 0.5 + n;
    g = 0.42 * (1 - t) + 0.33 * t - northShift * 0.25 + n;
    b = 0.26 * (1 - t) + 0.24 * t + northShift * 0.85 + n;
  } else if (height < 9.1) {
    const t = (height - 4.9) / 4.2;
    r = 0.11 * (1 - t) + 0.09 * t + n;
    g = 0.33 * (1 - t) + 0.22 * t + n;
    b = 0.24 * (1 - t) + 0.34 * t + n;
  } else {
    const t = Math.max(0, Math.min(1, (height - 9.1) / 3.4));
    r = 0.09 * (1 - t) + 0.68 * t;
    g = 0.22 * (1 - t) + 0.64 * t;
    b = 0.34 * (1 - t) + 0.56 * t;
  }

  // Blend natural sandy-silt & verdant-moss tones along carved riverbanks and inland sea rims
  if (height >= -0.2 && x * x + z * z < 50 * 50) {
    const river = getRiverCarveAndBank(x, z);
    if (river.bankFactor > 0.04) {
      const bf = river.bankFactor * 0.58;
      // Warm alluvial sand near riverbed floor, lush jade moss slightly higher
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

/**
 * Deterministically positions a nested satellite around its parent landmark hub
 * using golden-offset radial angles so satellites bloom cleanly without overlapping.
 */
export function computeNestedSatelliteCoords(
  hubCoords: { x: number; z: number },
  index: number,
  total: number,
  radius = 4.6,
): { x: number; z: number } {
  const safeTotal = Math.max(1, total);
  const startAngle = Math.PI * 0.28;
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
