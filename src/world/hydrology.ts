export interface RiverHydrologySpec {
  id: string;
  waypoints: ReadonlyArray<readonly [number, number]>;
  /** Visual ribbon base width in world units */
  width: number;
  /** Depth carved into the terrain heightfield along the channel center */
  carveDepth: number;
  /** Mineral pigment tint for the flowing water shader/material */
  colorHex: string;
}

export interface InlandSeaSpec {
  id: string;
  center: readonly [number, number];
  rx: number;
  rz: number;
  carveDepth: number;
  rotation?: number;
}

/**
 * Canonical Shan Hai Jing Inland Seas & Marshes (内海 / 泽) sculpted below sea level (y < 0)
 * inside the Inner Continent so the animated water plane emerges naturally as inland waters.
 */
export const INLAND_SEA_BASINS: readonly InlandSeaSpec[] = [
  {
    // Bohai Inland Sea (渤海) — eastern inner gulf receiving the Yellow River
    id: 'bohai-sea',
    center: [29, -7],
    rx: 7.4,
    rz: 5.8,
    carveDepth: 4.2,
    rotation: -0.18,
  },
  {
    // Youze / Jade Salt Marsh (泑泽) — Kunlun's northeastern inland marsh collecting the Yellow River in the West realm
    id: 'youze-marsh',
    center: [-18.2, -13.2],
    rx: 4.5,
    rz: 3.5,
    carveDepth: 4.0,
    rotation: 0.22,
  },
  {
    // Great Marsh (大泽 / 瀚海) — vast northern coastal lagoon sought by Kua Fu
    id: 'great-marsh',
    center: [7.0, -39.2],
    rx: 5.8,
    rz: 4.4,
    carveDepth: 3.9,
    rotation: -0.08,
  },
];

/**
 * Canonical Shan Hai Jing Sacred Rivers (名川) winding with organic S-curve meanders
 * through mountain valleys and terminating strictly at true coastlines or inland seas
 * (never crossing open sea).
 */
export const RIVER_HYDROLOGY_SPECS: readonly RiverHydrologySpec[] = [
  {
    // Yellow River (河水): Kunlun NE flank -> Youze Marsh -> Central-North Valley -> Bohai Gulf -> Eastern Sea
    id: 'yellow-river',
    waypoints: [
      [-26.5, -5.5],
      [-22.4, -9.0],
      [-18.2, -13.2],
      [-12.8, -17.6],
      [-5.5, -19.5],
      [2.2, -20.2],
      [9.6, -18.8],
      [12.4, -12.0],
      [18.2, -10.8],
      [23.8, -8.8],
      [26.5, -7.8],
    ],
    width: 2.35,
    carveDepth: 2.38,
    colorHex: '#B99852',
  },
  {
    // Red River (赤水): Kunlun SE flank -> meandering valley between Di Jiang, Luwu & Nine-Tailed Fox -> Southern Sea shore
    id: 'red-river',
    waypoints: [
      [-27.5, 0.2],
      [-23.2, 5.2],
      [-22.6, 11.4],
      [-19.4, 16.8],
      [-20.2, 22.0],
      [-17.6, 26.2],
      [-17.2, 30.2],
      [-17.4, 34.4],
      [-16.8, 38.2],
      [-17.1, 40.6],
      [-17.5, 42.6],
    ],
    width: 2.05,
    carveDepth: 2.22,
    colorHex: '#9E5443',
  },
  {
    // Black River (黑水): Northern steppe -> inland desert valley east of Chaoyun/Heshi & Shifting Sands -> SW Sea
    id: 'black-river',
    waypoints: [
      [-18.8, -28.6],
      [-21.5, -27.2],
      [-27.5, -24.4],
      [-33.5, -23.4],
      [-39.6, -22.2],
      [-43.4, -17.8],
      [-44.6, -12.2],
      [-42.8, -6.8],
      [-43.4, -2.0],
      [-42.1, 2.8],
      [-42.2, 9.2],
      [-42.5, 16.0],
      [-43.0, 23.0],
      [-43.6, 27.6],
      [-44.0, 30.8],
    ],
    width: 2.15,
    carveDepth: 2.25,
    colorHex: '#2C5264',
  },
];

