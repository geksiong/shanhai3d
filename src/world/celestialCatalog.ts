/**
 * Classical Chinese Sky (星官 · Three Enclosures & 28 Mansions) celestial coordinate engine,
 * authentic J2000 star/constellation catalog, Milky Way galactic coordinates, and deterministic
 * flickering background star generator.
 */

export interface ConstellationStarSpec {
  name: string;
  raHours: number; // [0, 24)
  decDeg: number; // [-90, +90]
  mag: number; // apparent visual magnitude (-1.5 .. 5.0)
  colorHex?: number;
}

export interface ChineseConstellationSpec {
  id: string;
  zhName: string;
  enName: string;
  stars: readonly ConstellationStarSpec[];
  /** Pairs of indices into `stars` connected by faint celestial chart lines */
  edges: readonly (readonly [number, number])[];
}

export interface BackgroundStarSpec {
  x: number;
  y: number;
  z: number;
  r: number;
  g: number;
  b: number;
  size: number;
  alpha: number;
  twinklePhase: number;
  twinkleSpeed: number;
}

/**
 * Ancient Central Plains observer latitude (~35° N) tilting the North Celestial Pole
 * 35° above the northern horizon (-Z).
 */
export const OBSERVER_LATITUDE_RAD = (35 * Math.PI) / 180;
export const CELESTIAL_POLE_TILT_RAD = -(Math.PI / 2 - OBSERVER_LATITUDE_RAD);

/**
 * Local Sidereal Time (hours) at midnight (`phase = 0.0`), chosen so the Silver River
 * (Milky Way), Beidou, Zhinü, Hegu, Tianjin, and Xuanwu arch across the midnight sky.
 */
export const MIDNIGHT_LST_HOURS = 20.5;

/** J2000 Galactic North Pole (12h 51.4m, +27.13°) & Galactic Center (17h 45.6m, -29.0°) */
const GALACTIC_NORTH_POLE_RA_HOURS = 12.857;
const GALACTIC_NORTH_POLE_DEC_DEG = 27.127;
const GALACTIC_CENTER_RA_HOURS = 17.76;
const GALACTIC_CENTER_DEC_DEG = -29.0;

/**
 * Converts J2000 equatorial coordinates (RA hours, Dec degrees) into unit cartesian
 * coordinates in the celestial spin group's local frame (+Y = North Celestial Pole,
 * +Z = 0h RA, +X = 6h RA).
 */
export function equatorialToLocalCartesian(
  raHours: number,
  decDeg: number,
  radius = 1,
): [number, number, number] {
  const raRad = (raHours / 24) * Math.PI * 2;
  const decRad = (decDeg * Math.PI) / 180;
  const cosDec = Math.cos(decRad);
  return [
    radius * cosDec * Math.sin(raRad),
    radius * Math.sin(decRad),
    radius * cosDec * Math.cos(raRad),
  ];
}

/**
 * Computes the celestial sphere's sidereal rotation around the polar axis (radians)
 * strictly from the normalized 24-hour in-app cycle phase [0, 1).
 * Stars rise in the East (+X), arc across the South (+Z), and set in the West (-X).
 */
export function computeCelestialSiderealAngle(phase: number): number {
  const p = ((phase % 1) + 1) % 1;
  const lstHours = (MIDNIGHT_LST_HOURS + p * 24) % 24;
  return -(lstHours / 24) * Math.PI * 2;
}

/**
 * Transforms a celestial-local unit direction into world-space direction for a given
 * in-app day/night phase, matching `poleTiltGroup.rotation.x` + `spinGroup.rotation.y`.
 */
export function celestialLocalToWorldDir(
  localDir: readonly [number, number, number],
  phase: number,
): [number, number, number] {
  const spin = computeCelestialSiderealAngle(phase);
  const cosS = Math.cos(spin);
  const sinS = Math.sin(spin);
  // Three.js Y rotation: x' = x*cos + z*sin, z' = -x*sin + z*cos
  const sx = localDir[0] * cosS + localDir[2] * sinS;
  const sy = localDir[1];
  const sz = -localDir[0] * sinS + localDir[2] * cosS;

  // Three.js X rotation by CELESTIAL_POLE_TILT_RAD:
  const cosT = Math.cos(CELESTIAL_POLE_TILT_RAD);
  const sinT = Math.sin(CELESTIAL_POLE_TILT_RAD);
  const wy = sy * cosT - sz * sinT;
  const wz = sy * sinT + sz * cosT;
  return [sx, wy, wz];
}

