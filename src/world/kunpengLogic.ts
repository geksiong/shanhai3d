/**
 * Pure simulation, spatial audio attenuation, sighting detection, and Index query
 * matching for the apocryphal 鲲鹏 (Kunpeng) — a colossal flying fish of the northern
 * night skies that is famously associated with the Shan Hai Jing despite originating
 * in the Zhuangzi (《庄子·逍遥游》).
 */

export type KunpengLifecyclePhase = 'dormant' | 'appearing' | 'flying' | 'disappearing';

export interface KunpengSimState {
  phase: KunpengLifecyclePhase;
  /** Seconds elapsed in the current phase */
  phaseElapsed: number;
  /** Target duration (seconds) for the current phase */
  phaseDuration: number;
  /** Continuous flight curve clock (seconds) */
  flightTime: number;
  /** Seed offset so each appearance traces a slightly different path */
  pathSeed: number;
  /** Seconds remaining until the next faint skyward cry */
  cryCooldown: number;
  /** Total cries emitted in the current session */
  cryCount: number;
  /** World-space position in the northern sky */
  x: number;
  y: number;
  z: number;
  /** Heading yaw (radians, matching Three.js +Z forward convention via atan2(dx, dz)) */
  yaw: number;
  /** Pitch angle (radians, positive = nose tilted up) */
  pitch: number;
  /** Bank roll angle (radians, leans into turns) */
  roll: number;
  /** Opacity / manifestation factor in [0, 1] */
  opacity: number;
  /** Wing-beat animation phase (radians) */
  wingPhase: number;
  /** Tail-swim undulation phase (radians) */
  tailPhase: number;
}

export interface KunpengStepResult {
  state: KunpengSimState;
  emittedCry: boolean;
}

export interface KunpengAudioSpatial {
  /** Normalized gain [0, 1]; faint in the south (~0.14), swells smoothly to the north (~0.88) */
  gain: number;
  /** Stereo pan [-0.85, +0.85] relative to listener heading */
  pan: number;
  /** Horizontal distance from listener to Kunpeng */
  horizontalDistance: number;
  /** True when the traveler has rushed well into the northern half of the world */
  isNearNorth: boolean;
}

export const KUNPENG_FLIGHT_CENTER = {
  x: 0,
  y: 32,
  z: -78,
} as const;

export const KUNPENG_APPEAR_SECONDS = 3.5;
export const KUNPENG_DISAPPEAR_SECONDS = 4.0;

/**
 * Parses optional URL query override (`?kunpeng=1` or `?kunpeng=always`)
 * for deterministic previewing of Kunpeng's northern night flight.
 */