/**
 * Weak River (弱水): Unbuoyant celestial fog & sea of clouds encircling the upper slopes
 * of Mount Kunlun (-30, -3) without carving terrain or crossing the Black River.
 */
export const WEAK_RIVER_SPEC: RiverHydrologySpec = {
  id: 'weak-river',
  waypoints: [
    [-35.4, -3.0],
    [-33.8, -7.2],
    [-29.2, -8.8],
    [-25.2, -6.4],
    [-24.6, -1.6],
    [-27.6, 2.2],
    [-32.4, 2.0],
    [-35.4, -3.0],
  ],
  width: 3.4,
  carveDepth: 0,
  colorHex: '#8CC4BC',
};

export const RIVER_SPEC_BY_ID: Readonly<Record<string, RiverHydrologySpec>> = {
  ...Object.fromEntries(RIVER_HYDROLOGY_SPECS.map((r) => [r.id, r])),
  [WEAK_RIVER_SPEC.id]: WEAK_RIVER_SPEC,
};

/**
 * Canonical Shifting Sands (流沙): "流沙出钟山，西行又南行昆仑之虚，西南入海，黑水之山。"
 * Issues from Mount Zhong's western flank (-2, -28), sweeps westward across the northern marches,
 * curves southward along the outer western desert plain west of Chaoyun, Heshi & Black River, and pours southwest into the sea.
 */
export const SHIFTING_SANDS_SPEC: RiverHydrologySpec = {
  id: 'shifting-sands',
  waypoints: [
    [-6.0, -30.0],
    [-10.2, -33.0],
    [-18.0, -33.6],
    [-23.2, -30.4],
    [-28.2, -30.6],
    [-35.0, -28.6],
    [-41.8, -24.6],
    [-47.0, -18.8],
    [-50.0, -11.5],
    [-50.8, -3.5],
    [-50.8, 4.5],
    [-50.4, 12.5],
    [-49.2, 19.5],
    [-48.8, 25.0],
    [-48.8, 30.2],
  ],
  width: 5.4,
  carveDepth: 0.42,
  colorHex: '#C99A49',
};

// Pre-sample smooth Catmull-Rom polyline points for fast, deterministic terrain carving
interface SampledRiverSegment {
  ax: number;
  az: number;
  bx: number;
  bz: number;
  abx: number;
  abz: number;
  lenSq: number;
  halfWidth: number;
  carveDepth: number;
  tMid: number;
}