export const GALACTIC_NORTH_POLE_LOCAL = equatorialToLocalCartesian(
  GALACTIC_NORTH_POLE_RA_HOURS,
  GALACTIC_NORTH_POLE_DEC_DEG,
  1,
);

export const GALACTIC_CENTER_LOCAL = equatorialToLocalCartesian(
  GALACTIC_CENTER_RA_HOURS,
  GALACTIC_CENTER_DEC_DEG,
  1,
);

/**
 * Computes galactic latitude (radians in [-pi/2, +pi/2]) for a local unit celestial vector.
 */
export function computeGalacticLatitudeRad(localDir: readonly [number, number, number]): number {
  const dot =
    localDir[0] * GALACTIC_NORTH_POLE_LOCAL[0] +
    localDir[1] * GALACTIC_NORTH_POLE_LOCAL[1] +
    localDir[2] * GALACTIC_NORTH_POLE_LOCAL[2];
  return Math.asin(Math.max(-1, Math.min(1, dot)));
}

export interface ConstellationLabelAnchor {
  id: string;
  zhName: string;
  enName: string;
  unitDir: readonly [number, number, number];
  x: number;
  y: number;
  z: number;
}

/**
 * Computes a spherical-centroid label anchor for a Chinese constellation, nudged away
 * from any star within 0.048 rad so faint labels sit cleanly beside asterism lines.
 */
export function computeConstellationLabelAnchor(
  constellation: ChineseConstellationSpec,
  radius = 236,
): ConstellationLabelAnchor {
  const starDirs = constellation.stars.map((s) =>
    equatorialToLocalCartesian(s.raHours, s.decDeg, 1),
  );
  let sx = 0;
  let sy = 0;
  let sz = 0;
  for (const [vx, vy, vz] of starDirs) {
    sx += vx;
    sy += vy;
    sz += vz;
  }
  const len = Math.hypot(sx, sy, sz) || 1;
  let ux = sx / len;
  let uy = sy / len;
  let uz = sz / len;

  const minClearance = (cx: number, cy: number, cz: number): number => {
    let bestDot = -1;
    for (const d of starDirs) {
      const dot = cx * d[0] + cy * d[1] + cz * d[2];
      if (dot > bestDot) bestDot = dot;
    }
    return Math.acos(Math.max(-1, Math.min(1, bestDot)));
  };

  if (minClearance(ux, uy, uz) < 0.048) {
    // Build orthonormal tangent frame (east, north) around centroid (ux, uy, uz)
    const refX = Math.abs(uy) < 0.9 ? 0 : 1;
    const refY = Math.abs(uy) < 0.9 ? 1 : 0;
    const refZ = 0;
    // t1 = cross(ref, u)
    let t1x = refY * uz - refZ * uy;
    let t1y = refZ * ux - refX * uz;
    let t1z = refX * uy - refY * ux;
    const t1Len = Math.hypot(t1x, t1y, t1z) || 1;
    t1x /= t1Len;
    t1y /= t1Len;
    t1z /= t1Len;
    // t2 = cross(u, t1)
    const t2x = uy * t1z - uz * t1y;
    const t2y = uz * t1x - ux * t1z;
    const t2z = ux * t1y - uy * t1x;

    let bestAngleClearance = -1;
    let bestUx = ux;
    let bestUy = uy;
    let bestUz = uz;
    const nudge = 0.068;
    // Prefer southward (-t2) on ties so labels sit naturally beneath constellations
    for (let k = 0; k < 12; k++) {
      const theta = (k / 12) * Math.PI * 2 - Math.PI / 2;
      const cosT = Math.cos(theta);
      const sinT = Math.sin(theta);
      let cx = ux + (t1x * cosT + t2x * sinT) * nudge;
      let cy = uy + (t1y * cosT + t2y * sinT) * nudge;
      let cz = uz + (t1z * cosT + t2z * sinT) * nudge;
      const cLen = Math.hypot(cx, cy, cz) || 1;
      cx /= cLen;
      cy /= cLen;
      cz /= cLen;
      const clearance = minClearance(cx, cy, cz);
      if (clearance > bestAngleClearance) {
        bestAngleClearance = clearance;
        bestUx = cx;
        bestUy = cy;
        bestUz = cz;
      }
    }
    ux = bestUx;
    uy = bestUy;
    uz = bestUz;
  }

  return {
    id: constellation.id,
    zhName: constellation.zhName,
    enName: constellation.enName,
    unitDir: [ux, uy, uz],
    x: ux * radius,
    y: uy * radius,
    z: uz * radius,
  };
}