export function parseKunpengOverride(search: string): boolean {
  try {
    const params = new URLSearchParams(search);
    const val = params.get('kunpeng');
    return val === '1' || val === 'true' || val === 'always';
  } catch {
    return false;
  }
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

/**
 * Evaluates Kunpeng's soaring Lissajous figure-eight trajectory in the northern skies (z < -30).
 */
export function evaluateKunpengFlightPose(
  flightTime: number,
  pathSeed: number,
): {
  x: number;
  y: number;
  z: number;
  yaw: number;
  pitch: number;
  roll: number;
} {
  const t = flightTime * 0.14 + pathSeed;
  const rx = 46;
  const rz = 32;

  const samplePos = (u: number) => {
    const x = KUNPENG_FLIGHT_CENTER.x + Math.sin(u) * rx + Math.sin(u * 2.1 + 0.7) * 8;
    const z = KUNPENG_FLIGHT_CENTER.z + Math.sin(u * 2 + 0.4) * rz * 0.72 + Math.cos(u * 0.85) * 10;
    const y = KUNPENG_FLIGHT_CENTER.y + Math.sin(u * 1.65 + 1.1) * 5.2 + Math.cos(u * 0.9) * 2.4;
    return { x, y, z };
  };

  const p0 = samplePos(t);
  const p1 = samplePos(t + 0.04);
  const pPrev = samplePos(t - 0.04);

  const dx = p1.x - p0.x;
  const dy = p1.y - p0.y;
  const dz = p1.z - p0.z;
  const horiz = Math.hypot(dx, dz) || 1;

  const yaw = Math.atan2(dx, dz);
  const pitch = clamp(Math.atan2(dy, horiz), -0.35, 0.35);

  // Compute curvature for natural wing-bank roll into turns
  const vx0 = p0.x - pPrev.x;
  const vz0 = p0.z - pPrev.z;
  const vx1 = p1.x - p0.x;
  const vz1 = p1.z - p0.z;
  const cross = vx0 * vz1 - vz0 * vx1;
  const turnRate = cross / (Math.hypot(vx0, vz0) * Math.hypot(vx1, vz1) + 1e-6);
  const roll = clamp(-turnRate * 3.8, -0.42, 0.42);

  return { x: p0.x, y: p0.y, z: p0.z, yaw, pitch, roll };
}

export function createInitialKunpengState(
  forcePromptSpawn = false,
  rng: () => number = Math.random,
): KunpengSimState {
  const pathSeed = rng() * Math.PI * 2;
  const pose = evaluateKunpengFlightPose(0, pathSeed);
  return {
    phase: 'dormant',
    phaseElapsed: 0,
    phaseDuration: forcePromptSpawn ? 0.45 : 14 + rng() * 24,
    flightTime: 0,
    pathSeed,
    cryCooldown: 1.2,
    cryCount: 0,
    x: pose.x,
    y: pose.y,
    z: pose.z,
    yaw: pose.yaw,
    pitch: pose.pitch,
    roll: pose.roll,
    opacity: 0,
    wingPhase: 0,
    tailPhase: 0,
  };
}

/**
 * Advances Kunpeng's nocturnal appearance lifecycle and soaring kinematics.
 * Appears randomly during night (`nightFactor >= 0.45`), flies around the northern
 * sky for ~30-42s, emits periodic faint cries, and fades away until the next window.
 */
export function stepKunpengState(
  prev: KunpengSimState,
  dtSec: number,
  nightFactor: number,
  paused: boolean,
  forcePromptSpawn = false,
  rng: () => number = Math.random,
): KunpengStepResult {
  if (paused || dtSec <= 0) {
    return { state: prev, emittedCry: false };
  }

  const dt = Math.min(0.25, dtSec);
  const isNight = nightFactor >= 0.45;
  let {
    phase,
    phaseElapsed,
    phaseDuration,
    flightTime,
    pathSeed,
    cryCooldown,
    cryCount,
  } = prev;
  let emittedCry = false;

  if (phase === 'dormant') {
    if (isNight) {
      phaseElapsed += dt;
      if (phaseElapsed >= phaseDuration) {
        phase = 'appearing';
        phaseElapsed = 0;
        phaseDuration = KUNPENG_APPEAR_SECONDS;
        flightTime = 0;
        pathSeed = rng() * Math.PI * 2;
        cryCooldown = 1.1; // First distant cry right as it materializes
      }
    } else {
      // Wait quietly during day; reset countdown so night entry feels natural
      phaseElapsed = 0;
      if (forcePromptSpawn) {
        phaseDuration = 0.45;
      }
    }
  } else if (phase === 'appearing') {
    phaseElapsed += dt;
    flightTime += dt;
    if (!isNight) {
      phase = 'disappearing';
      phaseElapsed = 0;
      phaseDuration = KUNPENG_DISAPPEAR_SECONDS;
    } else if (phaseElapsed >= phaseDuration) {
      phase = 'flying';
      phaseElapsed = 0;
      phaseDuration = 28 + rng() * 14;
    }
  } else if (phase === 'flying') {
    phaseElapsed += dt;
    flightTime += dt;
    if (!isNight || phaseElapsed >= phaseDuration) {
      phase = 'disappearing';
      phaseElapsed = 0;
      phaseDuration = KUNPENG_DISAPPEAR_SECONDS;
    }
  } else if (phase === 'disappearing') {
    phaseElapsed += dt;
    flightTime += dt;
    if (phaseElapsed >= phaseDuration) {
      phase = 'dormant';
      phaseElapsed = 0;
      phaseDuration = forcePromptSpawn ? 2.5 : 22 + rng() * 30;
    }
  }

  let opacity = 0;
  if (phase === 'appearing') {
    opacity = smoothstep(0, phaseDuration, phaseElapsed);
  } else if (phase === 'flying') {
    opacity = 1;
  } else if (phase === 'disappearing') {
    opacity = 1 - smoothstep(0, phaseDuration, phaseElapsed);
  }

  // Periodic faint cry while active in the sky
  if ((phase === 'appearing' || phase === 'flying') && opacity > 0.18) {
    cryCooldown -= dt;
    if (cryCooldown <= 0) {
      emittedCry = true;
      cryCount += 1;
      cryCooldown = 4.6 + rng() * 2.8;
    }
  }

  const pose = evaluateKunpengFlightPose(flightTime, pathSeed);
  const wingPhase = prev.wingPhase + dt * 1.45;
  const tailPhase = prev.tailPhase + dt * 2.4;

  return {
    state: {
      phase,
      phaseElapsed,
      phaseDuration,
      flightTime,
      pathSeed,
      cryCooldown,
      cryCount,
      x: pose.x,
      y: pose.y,
      z: pose.z,
      yaw: pose.yaw,
      pitch: pose.pitch,
      roll: pose.roll,
      opacity,
      wingPhase,
      tailPhase,
    },
    emittedCry,
  };
}

/**
 * Computes spatial loudness and stereo pan for Kunpeng's cry.
 * Faint even from the southern lands (~0.14) so the player hears something mysterious
 * to the north, swelling richly (~0.88) as they rush northward toward Kunpeng.
 */
export function computeKunpengAudioSpatial(
  listenerX: number,
  listenerZ: number,
  cameraYaw: number,
  kunpengX: number,
  kunpengZ: number,
): KunpengAudioSpatial {
  const dx = kunpengX - listenerX;
  const dz = kunpengZ - listenerZ;
  const horizontalDistance = Math.hypot(dx, dz);

  // Distance attenuation: very close (< 28) -> ~0.88, mid-north (~60) -> ~0.55, south spawn (~105) -> ~0.16
  const nearFactor = 1 - smoothstep(24, 130, horizontalDistance);
  const gain = clamp(0.12 + nearFactor * 0.76, 0.1, 0.9);

  // Camera right vector is (cos(cameraYaw), -sin(cameraYaw)) because forward is (-sin(cameraYaw), -cos(cameraYaw))
  const dirX = horizontalDistance > 0.01 ? dx / horizontalDistance : 0;
  const dirZ = horizontalDistance > 0.01 ? dz / horizontalDistance : -1;
  const rightX = Math.cos(cameraYaw);
  const rightZ = -Math.sin(cameraYaw);
  const pan = clamp((dirX * rightX + dirZ * rightZ) * 0.85, -0.85, 0.85);

  return {
    gain,
    pan,
    horizontalDistance,
    isNearNorth: listenerZ <= -28 || horizontalDistance <= 58,
  };
}

/**
 * Determines whether the player can clearly spot Kunpeng soaring in the northern sky.
 * Checks visibility opacity, world distance, and camera view-cone alignment.
 */
export function isKunpengSpottedInView(
  camX: number,
  camY: number,
  camZ: number,
  lookDirX: number,
  lookDirY: number,
  lookDirZ: number,
  kunpeng: Pick<KunpengSimState, 'x' | 'y' | 'z' | 'opacity'>,
): boolean {
  if (kunpeng.opacity < 0.3) return false;
  const vx = kunpeng.x - camX;
  const vy = kunpeng.y - camY;
  const vz = kunpeng.z - camZ;
  const dist = Math.hypot(vx, vy, vz);
  if (dist < 1e-3 || dist > 165) return false;

  const lookLen = Math.hypot(lookDirX, lookDirY, lookDirZ) || 1;
  const dot = (vx * lookDirX + vy * lookDirY + vz * lookDirZ) / (dist * lookLen);
  return dot >= 0.86;
}

/**
 * Returns true when an Entity Index search query refers to 鲲鹏 (Kunpeng),
 * the giant fish-bird from the Zhuangzi often mistaken for a Shan Hai Jing creature.
 */
export function matchesKunpengQuery(rawQuery: string): boolean {
  const q = rawQuery.trim().toLowerCase();
  if (q.length === 0) return false;

  const normalized = q.replace(/[\s\-_·]+/g, '');
  const chineseKeywords = ['鲲鹏', '鲲', '鹏', '北冥', '逍遥游', '庄子', '大鱼'];
  for (const kw of chineseKeywords) {
    if (q.includes(kw)) return true;
  }

  const latinKeywords = [
    'kunpeng',
    'kun-peng',
    'bigfish',
    'giantfish',
    'flyingfish',
    'skyfish',
    'zhuangzi',
    'xiaoyaoyou',
    'beiming',
    'roc',
  ];
  for (const kw of latinKeywords) {
    if (normalized.includes(kw.replace(/-/g, ''))) return true;
  }

  // Also match exact word/prefix "kun" or "peng" or "fish"
  if (normalized === 'kun' || normalized === 'peng' || normalized === 'fish') {
    return true;
  }

  return false;
}

export interface KunpengApocryphalLore {
  id: string;
  catalogTag: string;
  nameEn: string;
  nameZh: string;
  pinyin: string;
  provenanceEn: string;
  provenanceZh: string;
  clarificationHeadline: string;
  clarificationBody: string[];
  originalChinese: string;
  englishTranslation: string;
  explorerHintEn: string;
  explorerHintZh: string;
}

export const KUNPENG_APOCRYPHAL_LORE: KunpengApocryphalLore = {
  id: 'kunpeng-apocryphal',
  catalogTag: 'APOCRYPHAL · 典籍辨伪',
  nameEn: 'Kunpeng',
  nameZh: '鲲鹏',
  pinyin: 'Kūnpéng',
  provenanceEn: 'Zhuangzi · Xiaoyaoyou ("Free and Easy Wandering")',
  provenanceZh: '《庄子·逍遥游》',
  clarificationHeadline: 'Not in the Shan Hai Jing · 非《山海经》所载',
  clarificationBody: [
    'Although many modern readers, games, and encyclopedias associate the colossal fish-bird Kunpeng with the Shan Hai Jing because of its oceanic vastness and mythic scale, Kunpeng does not actually appear anywhere in the Shan Hai Jing.',
    'The legend originates instead in the opening chapter of the Zhuangzi (《庄子·逍遥游》, 4th–3rd century BCE). In that philosophical allegory, an unimaginably vast fish named Kun dwells in the Dark Northern Abyss (北冥), then transforms into the giant bird Peng whose wings stretch like clouds hung from heaven as it rides the ninety-thousand-li whirlwind toward the Southern Sea.',
    'Because the Shan Hai Jing catalogs the Northern Sea (北海) and wonders beyond the four oceans, later folklore and popular culture frequently conflated Zhuangzi’s Kunpeng with the Shan Hai Jing bestiary—and so here, as a playful nod to that enduring myth, a fleeting nocturnal apparition of Kunpeng still drifts across the northern night skies.',
  ],
  originalChinese:
    '北冥有鱼，其名为鲲。鲲之大，不知其几千里也；化而为鸟，其名为鹏。鹏之背，不知其几千里也；怒而飞，其翼若垂天之云。',
  englishTranslation:
    'In the Dark Northern Abyss there is a fish whose name is Kun. So vast is Kun that none know how many thousand li it spans. It transforms into a bird whose name is Peng. The back of Peng spans unknown thousands of li; when it rouses itself and takes flight, its wings are like clouds suspended across the sky.',
  explorerHintEn:
    'In Explorer Mode at night, listen closely for a faint cry from the north and rush northward to gaze up into the starry sky.',
  explorerHintZh: '夜游探索模式时，若闻北方天际隐约长鸣，不妨疾步北上仰观星穹。',
};