function catmullRom1D(p0: number, p1: number, p2: number, p3: number, t: number): number {
  const t2 = t * t;
  const t3 = t2 * t;
  return (
    0.5 *
    (2 * p1 +
      (-p0 + p2) * t +
      (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 +
      (-p0 + 3 * p1 - 3 * p2 + p3) * t3)
  );
}

/**
 * Deterministically samples a smooth organic centerline along a river's waypoints.
 */
export function sampleRiverCenterline(
  waypoints: ReadonlyArray<readonly [number, number]>,
  subdivisionsPerSpan = 8,
): Array<{ x: number; z: number; t: number }> {
  if (waypoints.length < 2) {
    return waypoints.map(([x, z]) => ({ x, z, t: 0 }));
  }

  const pts: Array<{ x: number; z: number; t: number }> = [];
  const spans = waypoints.length - 1;
  const totalSteps = spans * subdivisionsPerSpan;

  for (let i = 0; i < spans; i++) {
    const p0 = waypoints[Math.max(0, i - 1)];
    const p1 = waypoints[i];
    const p2 = waypoints[i + 1];
    const p3 = waypoints[Math.min(waypoints.length - 1, i + 2)];

    const stepEnd = i === spans - 1 ? subdivisionsPerSpan : subdivisionsPerSpan - 1;
    for (let s = 0; s <= stepEnd; s++) {
      const localT = s / subdivisionsPerSpan;
      const globalStep = i * subdivisionsPerSpan + s;
      const t = globalStep / totalSteps;
      const x = catmullRom1D(p0[0], p1[0], p2[0], p3[0], localT);
      const z = catmullRom1D(p0[1], p1[1], p2[1], p3[1], localT);
      pts.push({ x, z, t });
    }
  }
  return pts;
}

const CARVE_SEGMENTS: readonly SampledRiverSegment[] = (() => {
  const segs: SampledRiverSegment[] = [];
  for (const spec of RIVER_HYDROLOGY_SPECS) {
    const pts = sampleRiverCenterline(spec.waypoints, 6);
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i];
      const b = pts[i + 1];
      const abx = b.x - a.x;
      const abz = b.z - a.z;
      const lenSq = abx * abx + abz * abz;
      if (lenSq < 1e-6) continue;
      const tMid = (a.t + b.t) * 0.5;
      const widthScale = 0.62 + Math.pow(tMid, 0.72) * 0.62;
      segs.push({
        ax: a.x,
        az: a.z,
        bx: b.x,
        bz: b.z,
        abx,
        abz,
        lenSq,
        halfWidth: spec.width * 0.5 * widthScale,
        carveDepth: spec.carveDepth,
        tMid,
      });
    }
  }
  return segs;
})();

const SHIFTING_SANDS_SEGMENTS: readonly SampledRiverSegment[] = (() => {
  const segs: SampledRiverSegment[] = [];
  const pts = sampleRiverCenterline(SHIFTING_SANDS_SPEC.waypoints, 6);
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i];
    const b = pts[i + 1];
    const abx = b.x - a.x;
    const abz = b.z - a.z;
    const lenSq = abx * abx + abz * abz;
    if (lenSq < 1e-6) continue;
    const tMid = (a.t + b.t) * 0.5;
    const widthScale = 0.62 + Math.pow(tMid, 0.58) * 0.88;
    segs.push({
      ax: a.x,
      az: a.z,
      bx: b.x,
      bz: b.z,
      abx,
      abz,
      lenSq,
      halfWidth: SHIFTING_SANDS_SPEC.width * 0.5 * widthScale,
      carveDepth: SHIFTING_SANDS_SPEC.carveDepth,
      tMid,
    });
  }
  return segs;
})();

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

/**
 * Returns how deeply (x, z) is carved by any of the three canonical Inland Sea basins
 * plus a normalized shoreline proximity factor [0..1] for littoral coloration.
 */