/**
 * Iconic Chinese classical constellations (星官 · Xingguan) with authentic J2000 coordinates.
 */
export const CHINESE_CONSTELLATIONS: readonly ChineseConstellationSpec[] = [
  {
    id: 'beidou',
    zhName: '北斗七星',
    enName: 'Northern Dipper',
    stars: [
      { name: 'Tianshu (Dubhe)', raHours: 11.062, decDeg: 61.75, mag: 1.79, colorHex: 0xffdfaa },
      { name: 'Tianxuan (Merak)', raHours: 11.031, decDeg: 56.38, mag: 2.37, colorHex: 0xeaf2ff },
      { name: 'Tianji (Phecda)', raHours: 11.897, decDeg: 53.69, mag: 2.44, colorHex: 0xe6f0ff },
      { name: 'Tianquan (Megrez)', raHours: 12.257, decDeg: 57.03, mag: 3.31, colorHex: 0xeef4ff },
      { name: 'Yuheng (Alioth)', raHours: 12.9, decDeg: 55.96, mag: 1.77, colorHex: 0xf4f8ff },
      { name: 'Kaiyang (Mizar)', raHours: 13.399, decDeg: 54.93, mag: 2.04, colorHex: 0xf0f6ff },
      { name: 'Yaoguang (Alkaid)', raHours: 13.792, decDeg: 49.31, mag: 1.86, colorHex: 0xcbe0ff },
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 0],
      [3, 4],
      [4, 5],
      [5, 6],
    ],
  },
  {
    id: 'beiji-gouchen',
    zhName: '北極·勾陳',
    enName: 'Purple Pivot & North Pole',
    stars: [
      { name: 'Gouchen Yi (Polaris)', raHours: 2.53, decDeg: 89.26, mag: 1.98, colorHex: 0xfff0c8 },
      { name: 'Gouchen Er (Delta UMi)', raHours: 17.537, decDeg: 86.59, mag: 4.35, colorHex: 0xebf2ff },
      { name: 'Gouchen San (Epsilon UMi)', raHours: 16.766, decDeg: 82.04, mag: 4.23, colorHex: 0xffe4b8 },
      { name: 'Gouchen Si (Zeta UMi)', raHours: 15.734, decDeg: 77.79, mag: 4.28, colorHex: 0xeef4ff },
      { name: 'Beiji Wu (Eta UMi)', raHours: 16.292, decDeg: 75.76, mag: 4.95, colorHex: 0xfff0d4 },
      { name: 'Taizi (Gamma UMi)', raHours: 15.345, decDeg: 71.83, mag: 3.05, colorHex: 0xe4efff },
      { name: 'Di (Kochab)', raHours: 14.845, decDeg: 74.16, mag: 2.08, colorHex: 0xffc78a },
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 5],
      [5, 6],
      [6, 3],
    ],
  },
  {
    id: 'wangliang-gedao',
    zhName: '王良·閣道',
    enName: 'Imperial Corridor',
    stars: [
      { name: 'Wangliang Yi (Caph)', raHours: 0.153, decDeg: 59.15, mag: 2.27, colorHex: 0xfff3d8 },
      { name: 'Wangliang Si (Schedar)', raHours: 0.675, decDeg: 56.54, mag: 2.23, colorHex: 0xffd59e },
      { name: 'Ce (Gamma Cas)', raHours: 0.945, decDeg: 60.72, mag: 2.15, colorHex: 0xcce2ff },
      { name: 'Gedao San (Ruchbah)', raHours: 1.43, decDeg: 60.24, mag: 2.68, colorHex: 0xe8f1ff },
      { name: 'Gedao Er (Segin)', raHours: 1.907, decDeg: 63.67, mag: 3.38, colorHex: 0xd0e4ff },
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
    ],
  },
  {
    id: 'zhinu',
    zhName: '織女',
    enName: 'Weaving Maid',
    stars: [
      { name: 'Zhinu Yi (Vega)', raHours: 18.616, decDeg: 38.78, mag: 0.03, colorHex: 0xd8ecff },
      { name: 'Zhinu Er (Epsilon Lyr)', raHours: 18.739, decDeg: 39.67, mag: 3.85, colorHex: 0xedf4ff },
      { name: 'Zhinu San (Zeta Lyr)', raHours: 18.746, decDeg: 37.6, mag: 4.34, colorHex: 0xfff2db },
      { name: 'Jiantai Er (Beta Lyr)', raHours: 18.835, decDeg: 33.36, mag: 3.52, colorHex: 0xd8e8ff },
      { name: 'Jiantai San (Gamma Lyr)', raHours: 18.982, decDeg: 32.69, mag: 3.24, colorHex: 0xe6f0ff },
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 0],
      [2, 3],
      [3, 4],
      [4, 2],
    ],
  },
  {
    id: 'hegu',
    zhName: '河鼓·牛郎',
    enName: 'Celestial Cowherd',
    stars: [
      { name: 'Hegu San (Tarazed)', raHours: 19.771, decDeg: 10.61, mag: 2.72, colorHex: 0xffd296 },
      { name: 'Hegu Er (Altair)', raHours: 19.846, decDeg: 8.87, mag: 0.76, colorHex: 0xf4f8ff },
      { name: 'Hegu Yi (Alshain)', raHours: 19.922, decDeg: 6.41, mag: 3.71, colorHex: 0xfff0ce },
      { name: 'Youqi San (Delta Aql)', raHours: 19.425, decDeg: 3.11, mag: 3.36, colorHex: 0xf2f6ff },
      { name: 'Tianfu Er (Theta Aql)', raHours: 20.188, decDeg: -0.82, mag: 3.23, colorHex: 0xdcebff },
    ],
    edges: [
      [0, 1],
      [1, 2],
      [1, 3],
      [1, 4],
    ],
  },
  {
    id: 'tianjin',
    zhName: '天津',
    enName: 'Celestial Ford',
    stars: [
      { name: 'Tianjin Si (Deneb)', raHours: 20.69, decDeg: 45.28, mag: 1.25, colorHex: 0xeef5ff },
      { name: 'Tianjin Yi (Sadr)', raHours: 20.37, decDeg: 40.26, mag: 2.23, colorHex: 0xfff1cf },
      { name: 'Niandu Yi (Albireo)', raHours: 19.512, decDeg: 27.96, mag: 3.05, colorHex: 0xffd79e },
      { name: 'Tianjin Er (Delta Cyg)', raHours: 19.75, decDeg: 45.13, mag: 2.87, colorHex: 0xe2eeff },
      { name: 'Tianjin Jiu (Gienah)', raHours: 20.77, decDeg: 33.97, mag: 2.48, colorHex: 0xffe0ad },
      { name: 'Tianjin Ba (Zeta Cyg)', raHours: 21.216, decDeg: 30.23, mag: 3.21, colorHex: 0xffe6bd },
    ],
    edges: [
      [0, 1],
      [1, 2],
      [3, 1],
      [1, 4],
      [4, 5],
    ],
  },
  {
    id: 'shishi-bishi',
    zhName: '室宿·壁宿',
    enName: 'Encampment & Wall Palace',
    stars: [
      { name: 'Shixiu Yi (Markab)', raHours: 23.079, decDeg: 15.21, mag: 2.49, colorHex: 0xddeaff },
      { name: 'Shixiu Er (Scheat)', raHours: 23.063, decDeg: 28.08, mag: 2.42, colorHex: 0xffbc88 },
      { name: 'Bixiu Er (Alpheratz)', raHours: 0.14, decDeg: 29.09, mag: 2.06, colorHex: 0xdcebff },
      { name: 'Bixiu Yi (Algenib)', raHours: 0.22, decDeg: 15.18, mag: 2.83, colorHex: 0xcfe2ff },
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 0],
    ],
  },
  {
    id: 'xin-wei',
    zhName: '心宿·尾宿',
    enName: 'Azure Dragon Heart & Tail',
    stars: [
      { name: 'Fangxiu San (Pi Sco)', raHours: 15.981, decDeg: -26.11, mag: 2.89, colorHex: 0xc9deff },
      { name: 'Fangxiu Si (Dschubba)', raHours: 16.005, decDeg: -22.62, mag: 2.32, colorHex: 0xcce0ff },
      { name: 'Xinxiu Yi (Alniyat)', raHours: 16.353, decDeg: -25.59, mag: 2.89, colorHex: 0xd2e4ff },
      { name: 'Xinxiu Er (Antares · 大火)', raHours: 16.49, decDeg: -26.43, mag: 0.96, colorHex: 0xff9f68 },
      { name: 'Xinxiu San (Tau Sco)', raHours: 16.598, decDeg: -28.22, mag: 2.82, colorHex: 0xcce0ff },
      { name: 'Weixiu Yi (Epsilon Sco)', raHours: 16.836, decDeg: -34.29, mag: 2.29, colorHex: 0xffd59c },
      { name: 'Weixiu Wu (Sargas)', raHours: 17.622, decDeg: -42.99, mag: 1.87, colorHex: 0xffefcb },
      { name: 'Weixiu Ba (Shaula)', raHours: 17.56, decDeg: -37.1, mag: 1.63, colorHex: 0xcce2ff },
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 5],
      [5, 6],
      [6, 7],
    ],
  },
  {
    id: 'shenxiu',
    zhName: '參宿',
    enName: 'White Tiger Three Stars',
    stars: [
      { name: 'Shenxiu Si (Betelgeuse)', raHours: 5.919, decDeg: 7.41, mag: 0.45, colorHex: 0xffa670 },
      { name: 'Shenxiu Wu (Bellatrix)', raHours: 5.419, decDeg: 6.35, mag: 1.64, colorHex: 0xcce2ff },
      { name: 'Shenxiu San (Mintaka)', raHours: 5.533, decDeg: -0.3, mag: 2.23, colorHex: 0xd0e4ff },
      { name: 'Shenxiu Er (Alnilam)', raHours: 5.603, decDeg: -1.2, mag: 1.69, colorHex: 0xd6e8ff },
      { name: 'Shenxiu Yi (Alnitak)', raHours: 5.679, decDeg: -1.94, mag: 1.77, colorHex: 0xd0e4ff },
      { name: 'Shenxiu Liu (Saiph)', raHours: 5.796, decDeg: -9.67, mag: 2.09, colorHex: 0xd6e8ff },
      { name: 'Shenxiu Qi (Rigel)', raHours: 5.242, decDeg: -8.2, mag: 0.13, colorHex: 0xcce4ff },
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 0],
      [2, 6],
      [6, 5],
      [5, 4],
    ],
  },
  {
    id: 'mao-bi',
    zhName: '昴宿·畢宿',
    enName: 'Pleiades & Heavenly Net',
    stars: [
      { name: 'Maoxiu Liu (Alcyone)', raHours: 3.791, decDeg: 24.11, mag: 2.87, colorHex: 0xd2e6ff },
      { name: 'Bixiu Wu (Aldebaran)', raHours: 4.599, decDeg: 16.51, mag: 0.85, colorHex: 0xffb37a },
      { name: 'Bixiu Si (Theta2 Tau)', raHours: 4.477, decDeg: 15.87, mag: 3.4, colorHex: 0xf4f8ff },
      { name: 'Bixiu San (Gamma Tau)', raHours: 4.33, decDeg: 15.63, mag: 3.65, colorHex: 0xffe4b8 },
      { name: 'Bixiu Er (Delta Tau)', raHours: 4.382, decDeg: 17.54, mag: 3.76, colorHex: 0xffe4b8 },
      { name: 'Bixiu Yi (Ain)', raHours: 4.477, decDeg: 19.18, mag: 3.53, colorHex: 0xffe0ad },
    ],
    edges: [
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 5],
      [0, 3],
    ],
  },
  {
    id: 'tianlang-hushi',
    zhName: '天狼·弧矢',
    enName: 'Celestial Wolf & Bow',
    stars: [
      { name: 'Tianlang (Sirius)', raHours: 6.752, decDeg: -16.72, mag: -1.46, colorHex: 0xd8edff },
      { name: 'Junshi Yi (Mirzam)', raHours: 6.378, decDeg: -17.96, mag: 1.98, colorHex: 0xcce2ff },
      { name: 'Hushi Qi (Adhara)', raHours: 6.977, decDeg: -28.97, mag: 1.5, colorHex: 0xcce2ff },
      { name: 'Hushi Yi (Wezen)', raHours: 7.14, decDeg: -26.39, mag: 1.84, colorHex: 0xfff0cb },
      { name: 'Hushi Er (Aludra)', raHours: 7.402, decDeg: -29.3, mag: 2.45, colorHex: 0xd8ebff },
    ],
    edges: [
      [1, 0],
      [0, 3],
      [2, 3],
      [3, 4],
    ],
  },
  {
    id: 'xuanyuan',
    zhName: '軒轅',
    enName: 'Yellow Emperor Dragon',
    stars: [
      { name: 'Xuanyuan Shisi (Regulus)', raHours: 10.139, decDeg: 11.97, mag: 1.35, colorHex: 0xdaeaff },
      { name: 'Xuanyuan Shisan (Eta Leo)', raHours: 10.122, decDeg: 16.76, mag: 3.52, colorHex: 0xedf4ff },
      { name: 'Xuanyuan Shier (Algieba)', raHours: 10.333, decDeg: 19.84, mag: 2.08, colorHex: 0xffd79e },
      { name: 'Xuanyuan Shiyi (Adhafera)', raHours: 10.278, decDeg: 23.42, mag: 3.44, colorHex: 0xfff2da },
      { name: 'Xuanyuan Shi (Rasalas)', raHours: 9.879, decDeg: 26.01, mag: 3.88, colorHex: 0xffe0ad },
      { name: 'Xuanyuan Jiu (Epsilon Leo)', raHours: 9.764, decDeg: 23.77, mag: 2.98, colorHex: 0xffe6bd },
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 5],
    ],
  },
  {
    id: 'nandou',
    zhName: '南斗六星',
    enName: 'Southern Dipper',
    stars: [
      { name: 'Douxiu Yi (Phi Sgr)', raHours: 18.761, decDeg: -26.99, mag: 3.17, colorHex: 0xdcebff },
      { name: 'Douxiu Er (Lambda Sgr)', raHours: 18.466, decDeg: -25.42, mag: 2.82, colorHex: 0xffdfb0 },
      { name: 'Douxiu San (Mu Sgr)', raHours: 18.23, decDeg: -21.06, mag: 3.84, colorHex: 0xd8ebff },
      { name: 'Douxiu Si (Sigma Sgr)', raHours: 18.921, decDeg: -26.3, mag: 2.05, colorHex: 0xcce2ff },
      { name: 'Douxiu Wu (Tau Sgr)', raHours: 19.115, decDeg: -27.67, mag: 3.32, colorHex: 0xffd7a0 },
      { name: 'Douxiu Liu (Zeta Sgr)', raHours: 19.043, decDeg: -29.88, mag: 2.6, colorHex: 0xedf4ff },
    ],
    edges: [
      [2, 1],
      [1, 0],
      [0, 3],
      [3, 4],
      [4, 5],
      [5, 0],
    ],
  },
  {
    id: 'xu-wei',
    zhName: '虛宿·危宿',
    enName: 'Emptiness & Rooftop Mansions',
    stars: [
      { name: 'Xuxiu Yi (Sadalsuud)', raHours: 21.526, decDeg: -5.57, mag: 2.9, colorHex: 0xffe5b8 },
      { name: 'Weixiu Yi (Sadalmelik)', raHours: 22.096, decDeg: -0.32, mag: 2.95, colorHex: 0xffe2b0 },
      { name: 'Weixiu Er (Theta Peg)', raHours: 22.17, decDeg: 6.2, mag: 3.52, colorHex: 0xedf4ff },
      { name: 'Weixiu San (Enif)', raHours: 21.736, decDeg: 9.88, mag: 2.38, colorHex: 0xffc688 },
      { name: 'Renxing Yi (Fomalhaut · 北落師門)', raHours: 22.961, decDeg: -29.62, mag: 1.16, colorHex: 0xe2f0ff },
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [1, 4],
    ],
  },
  {
    id: 'kui-lou',
    zhName: '奎宿·婁宿',
    enName: 'Legs & Bond Mansions',
    stars: [
      { name: 'Kuixiu Jiu (Mirach)', raHours: 1.162, decDeg: 35.62, mag: 2.07, colorHex: 0xffb982 },
      { name: 'Kuixiu Er (Delta And)', raHours: 0.655, decDeg: 30.86, mag: 3.27, colorHex: 0xffcfa0 },
      { name: 'Tiandajiangjun Yi (Almach)', raHours: 2.065, decDeg: 42.33, mag: 2.1, colorHex: 0xffcf98 },
      { name: 'Louxiu San (Hamal)', raHours: 2.12, decDeg: 23.46, mag: 2.01, colorHex: 0xffc78e },
      { name: 'Louxiu Yi (Sheratan)', raHours: 1.911, decDeg: 20.81, mag: 2.64, colorHex: 0xf0f6ff },
    ],
    edges: [
      [1, 0],
      [0, 2],
      [0, 3],
      [3, 4],
    ],
  },
  {
    id: 'tianchuan-wuju',
    zhName: '天船·五車',
    enName: 'Celestial Boat & Five Chariots',
    stars: [
      { name: 'Tianchuan San (Mirfak)', raHours: 3.405, decDeg: 49.86, mag: 1.79, colorHex: 0xfff0cc },
      { name: 'Tianchuan Wu (Delta Per)', raHours: 3.715, decDeg: 47.79, mag: 3.01, colorHex: 0xd8ebff },
      { name: 'Daling Wu (Algol)', raHours: 3.136, decDeg: 40.96, mag: 2.12, colorHex: 0xdcecff },
      { name: 'Wuju Er (Capella)', raHours: 5.278, decDeg: 46.0, mag: 0.08, colorHex: 0xffe9b8 },
      { name: 'Wuju San (Menkalinan)', raHours: 5.992, decDeg: 44.95, mag: 1.9, colorHex: 0xeef5ff },
      { name: 'Wuju Wu (Elnath)', raHours: 5.438, decDeg: 28.61, mag: 1.65, colorHex: 0xd4e8ff },
    ],
    edges: [
      [2, 0],
      [0, 1],
      [1, 3],
      [3, 4],
      [4, 5],
      [5, 3],
    ],
  },
  {
    id: 'waiping',
    zhName: '外屏',
    enName: 'Outer Celestial Fence',
    stars: [
      { name: 'Waiping Yi (Delta Psc)', raHours: 0.815, decDeg: 7.58, mag: 4.43, colorHex: 0xffd5a0 },
      { name: 'Waiping Er (Epsilon Psc)', raHours: 1.048, decDeg: 7.89, mag: 4.27, colorHex: 0xffe4b8 },
      { name: 'Waiping San (Zeta Psc)', raHours: 1.229, decDeg: 7.58, mag: 4.85, colorHex: 0xedf4ff },
      { name: 'Waiping Qi (Alpha Psc)', raHours: 2.034, decDeg: 2.76, mag: 3.82, colorHex: 0xdcecff },
      { name: 'Youshe Yi (Eta Psc)', raHours: 1.525, decDeg: 15.35, mag: 3.62, colorHex: 0xffe0ad },
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [2, 4],
    ],
  },
  {
    id: 'tiancang',
    zhName: '天倉',
    enName: 'Celestial Granary',
    stars: [
      { name: 'Tiancang Yi (Iota Cet)', raHours: 0.324, decDeg: -8.82, mag: 3.56, colorHex: 0xffd49c },
      { name: 'Tiancang Er (Eta Cet)', raHours: 1.143, decDeg: -10.18, mag: 3.45, colorHex: 0xffcf96 },
      { name: 'Tiancang San (Theta Cet)', raHours: 1.4, decDeg: -8.18, mag: 3.6, colorHex: 0xffe0ad },
      { name: 'Tiancang Si (Zeta Cet)', raHours: 1.858, decDeg: -10.33, mag: 3.73, colorHex: 0xffcfa0 },
      { name: 'Tiancang Wu (Tau Cet)', raHours: 1.734, decDeg: -15.94, mag: 3.5, colorHex: 0xffe8c0 },
      { name: 'Tuhu (Beta Cet · 土司空)', raHours: 0.726, decDeg: -17.99, mag: 2.04, colorHex: 0xffdfb0 },
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 5],
      [5, 0],
    ],
  },
];

