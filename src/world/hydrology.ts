export interface RiverHydrologySpec {
  id: string;
  waypoints: ReadonlyArray<readonly [number, number]>;
  /** Visual ribbon base width in world units */
  width: number;
  /** Depth carved into the terrain heightfield along the channel center */
  carveDepth: number;
  /** Mineral pigment tint for the flowing water shader/material */
  colorHex: string;
  /** Optional parent river ID if this tributary empties directly into another river */
  confluenceRiverId?: string;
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
    // Bohai Inland Sea (渤海) — eastern inner gulf receiving the Yellow River and Yi-Luo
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
 * through mountain valleys across both the Inner Continent and Outer Wilderness Lands,
 * terminating cleanly at true coastlines, inland seas, or river confluences.
 */
export const RIVER_HYDROLOGY_SPECS: readonly RiverHydrologySpec[] = [
  // ================= INNER CONTINENT RIVERS (11) =================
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
      [-22.2, -28.8],
      [-27.5, -28.2],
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
  {
    // Yi & Luo Rivers (伊洛之水): Central plains south of Pingfeng (Jiaochong), past Hua She, Ming She & Manqu -> Bohai
    id: 'yi-luo-river',
    waypoints: [
      [-12.0, 10.3],
      [-7.5, 10.6],
      [0.0, 6.8],
      [6.2, 5.4],
      [13.5, 8.0],
      [18.2, 3.4],
      [22.5, -1.2],
      [27.2, -5.0],
    ],
    width: 1.75,
    carveDepth: 1.95,
    colorHex: '#4E8285',
  },
  {
    // Hu Water (湖水): Issues north of Taolin Forest & Denglin Grove, flows north into the Yellow River
    id: 'hu-water',
    waypoints: [
      [-7.2, 1.5],
      [-7.6, -5.5],
      [-7.6, -12.5],
      [-7.0, -19.2],
    ],
    width: 1.45,
    carveDepth: 1.85,
    colorHex: '#5D8E7A',
    confluenceRiverId: 'yellow-river',
  },
  {
    // Ying River (英水): South of Mount Qingqiu -> flows south past Chiru into Southern Sea
    id: 'ying-river',
    waypoints: [
      [2.0, 29.5],
      [2.2, 34.5],
      [1.8, 38.8],
      [1.2, 42.2],
      [0.5, 43.8],
      [-0.1, 45.2],
    ],
    width: 1.55,
    carveDepth: 1.9,
    colorHex: '#3B7B74',
  },
  {
    // Cinnabar / Dan River (丹水): Rises from Mount Danxue, flows south into the Southern Sea
    id: 'cinnabar-river',
    waypoints: [
      [19.5, 30.5],
      [19.6, 33.0],
      [20.0, 35.0],
      [20.6, 36.6],
      [21.3, 38.0],
    ],
    width: 1.5,
    carveDepth: 1.9,
    colorHex: '#B65848',
  },
  {
    // Guai River (怪水): Mount Niuyang & Xuan Gui -> flows east into the Southeastern Sea
    id: 'guai-river',
    waypoints: [
      [9.2, 36.8],
      [12.5, 37.4],
      [16.2, 37.8],
      [17.8, 38.1],
      [19.3, 38.4],
    ],
    width: 1.48,
    carveDepth: 1.88,
    colorHex: '#3E7A82',
  },
  {
    // Huan River (环水): Issues from Mount Taishan (Dongshan Jing), flows southeast into the Eastern Sea
    id: 'huan-river',
    waypoints: [
      [38.8, 13.5],
      [40.6, 14.8],
      [41.5, 15.5],
      [42.8, 16.6],
      [44.0, 17.7],
    ],
    width: 1.45,
    carveDepth: 1.85,
    colorHex: '#4B8B8A',
  },
  {
    // Qiao River (谯水): Rises at Mount Qiaoming -> flows west into the Northern Sea
    id: 'qiao-river',
    waypoints: [
      [-6.0, -40.2],
      [-12.5, -42.0],
      [-18.8, -42.2],
      [-21.8, -42.2],
      [-24.0, -42.2],
    ],
    width: 1.55,
    carveDepth: 1.92,
    colorHex: '#376278',
  },
  {
    // Guan River (观水): Issues from Mount Taiqi -> flows west through Shifting Sands into Western Sea
    id: 'guan-river',
    waypoints: [
      [-42.0, -13.0],
      [-45.8, -13.0],
      [-48.4, -13.1],
      [-51.1, -13.2],
      [-52.6, -13.3],
    ],
    width: 1.35,
    carveDepth: 1.0,
    colorHex: '#4E7D86',
  },

  // ================= OUTER WILDERNESS RIVERS (13) =================
  {
    // Great River / Changjiang (江水): Rises on Mount Min, flows northeast past Mount Dongting -> Southern Sea
    id: 'great-river',
    waypoints: [
      [-26.5, 144.0],
      [-29.2, 135.0],
      [-30.2, 124.0],
      [-29.5, 112.0],
      [-29.2, 102.0],
      [-26.5, 95.0],
      [-24.1, 89.6],
    ],
    width: 2.4,
    carveDepth: 2.28,
    colorHex: '#33757D',
  },
  {
    // Xiang River (湘水): Flows north of Si Rhino & Mount Cangwu past Mount Dongting -> Southern Sea
    id: 'xiang-river',
    waypoints: [
      [-15.0, 107.0],
      [-20.5, 103.5],
      [-25.5, 98.0],
      [-28.2, 95.0],
      [-29.3, 93.0],
      [-30.4, 90.9],
    ],
    width: 1.85,
    carveDepth: 2.05,
    colorHex: '#3D8882',
  },
  {
    // Outer Southern Red Water (南荒赤水): Between Shuangshuang (W) & Cangwu (E), past Sanzhu Tree & east of Yanhuo -> Southern Sea
    id: 'outer-red-river',
    waypoints: [
      [-27.2, 116.5],
      [-26.8, 122.5],
      [-19.0, 123.5],
      [-9.5, 120.2],
      [-3.5, 119.5],
      [2.8, 123.5],
      [4.2, 135.5],
      [4.6, 146.0],
      [4.8, 155.0],
      [4.8, 157.8],
    ],
    width: 2.05,
    carveDepth: 2.15,
    colorHex: '#A64E3E',
  },
  {
    // Yu River (郁水): Flows east north of Diaoti Country into the Southeastern Outer Sea
    id: 'yu-river',
    waypoints: [
      [16.0, 127.0],
      [27.0, 128.5],
      [40.0, 128.0],
      [53.0, 127.2],
      [65.5, 125.8],
      [71.8, 124.8],
      [72.7, 124.6],
      [74.9, 124.3],
    ],
    width: 1.75,
    carveDepth: 1.98,
    colorHex: '#3A7B72',
  },
  {
    // Zegeng & Pang Rivers (泽更·滂水): Issues from Mount Luwu, flows southward to Pang Bay -> Southern Sea
    id: 'zegeng-river',
    waypoints: [
      [-4.5, 105.5],
      [4.0, 108.5],
      [14.0, 112.0],
      [20.2, 130.0],
      [23.2, 142.0],
      [24.7, 146.8],
      [26.3, 152.2],
    ],
    width: 1.7,
    carveDepth: 1.95,
    colorHex: '#467D84',
  },
  {
    // Rong Water (荣水): Southwestern Outer Wilderness stream ending beside Ehuang & Mount Buting
    id: 'rong-water',
    waypoints: [
      [-51.0, 113.0],
      [-52.0, 122.0],
      [-52.5, 131.0],
      [-57.5, 139.0],
      [-59.7, 140.7],
      [-61.4, 142.0],
    ],
    width: 1.65,
    carveDepth: 1.92,
    colorHex: '#4C7A82',
  },
  {
    // Outer Northern Black River (幽都黑水): Issues from Mount Youdu into the Northern Sea
    id: 'black-river-north',
    waypoints: [
      [-2.6, -112.5],
      [-7.5, -107.0],
      [-11.5, -101.5],
      [-12.6, -98.8],
      [-13.8, -97.1],
    ],
    width: 1.95,
    carveDepth: 2.08,
    colorHex: '#254354',
  },
  {
    // Lian River (㶌水): Issues from Mount Wangwu, flows northwest toward Great Northern Shore & Marsh
    id: 'lian-river',
    waypoints: [
      [11.0, -118.5],
      [14.2, -125.5],
      [15.2, -133.5],
      [13.5, -141.5],
      [7.5, -147.5],
      [-1.5, -151.2],
      [-2.0, -151.6],
      [-3.1, -152.4],
    ],
    width: 1.7,
    carveDepth: 1.95,
    colorHex: '#356074',
  },
  {
    // Sheng River (绳水): Issues from Mount Jieshi, flows east into the Northeastern Sea
    id: 'sheng-river',
    waypoints: [
      [76.8, -93.8],
      [78.5, -93.6],
      [80.8, -93.1],
      [82.0, -92.8],
      [82.9, -92.5],
      [84.4, -92.2],
    ],
    width: 1.6,
    carveDepth: 1.92,
    colorHex: '#3D6F7D',
  },
  {
    // Jishi Yellow River (积石河水): Pours west past Mount Jishi through the Great Western Desert -> Outer Western Sea
    id: 'jishi-yellow-river',
    waypoints: [
      [-94.0, -47.5],
      [-104.0, -49.2],
      [-118.0, -50.2],
      [-134.0, -49.0],
      [-146.5, -48.2],
      [-154.2, -48.0],
      [-159.8, -48.0],
      [-162.8, -48.0],
    ],
    width: 2.1,
    carveDepth: 2.15,
    colorHex: '#B6914B',
  },
  {
    // Jianghan River (匠韩之水): Issues from Mount Guanti, flows west through NW sands -> Outer Western Sea
    id: 'jianghan-river',
    waypoints: [
      [-116.5, -70.5],
      [-123.5, -67.5],
      [-131.5, -65.2],
      [-139.0, -64.3],
      [-145.0, -64.0],
      [-150.5, -64.0],
    ],
    width: 1.75,
    carveDepth: 1.98,
    colorHex: '#3E6B7B',
  },
  {
    // Zhuoyu River (浊浴之水): Issues from Mount Yin (Tiangou), flows south -> Western Sea bay
    id: 'zhuoyu-river',
    waypoints: [
      [-98.5, -21.5],
      [-100.5, -14.0],
      [-102.0, -6.5],
      [-101.2, -1.0],
      [-99.8, 1.8],
      [-99.5, 2.1],
      [-99.0, 2.8],
    ],
    width: 1.65,
    carveDepth: 1.92,
    colorHex: '#4F7B82',
  },
  {
    // Sweet Water (甘水): Flows through Tang Valley beside Fusang, Xihe & Tianwu -> Eastern Sea
    id: 'sweet-water',
    waypoints: [
      [123.5, 33.5],
      [121.0, 40.5],
      [122.0, 47.5],
      [126.0, 50.8],
      [131.5, 51.4],
      [134.1, 51.0],
      [135.9, 50.6],
    ],
    width: 1.75,
    carveDepth: 1.98,
    colorHex: '#4A968A',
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

// Pre-sample smooth Catmull-Rom polyline points grouped per river with an AABB early-exit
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

interface SampledRiverGroup {
  id: string;
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
  segments: readonly SampledRiverSegment[];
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

const CARVE_RIVER_GROUPS: readonly SampledRiverGroup[] = (() => {
  const groups: SampledRiverGroup[] = [];
  for (const spec of RIVER_HYDROLOGY_SPECS) {
    const pts = sampleRiverCenterline(spec.waypoints, 6);
    const segs: SampledRiverSegment[] = [];
    let minX = Infinity;
    let maxX = -Infinity;
    let minZ = Infinity;
    let maxZ = -Infinity;
    let maxOuter = 0;

    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i];
      const b = pts[i + 1];
      const abx = b.x - a.x;
      const abz = b.z - a.z;
      const lenSq = abx * abx + abz * abz;
      if (lenSq < 1e-6) continue;
      const tMid = (a.t + b.t) * 0.5;
      const widthScale = 0.62 + Math.pow(tMid, 0.72) * 0.62;
      const halfWidth = spec.width * 0.5 * widthScale;
      const outer = halfWidth * 2.25 * 1.25;
      if (outer > maxOuter) maxOuter = outer;

      minX = Math.min(minX, a.x, b.x);
      maxX = Math.max(maxX, a.x, b.x);
      minZ = Math.min(minZ, a.z, b.z);
      maxZ = Math.max(maxZ, a.z, b.z);

      segs.push({
        ax: a.x,
        az: a.z,
        bx: b.x,
        bz: b.z,
        abx,
        abz,
        lenSq,
        halfWidth,
        carveDepth: spec.carveDepth,
        tMid,
      });
    }

    const pad = maxOuter + 20.0;
    groups.push({
      id: spec.id,
      minX: minX - pad,
      maxX: maxX + pad,
      minZ: minZ - pad,
      maxZ: maxZ + pad,
      segments: segs,
    });
  }
  return groups;
})();

const RIVER_GROUP_BY_ID: Readonly<Record<string, SampledRiverGroup>> = Object.fromEntries(
  CARVE_RIVER_GROUPS.map((g) => [g.id, g]),
);

/**
 * Returns minimum horizontal distance from (x, z) to a specific river's sampled centerline.
 */
export function getDistanceToRiver(riverId: string, x: number, z: number): number {
  const group = RIVER_GROUP_BY_ID[riverId];
  if (!group) return Infinity;
  let minDist = Infinity;
  for (let i = 0; i < group.segments.length; i++) {
    const s = group.segments[i];
    const apx = x - s.ax;
    const apz = z - s.az;
    const proj = Math.max(0, Math.min(1, (apx * s.abx + apz * s.abz) / s.lenSq));
    const cx = s.ax + s.abx * proj;
    const cz = s.az + s.abz * proj;
    const dist = Math.hypot(x - cx, z - cz);
    if (dist < minDist) minDist = dist;
  }
  return minDist;
}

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

  for (let gIdx = 0; gIdx < CARVE_RIVER_GROUPS.length; gIdx++) {
    const group = CARVE_RIVER_GROUPS[gIdx];
    if (x < group.minX || x > group.maxX || z < group.minZ || z > group.maxZ) {
      continue;
    }

    const segs = group.segments;
    for (let i = 0; i < segs.length; i++) {
      const s = segs[i];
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