export function getInlandSeaInfluence(x: number, z: number): {
  carveDepth: number;
  shoreFactor: number;
  insideBasin: boolean;
} {
  let maxCarve = 0;
  let maxShore = 0;
  let insideBasin = false;

  for (let i = 0; i < INLAND_SEA_BASINS.length; i++) {
    const basin = INLAND_SEA_BASINS[i];
    const dx = x - basin.center[0];
    const dz = z - basin.center[1];
    const rot = basin.rotation ?? 0;
    const cosR = Math.cos(rot);
    const sinR = Math.sin(rot);
    const lx = dx * cosR - dz * sinR;
    const lz = dx * sinR + dz * cosR;

    const wobble =
      1 +
      0.08 * Math.sin(Math.atan2(lz, lx) * 3 + i * 1.7) +
      0.045 * Math.cos(Math.atan2(lz, lx) * 5 - i * 0.9);
    const ellipDist = Math.hypot(lx / (basin.rx * wobble), lz / (basin.rz * wobble));

    if (ellipDist < 1.55) {
      if (ellipDist < 0.96) insideBasin = true;
      const carveFactor = 1 - smoothstep(0.42, 1.38, ellipDist);
      const depth = basin.carveDepth * carveFactor;
      if (depth > maxCarve) maxCarve = depth;

      const shore = 1 - smoothstep(0.82, 1.48, ellipDist);
      if (shore > maxShore) maxShore = shore;
    }
  }

  // Open Bohai Gulf's eastern mouth straight out into the Eastern Sea (x ~ 33..47, z ~ -6.4..-5.6)
  // so the Yellow River drains cleanly from Bohai Bay out to the Eastern Sea without a landlock dam
  if (x >= 30 && x <= 50 && z >= -12 && z <= 1) {
    const ax = 33.0;
    const az = -6.4;
    const bx = 47.2;
    const bz = -5.6;
    const abx = bx - ax;
    const abz = bz - az;
    const proj = Math.max(0, Math.min(1, ((x - ax) * abx + (z - az) * abz) / (abx * abx + abz * abz)));
    const cx = ax + abx * proj;
    const cz = az + abz * proj;
    const dist = Math.hypot(x - cx, z - cz);
    const halfWidth = 3.0 + proj * 1.4;
    if (dist < halfWidth * 1.55) {
      if (dist < halfWidth) insideBasin = true;
      const carve = 4.15 * (1 - smoothstep(halfWidth * 0.35, halfWidth * 1.42, dist));
      if (carve > maxCarve) maxCarve = carve;
      const shore = 1 - smoothstep(halfWidth * 0.78, halfWidth * 1.55, dist);
      if (shore > maxShore) maxShore = shore;
    }
  }

  return { carveDepth: maxCarve, shoreFactor: maxShore, insideBasin };
}

/**
 * Returns riverbed valley carving depth and riverbank proximity [0..1]
 * so rivers rest naturally recessed inside sculpted terrain valleys with mineral sand/moss banks.
 */
export function getRiverCarveAndBank(x: number, z: number): {
  carveDepth: number;
  bankFactor: number;
  minDist: number;
} {
  let maxCarve = 0;
  let maxBank = 0;
  let minDist = Infinity;

  for (let i = 0; i < CARVE_SEGMENTS.length; i++) {
    const s = CARVE_SEGMENTS[i];
    const apx = x - s.ax;
    const apz = z - s.az;
    const proj = Math.max(0, Math.min(1, (apx * s.abx + apz * s.abz) / s.lenSq));
    const cx = s.ax + s.abx * proj;
    const cz = s.az + s.abz * proj;
    const dist = Math.hypot(x - cx, z - cz);

    if (dist < minDist) minDist = dist;

    const outerRadius = s.halfWidth * 2.25;
    if (dist < outerRadius) {
      const headwaterFade = smoothstep(0.0, 0.08, s.tMid);
      // Flat-bottomed U-shaped river channel with crisp, steep sculpted bank walls
      const channelProfile = 1 - smoothstep(s.halfWidth * 0.72, outerRadius, dist);
      const depth = s.carveDepth * channelProfile * (0.48 + 0.52 * headwaterFade);
      if (depth > maxCarve) maxCarve = depth;

      const bank = (1 - smoothstep(s.halfWidth * 0.75, outerRadius * 1.18, dist)) * (0.45 + 0.55 * headwaterFade);
      if (bank > maxBank) maxBank = bank;
    }
  }

  return { carveDepth: maxCarve, bankFactor: maxBank, minDist };
}

export interface DesertBasinZone {
  center: readonly [number, number];
  rx: number;
  rz: number;
  rotation?: number;
  intensity: number;
}

/**
 * Broad wind-swept Shifting Sands (流沙) desert expanses covering the expanded western flank
 * of Kunlun / Mount Zhong inside the Four Seas and the Great Western Wilderness desert beyond.
 */