/**
 * Evaluates a smooth deterministic Milky Way star-cloud & Great Rift modulation factor [0.15, 1.0]
 * in galactic-plane coordinates (lon, lat) so the dense star-river matches the visual star clouds
 * and thins organically along the dark Great Rift dust lane.
 */
function sampleMilkyWayCloudDensity(
  lon: number,
  bRad: number,
  centerDot: number,
): number {
  const riftCenter =
    Math.sin(lon * 2.0 + 0.6) * 0.036 + Math.sin(lon * 5.0 - 1.1) * 0.018;
  const riftDist = Math.abs(bRad - riftCenter);
  const riftWidth = 0.032 + 0.016 * (0.5 + 0.5 * Math.cos(lon * 3.0 + 0.4));
  const inRift = Math.exp(-Math.pow(riftDist / riftWidth, 2.0));
  const centerHemisphere = Math.max(0, Math.min(1, (centerDot + 0.35) / 1.05));
  const riftAtten = 1.0 - inRift * (0.45 + 0.42 * centerHemisphere);

  const cloudMod =
    0.58 +
    0.26 * Math.sin(lon * 3.0 + 1.2 + bRad * 5.0) +
    0.16 * Math.cos(lon * 7.0 - 0.8 + bRad * 9.0);
  const coreBoost = 0.72 + 0.28 * Math.max(0, centerDot);
  return Math.max(0.14, Math.min(1.0, riftAtten * cloudMod * coreBoost));
}

