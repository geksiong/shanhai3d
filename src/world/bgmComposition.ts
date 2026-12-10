export type BgmCardinalDirection = 'west' | 'south' | 'east' | 'north';

export type BgmRegionId =
  | 'central'
  | 'inner_west'
  | 'inner_south'
  | 'inner_east'
  | 'inner_north'
  | 'outer_west'
  | 'outer_south'
  | 'outer_east'
  | 'outer_north';

export type BgmInstrumentKind =
  | 'guqin'
  | 'banhu'
  | 'dizi'
  | 'guzheng'
  | 'matouqin'
  | 'oud'
  | 'gamelan'
  | 'koto'
  | 'overtone';

export type BgmPercussionKind =
  | 'bianzhong'
  | 'frame_drum'
  | 'woodblock'
  | 'daf'
  | 'gong'
  | 'shaman_drum';

export interface BgmThemeSpec {
  id: BgmRegionId;
  nameEn: string;
  nameZh: string;
  styleLabel: string;
  bpm: number;
  rootMidi: number;
  droneMidi: number;
  droneFifthMidi: number;
  scaleIntervals: readonly number[];
  /** Scale degree indices (-1 = rest) for a 16-step eighth-note cycle */
  melodyPattern: readonly number[];
  /** Scale degree indices (-1 = rest) for sparse lower accompaniment / chime */
  counterPattern: readonly number[];
  /** 16-step percussion accent ('H' = accented hit, 'L' = soft pulse, '' = rest) */
  percussionPattern: readonly ('' | 'H' | 'L')[];
  leadInstrument: BgmInstrumentKind;
  percussion: BgmPercussionKind;
  droneBrightnessHz: number;
  overtoneGain: number;
  reverbMix: number;
}

export interface BgmZoneEvaluation {
  radius: number;
  centralMix: number;
  exoticness: number;
  directionWeights: Record<BgmCardinalDirection, number>;
  primaryDirection: BgmCardinalDirection;
  primaryRegion: BgmRegionId;
  theme: BgmThemeSpec;
}

export interface BgmPreferences {
  enabled: boolean;
  volume: number;
}

export const BGM_STORAGE_KEY = 'shanhaijing_atlas_bgm_v1';

export const DEFAULT_BGM_PREFERENCES: BgmPreferences = {
  enabled: true,
  volume: 0.55,
};

function clamp01(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.min(1, value));
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