export const DESERT_BASIN_ZONES: readonly DesertBasinZone[] = [
  // Inner Western Desert Basin: sweeping flat Shifting Sands plain extending far west past Black River to the Western Sea
  { center: [-46.5, -2.0], rx: 24.5, rz: 31.5, rotation: 0.08, intensity: 0.94 },
  // Northwestern Corridor connecting Mount Zhong's western flank into the Shifting Sands basin
  { center: [-25.0, -29.0], rx: 16.5, rz: 9.5, rotation: -0.15, intensity: 0.88 },
  // Outer Great Western Wilderness Liusha Desert (pushed outward by +28 beyond the enlarged Western Sea)
  { center: [-127.7, -32.4], rx: 47.0, rz: 53.7, rotation: 0.06, intensity: 0.94 },
  // Outer Southwestern Liusha Borderland Sands (pushed outward by +28 beyond the enlarged Western Sea)
  { center: [-128.4, 27.3], rx: 42.7, rz: 38.4, rotation: -0.06, intensity: 0.9 },
];

/**
 * Returns shallow dune-trough depth, golden desert sand coverage [0..1],
 * and stream corridor factor [0..1] across both the canonical Shifting Sands (流沙)
 * stream issuing from Mount Zhong past Kunlun and the broader western desert basins.
 */
export function getShiftingSandsInfluence(x: number, z: number): {
  carveDepth: number;
  sandFactor: number;
  streamFactor: number;
  minDist: number;
} {
  let maxCarve = 0;
  let maxStreamSand = 0;
  let maxBasinSand = 0;
  let minDist = Infinity;

  for (let i = 0; i < SHIFTING_SANDS_SEGMENTS.length; i++) {
    const s = SHIFTING_SANDS_SEGMENTS[i];
    const apx = x - s.ax;
    const apz = z - s.az;
    const proj = Math.max(0, Math.min(1, (apx * s.abx + apz * s.abz) / s.lenSq));
    const cx = s.ax + s.abx * proj;
    const cz = s.az + s.abz * proj;
    const dist = Math.hypot(x - cx, z - cz);

    if (dist < minDist) minDist = dist;

    const troughRadius = s.halfWidth * 1.45;
    if (dist < troughRadius) {
      const headwaterFade = smoothstep(0.0, 0.11, s.tMid);
      const profile = 1 - smoothstep(s.halfWidth * 0.25, troughRadius, dist);
      const depth = s.carveDepth * profile * (0.2 + 0.8 * headwaterFade);
      if (depth > maxCarve) maxCarve = depth;
    }

    const sandOuter = s.halfWidth * 2.95;
    if (dist < sandOuter) {
      const headwaterFade = smoothstep(0.0, 0.05, s.tMid);
      const sand = (1 - smoothstep(s.halfWidth * 0.55, sandOuter, dist)) * (0.55 + 0.45 * headwaterFade);
      if (sand > maxStreamSand) maxStreamSand = sand;
    }
  }

  for (let i = 0; i < DESERT_BASIN_ZONES.length; i++) {
    const zone = DESERT_BASIN_ZONES[i];
    const dx = x - zone.center[0];
    const dz = z - zone.center[1];
    const rot = zone.rotation ?? 0;
    const cosR = Math.cos(rot);
    const sinR = Math.sin(rot);
    const lx = dx * cosR - dz * sinR;
    const lz = dx * sinR + dz * cosR;

    const ang = Math.atan2(lz, lx);
    const edgeWobble = 1 + 0.08 * Math.sin(ang * 3 + i * 1.4) + 0.04 * Math.cos(ang * 5 - i * 0.8);
    const ellipDist = Math.hypot(lx / (zone.rx * edgeWobble), lz / (zone.rz * edgeWobble));
    if (ellipDist < 1.18) {
      const basin = (1 - smoothstep(0.55, 1.18, ellipDist)) * zone.intensity;
      if (basin > maxBasinSand) maxBasinSand = basin;
    }
  }

  return {
    carveDepth: maxCarve,
    sandFactor: Math.max(maxStreamSand, maxBasinSand),
    streamFactor: maxStreamSand,
    minDist,
  };
}