/**
 * Generates deterministic background field stars:
 * - 58% concentrated along the Milky Way galactic plane with organic star-cloud clumping
 *   and Great Rift dust thinning, forming a cohesive Silver River of pinpoint stars
 * - 42% distributed across the full celestial sphere for twinkling night-sky depth
 */
export function generateBackgroundStars(
  totalCount = 5400,
  sphereRadius = 242,
): BackgroundStarSpec[] {
  const stars: BackgroundStarSpec[] = [];
  let seed = 91827345;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 0xffffffff;
  };

  // Orthonormal basis spanning the Galactic Plane (perpendicular to GALACTIC_NORTH_POLE_LOCAL)
  const gz = GALACTIC_NORTH_POLE_LOCAL;
  const gxRaw: [number, number, number] = [1, 0, 0];
  const gxDot = gxRaw[0] * gz[0] + gxRaw[1] * gz[1] + gxRaw[2] * gz[2];
  const gxUnnorm: [number, number, number] = [
    gxRaw[0] - gxDot * gz[0],
    gxRaw[1] - gxDot * gz[1],
    gxRaw[2] - gxDot * gz[2],
  ];
  const gxLen = Math.hypot(gxUnnorm[0], gxUnnorm[1], gxUnnorm[2]) || 1;
  const gx: [number, number, number] = [
    gxUnnorm[0] / gxLen,
    gxUnnorm[1] / gxLen,
    gxUnnorm[2] / gxLen,
  ];
  const gy: [number, number, number] = [
    gz[1] * gx[2] - gz[2] * gx[1],
    gz[2] * gx[0] - gz[0] * gx[2],
    gz[0] * gx[1] - gz[1] * gx[0],
  ];

  const milkyCount = Math.floor(totalCount * 0.63);

  for (let i = 0; i < totalCount; i++) {
    let lx = 0;
    let ly = 0;
    let lz = 1;
    let cloudDensity = 0.7;
    const isMilkyStar = i < milkyCount;

    if (isMilkyStar) {
      // Rejection-sample candidate galactic coordinates so stars clump in bright star-clouds
      // and thin naturally along the Great Rift dark dust lane
      for (let attempt = 0; attempt < 5; attempt++) {
        const lon = rand() * Math.PI * 2;
        const u1 = rand() - 0.5;
        const u2 = rand() - 0.5;
        const u3 = rand() - 0.5;
        // Blend a tight core ribbon with a softer flanking veil
        const spread = rand() < 0.68 ? 0.11 : 0.21;
        const bRad = (u1 + u2 + u3) * spread + Math.sin(lon * 2.0 + 0.7) * 0.025;
        const cosB = Math.cos(bRad);
        const sinB = Math.sin(bRad);
        const cosL = Math.cos(lon);
        const sinL = Math.sin(lon);
        const cx = gx[0] * cosB * cosL + gy[0] * cosB * sinL + gz[0] * sinB;
        const cy = gx[1] * cosB * cosL + gy[1] * cosB * sinL + gz[1] * sinB;
        const cz = gx[2] * cosB * cosL + gy[2] * cosB * sinL + gz[2] * sinB;
        const cDot =
          cx * GALACTIC_CENTER_LOCAL[0] +
          cy * GALACTIC_CENTER_LOCAL[1] +
          cz * GALACTIC_CENTER_LOCAL[2];
        const density = sampleMilkyWayCloudDensity(lon, bRad, cDot);
        lx = cx;
        ly = cy;
        lz = cz;
        cloudDensity = density;
        if (rand() <= density) break;
      }
    } else {
      const lon = rand() * Math.PI * 2;
      const z = rand() * 2 - 1;
      const rPlane = Math.sqrt(Math.max(0, 1 - z * z));
      lx = rPlane * Math.cos(lon);
      ly = z;
      lz = rPlane * Math.sin(lon);
    }

    const tint = rand();
    const r = tint > 0.7 ? 0.97 : 0.80 + tint * 0.16;
    const g = 0.85 + tint * 0.11;
    const b = tint < 0.35 ? 0.99 : 0.78 + tint * 0.18;

    const magMix = Math.pow(rand(), 1.5);

    stars.push({
      x: lx * sphereRadius,
      y: ly * sphereRadius,
      z: lz * sphereRadius,
      r,
      g,
      b,
      size: isMilkyStar ? 1.55 + magMix * 1.15 : 1.75 + magMix * 1.65,
      alpha: isMilkyStar
        ? (0.30 + magMix * 0.40) * (0.68 + 0.32 * cloudDensity)
        : 0.36 + magMix * 0.38,
      twinklePhase: rand() * Math.PI * 2,
      twinkleSpeed: isMilkyStar ? 0.35 + rand() * 0.42 : 0.48 + rand() * 0.68,
    });
  }

  return stars;
}