export function midiToHz(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

const BGM_THEMES: Readonly<Record<BgmRegionId, BgmThemeSpec>> = {
  central: {
    id: 'central',
    nameEn: 'Central Highlands',
    nameZh: '中原雅乐',
    styleLabel: 'Ancient Court Guqin & Bianzhong',
    bpm: 62,
    rootMidi: 60, // C4 — classical Gong pentatonic
    droneMidi: 48, // C3
    droneFifthMidi: 55, // G3
    scaleIntervals: [0, 2, 4, 7, 9],
    melodyPattern: [0, -1, 2, -1, 4, -1, 3, 2, 1, -1, 0, -1, 2, 3, 4, -1],
    counterPattern: [0, -1, -1, -1, -1, -1, 2, -1, 3, -1, -1, -1, 0, -1, -1, -1],
    percussionPattern: ['H', '', '', '', '', '', 'L', '', '', '', 'L', '', '', '', '', ''],
    leadInstrument: 'guqin',
    percussion: 'bianzhong',
    droneBrightnessHz: 540,
    overtoneGain: 0.08,
    reverbMix: 0.42,
  },
  inner_west: {
    id: 'inner_west',
    nameEn: 'Inner West — Kunlun & Qin',
    nameZh: '秦陇古调',
    styleLabel: 'Shaanxi Folk Banhu & Frame Drum',
    bpm: 76,
    rootMidi: 62, // D4 — Qinqiang Zhi/Ku-yin inflection
    droneMidi: 50, // D3
    droneFifthMidi: 57, // A3
    scaleIntervals: [0, 2, 5, 7, 9, 10],
    melodyPattern: [0, 3, 2, -1, 4, 5, 4, 3, 2, 0, 1, -1, 3, 2, 0, -1],
    counterPattern: [0, -1, -1, 2, -1, -1, 3, -1, 0, -1, -1, -1, 2, -1, -1, -1],
    percussionPattern: ['H', '', 'L', '', 'L', '', 'H', '', '', 'L', '', '', 'H', '', 'L', ''],
    leadInstrument: 'banhu',
    percussion: 'frame_drum',
    droneBrightnessHz: 780,
    overtoneGain: 0.14,
    reverbMix: 0.34,
  },
  inner_south: {
    id: 'inner_south',
    nameEn: 'Inner South — Qingqiu & Jiangnan',
    nameZh: '江南丝竹',
    styleLabel: 'Jiangnan Dizi Bamboo & Silk',
    bpm: 84,
    rootMidi: 67, // G4 — flowing southern pentatonic with subtle leading grace
    droneMidi: 43, // G2
    droneFifthMidi: 50, // D3
    scaleIntervals: [0, 2, 4, 7, 9, 11],
    melodyPattern: [0, 1, 2, 4, 3, 2, 1, -1, 2, 3, 4, 5, 4, 3, 2, -1],
    counterPattern: [0, -1, 2, -1, 0, -1, 3, -1, 2, -1, 4, -1, 0, -1, 2, -1],
    percussionPattern: ['H', '', '', 'L', 'L', '', '', 'L', 'H', '', '', 'L', 'L', '', 'L', ''],
    leadInstrument: 'dizi',
    percussion: 'woodblock',
    droneBrightnessHz: 680,
    overtoneGain: 0.1,
    reverbMix: 0.4,
  },
  inner_east: {
    id: 'inner_east',
    nameEn: 'Inner East — Bohai Coast',
    nameZh: '齐鲁渔歌',
    styleLabel: 'Coastal Guzheng & Xiao',
    bpm: 80,
    rootMidi: 64, // E4 — bright maritime pentatonic
    droneMidi: 52, // E3
    droneFifthMidi: 59, // B3
    scaleIntervals: [0, 2, 4, 7, 9],
    melodyPattern: [0, 2, 4, -1, 3, 4, 2, 0, 1, 2, 3, -1, 4, 2, 1, 0],
    counterPattern: [0, -1, -1, 2, -1, 3, -1, -1, 0, -1, -1, 2, -1, -1, 1, -1],
    percussionPattern: ['H', '', '', '', 'L', '', 'L', '', 'H', '', '', '', 'L', '', '', 'L'],
    leadInstrument: 'guzheng',
    percussion: 'woodblock',
    droneBrightnessHz: 740,
    overtoneGain: 0.11,
    reverbMix: 0.38,
  },
  inner_north: {
    id: 'inner_north',
    nameEn: 'Inner North — Mount Zhong',
    nameZh: '塞北幽弦',
    styleLabel: 'Northern Frontier Matouqin',
    bpm: 72,
    rootMidi: 57, // A3 — Minor Yu pentatonic
    droneMidi: 45, // A2
    droneFifthMidi: 52, // E3
    scaleIntervals: [0, 3, 5, 7, 10],
    melodyPattern: [0, -1, 2, 3, 4, -1, 3, 2, 0, -1, 1, 2, 3, 1, 0, -1],
    counterPattern: [0, -1, -1, -1, 3, -1, -1, -1, 0, -1, -1, -1, 2, -1, -1, -1],
    percussionPattern: ['H', '', 'L', 'L', '', '', 'H', '', '', 'L', 'L', '', 'H', '', '', ''],
    leadInstrument: 'matouqin',
    percussion: 'frame_drum',
    droneBrightnessHz: 620,
    overtoneGain: 0.16,
    reverbMix: 0.44,
  },
  outer_west: {
    id: 'outer_west',
    nameEn: 'Beyond Western Sea — Tarim & Buzhou',
    nameZh: '西海胡乐',
    styleLabel: 'Exotic Maqam Oud & Daf',
    bpm: 88,
    rootMidi: 62, // D4 — Double Harmonic / Hijaz Kar
    droneMidi: 50, // D3
    droneFifthMidi: 57, // A3
    scaleIntervals: [0, 1, 4, 5, 7, 8, 11],
    melodyPattern: [0, 1, 2, 3, 4, 5, 4, 2, 1, 2, 4, 6, 5, 4, 2, 1],
    counterPattern: [0, -1, -1, 2, -1, 4, -1, -1, 0, -1, 3, -1, 4, -1, 1, -1],
    percussionPattern: ['H', '', 'L', 'H', '', 'L', 'H', 'L', 'H', '', 'L', 'H', '', 'L', 'L', ''],
    leadInstrument: 'oud',
    percussion: 'daf',
    droneBrightnessHz: 940,
    overtoneGain: 0.22,
    reverbMix: 0.42,
  },
  outer_south: {
    id: 'outer_south',
    nameEn: 'Beyond Southern Sea — Tropical Isles',
    nameZh: '南溟灵锣',
    styleLabel: 'Exotic Archipelago Gamelan & Gong',
    bpm: 86,
    rootMidi: 64, // E4 — Pelog Selisir pentatonic
    droneMidi: 40, // E2
    droneFifthMidi: 52, // E3
    scaleIntervals: [0, 1, 3, 7, 8],
    melodyPattern: [0, 1, 2, -1, 3, 4, 3, 2, 1, 2, 3, 4, 2, 1, 0, -1],
    counterPattern: [0, -1, 3, -1, 1, -1, 4, -1, 0, -1, 2, -1, 3, -1, 1, -1],
    percussionPattern: ['H', '', '', 'L', '', '', 'H', '', 'L', '', '', 'L', 'H', '', 'L', ''],
    leadInstrument: 'gamelan',
    percussion: 'gong',
    droneBrightnessHz: 820,
    overtoneGain: 0.24,
    reverbMix: 0.5,
  },
  outer_east: {
    id: 'outer_east',
    nameEn: 'Beyond Eastern Sea — Penglai & Fusang',
    nameZh: '扶桑仙籁',
    styleLabel: 'Exotic Pelagic Koto & Solar Chimes',
    bpm: 80,
    rootMidi: 65, // F4 — Ryukyuan island pentatonic
    droneMidi: 41, // F2
    droneFifthMidi: 53, // F3
    scaleIntervals: [0, 4, 5, 7, 11],
    melodyPattern: [0, 1, 2, 4, 3, 2, 1, -1, 2, 3, 4, 2, 1, 2, 0, -1],
    counterPattern: [0, -1, -1, 2, -1, -1, 4, -1, 1, -1, -1, 3, -1, -1, 0, -1],
    percussionPattern: ['H', '', '', '', '', 'L', '', '', 'H', '', '', '', 'L', '', 'L', ''],
    leadInstrument: 'koto',
    percussion: 'bianzhong',
    droneBrightnessHz: 860,
    overtoneGain: 0.2,
    reverbMix: 0.52,
  },
  outer_north: {
    id: 'outer_north',
    nameEn: 'Beyond Northern Sea — Youdu & Zhulong',
    nameZh: '幽都寒磬',
    styleLabel: 'Exotic Arctic Overtone & Shaman Drum',
    bpm: 66,
    rootMidi: 61, // C#4 — Dark In-sen / Hirajoshi
    droneMidi: 37, // C#2
    droneFifthMidi: 44, // G#2
    scaleIntervals: [0, 1, 5, 7, 8],
    melodyPattern: [0, -1, 1, -1, 2, 3, 4, -1, 3, -1, 2, 1, 0, -1, 4, -1],
    counterPattern: [0, -1, -1, -1, -1, 2, -1, -1, 3, -1, -1, -1, 1, -1, -1, -1],
    percussionPattern: ['H', '', '', '', 'L', '', '', '', 'H', '', 'L', '', 'L', '', '', ''],
    leadInstrument: 'overtone',
    percussion: 'shaman_drum',
    droneBrightnessHz: 490,
    overtoneGain: 0.28,
    reverbMix: 0.56,
  },
};

export function getBgmThemeSpec(regionId: BgmRegionId): BgmThemeSpec {
  return BGM_THEMES[regionId];
}

export function getAllBgmThemes(): readonly BgmThemeSpec[] {
  return Object.values(BGM_THEMES);
}

/**
 * Evaluates world coordinates (x, z) into smooth regional musical blend weights
 * and a canonical primary region:
 * - Central Highlands (r <= ~18): ancient Chinese court music
 * - Inner Continent Cardinal Realms (~18 < r <= ~50): regional Chinese folk idioms
 * - Across & Beyond the Four Seas (r > ~50..75): progressively more exotic outer-world idioms
 */
export function evaluateBgmZone(x: number, z: number): BgmZoneEvaluation {
  const safeX = Number.isFinite(x) ? x : 0;
  const safeZ = Number.isFinite(z) ? z : 0;
  const radius = Math.hypot(safeX, safeZ);

  const centralMix = 1 - smoothstep(12, 24, radius);
  const exoticness = smoothstep(46, 86, radius);

  let directionWeights: Record<BgmCardinalDirection, number>;
  if (radius < 1e-4) {
    directionWeights = { west: 0.25, south: 0.25, east: 0.25, north: 0.25 };
  } else {
    const ux = safeX / radius;
    const uz = safeZ / radius;
    // Terrain coordinate convention: -X = West, +X = East, +Z = South, -Z = North
    const wSq = Math.pow(Math.max(0, -ux), 2);
    const eSq = Math.pow(Math.max(0, ux), 2);
    const sSq = Math.pow(Math.max(0, uz), 2);
    const nSq = Math.pow(Math.max(0, -uz), 2);
    const sum = wSq + eSq + sSq + nSq || 1;
    directionWeights = {
      west: wSq / sum,
      south: sSq / sum,
      east: eSq / sum,
      north: nSq / sum,
    };
  }

  let primaryDirection: BgmCardinalDirection = 'south';
  let maxWeight = -1;
  const dirs: BgmCardinalDirection[] = ['west', 'south', 'east', 'north'];
  for (const dir of dirs) {
    if (directionWeights[dir] > maxWeight) {
      maxWeight = directionWeights[dir];
      primaryDirection = dir;
    }
  }

  let primaryRegion: BgmRegionId;
  if (centralMix >= 0.5) {
    primaryRegion = 'central';
  } else if (exoticness >= 0.5) {
    primaryRegion = `outer_${primaryDirection}`;
  } else {
    primaryRegion = `inner_${primaryDirection}`;
  }

  return {
    radius,
    centralMix,
    exoticness,
    directionWeights,
    primaryDirection,
    primaryRegion,
    theme: BGM_THEMES[primaryRegion],
  };
}

export function normalizeBgmPreferences(
  input: Partial<BgmPreferences> | null | undefined,
): BgmPreferences {
  const enabled =
    typeof input?.enabled === 'boolean' ? input.enabled : DEFAULT_BGM_PREFERENCES.enabled;
  const rawVolume = input?.volume;
  const volume =
    typeof rawVolume === 'number' && Number.isFinite(rawVolume)
      ? clamp01(rawVolume)
      : DEFAULT_BGM_PREFERENCES.volume;
  return {
    enabled,
    volume: Number(volume.toFixed(2)),
  };
}

export function loadBgmPreferences(): BgmPreferences {
  if (typeof window === 'undefined' || !window.localStorage) {
    return DEFAULT_BGM_PREFERENCES;
  }
  try {
    const raw = window.localStorage.getItem(BGM_STORAGE_KEY);
    if (!raw) return DEFAULT_BGM_PREFERENCES;
    const parsed = JSON.parse(raw) as Partial<BgmPreferences>;
    return normalizeBgmPreferences(parsed);
  } catch {
    return DEFAULT_BGM_PREFERENCES;
  }
}

export function saveBgmPreferences(prefs: BgmPreferences): void {
  if (typeof window === 'undefined' || !window.localStorage) return;
  try {
    window.localStorage.setItem(
      BGM_STORAGE_KEY,
      JSON.stringify(normalizeBgmPreferences(prefs)),
    );
  } catch {
    // Ignore storage quota or private browsing errors
  }
}
