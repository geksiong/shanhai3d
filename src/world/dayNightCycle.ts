/**
 * Pure 24-hour day/night cycle engine for Shan Hai Jing Explorer Mode.
 * Full day/night cycle completes in exactly 1 real-world hour (3600 seconds),
 * aligned to the minutes of the hour:
 *   :00 -> 0.00 = 00:00 Midnight
 *   :15 -> 0.25 = 06:00 Dawn / Sunrise
 *   :30 -> 0.50 = 12:00 High Noon
 *   :45 -> 0.75 = 18:00 Dusk / Sunset
 */

export const DAY_NIGHT_CYCLE_SECONDS = 3600; // 1 hour per full day/night cycle
export const DEFAULT_DAY_START_PHASE = 0.38; // ~09:07 crisp classical morning light (used for static Atlas view)

export type DayPeriod = 'night' | 'dawn' | 'day' | 'dusk';

export interface RgbTuple {
  r: number;
  g: number;
  b: number;
}

export interface DayNightAtmosphere {
  phase: number;
  period: DayPeriod;
  clockLabel: string;
  dayFactor: number; // 0 = deep night, 1 = full daylight
  nightFactor: number; // 1 - dayFactor
  twilightFactor: number; // peaks at dawn & dusk
  sunElevation: number; // -1 (nadir) to +1 (zenith)
  sunDir: [number, number, number];
  moonDir: [number, number, number];
  skyZenith: RgbTuple;
  skyHorizon: RgbTuple;
  fogColor: RgbTuple;
  keyLightColor: RgbTuple;
  keyLightIntensity: number;
  hemiSkyColor: RgbTuple;
  hemiGroundColor: RgbTuple;
  hemiIntensity: number;
  rimLightColor: RgbTuple;
  rimLightIntensity: number;
  envIntensity: number;
  cloudTint: RgbTuple;
  cloudOpacity: number;
  starOpacity: number;
  lanternIntensity: number;
}

function hexToRgb(hex: number): RgbTuple {
  return {
    r: ((hex >> 16) & 255) / 255,
    g: ((hex >> 8) & 255) / 255,
    b: (hex & 255) / 255,
  };
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function lerpRgb(a: RgbTuple, b: RgbTuple, t: number): RgbTuple {
  const c = Math.max(0, Math.min(1, t));
  return {
    r: a.r + (b.r - a.r) * c,
    g: a.g + (b.g - a.g) * c,
    b: a.b + (b.b - a.b) * c,
  };
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

/**
 * Maps a wall-clock Date to normalized cycle phase [0, 1) aligned to the minutes of the hour.
 */
export function getPhaseFromWallClock(now: Date = new Date()): number {
  const secondsInHour =
    now.getMinutes() * 60 + now.getSeconds() + now.getMilliseconds() / 1000;
  const phase = (secondsInHour / DAY_NIGHT_CYCLE_SECONDS) % 1;
  return phase < 0 ? phase + 1 : phase;
}

/**
 * Advances normalized cycle phase [0, 1) by dtSec seconds at 1 hour per full cycle.
 */
export function advanceDayNightPhase(
  phase: number,
  dtSec: number,
  cycleSeconds = DAY_NIGHT_CYCLE_SECONDS,
): number {
  if (!Number.isFinite(dtSec) || cycleSeconds <= 0) return ((phase % 1) + 1) % 1;
  const next = (phase + dtSec / cycleSeconds) % 1;
  return next < 0 ? next + 1 : next;
}

/**
 * Formats cycle phase [0, 1) as a 24-hour archival clock string ("09:07", "22:30").
 */
export function formatCycleClock(phase: number): string {
  const p = ((phase % 1) + 1) % 1;
  const totalMinutes = Math.floor(p * 24 * 60) % (24 * 60);
  const hours = Math.floor(totalMinutes / 60);
  const mins = totalMinutes % 60;
  return `${String(hours).padStart(2, '0')}:${String(mins).padStart(2, '0')}`;
}

/**
 * Classifies cycle phase into classical period buckets.
 */
export function getDayPeriod(phase: number): DayPeriod {
  const p = ((phase % 1) + 1) % 1;
  if (p >= 0.2 && p < 0.31) return 'dawn';
  if (p >= 0.31 && p < 0.7) return 'day';
  if (p >= 0.7 && p < 0.81) return 'dusk';
  return 'night';
}

/**
 * Parses an optional URL query override (`?timePhase=0.05`, `?hour=22`, or `?minute=45`)
 * for deterministic previewing. Returns null when no override is present.
 */
export function parseDayNightPhaseOverride(search: string): number | null {
  try {
    const params = new URLSearchParams(search);
    const phaseParam = params.get('timePhase');
    if (phaseParam !== null) {
      const parsed = Number.parseFloat(phaseParam);
      if (Number.isFinite(parsed)) return ((parsed % 1) + 1) % 1;
    }
    const hourParam = params.get('hour');
    if (hourParam !== null) {
      const parsed = Number.parseFloat(hourParam);
      if (Number.isFinite(parsed)) return (((parsed / 24) % 1) + 1) % 1;
    }
    const minuteParam = params.get('minute') ?? params.get('min');
    if (minuteParam !== null) {
      const parsed = Number.parseFloat(minuteParam);
      if (Number.isFinite(parsed)) return (((parsed / 60) % 1) + 1) % 1;
    }
  } catch {
    // Ignore malformed query strings
  }
  return null;
}

/**
 * Resolves initial day/night phase from URL override if present, or aligned to wall-clock minutes.
 */
export function resolveInitialDayNightPhase(search: string, now: Date = new Date()): number {
  const override = parseDayNightPhaseOverride(search);
  return override !== null ? override : getPhaseFromWallClock(now);
}

/**
 * Keeps day/night phase aligned to real-world minutes of the hour when unpaused without an override,
 * or advances deterministically from an active URL override.
 */
export function syncOrAdvanceDayNightPhase(
  currentPhase: number,
  dtSec: number,
  hasOverride: boolean,
  paused: boolean,
  now: Date = new Date(),
): number {
  if (paused) return ((currentPhase % 1) + 1) % 1;
  if (hasOverride) return advanceDayNightPhase(currentPhase, dtSec);
  return getPhaseFromWallClock(now);
}

// Classical Qinglu Shanshui palettes across the 24-hour sky arc
const PALETTE = {
  nightZenith: hexToRgb(0x0c1729),
  dawnZenith: hexToRgb(0x527894),
  dayZenith: hexToRgb(0x5b95b8),
  duskZenith: hexToRgb(0x3a4d70),

  nightHorizon: hexToRgb(0x1b2c42),
  dawnHorizon: hexToRgb(0xe8bd92),
  dayHorizon: hexToRgb(0xdbe8e6),
  duskHorizon: hexToRgb(0xda8d63),

  daySunKey: hexToRgb(0xfffaf0),
  twilightSunKey: hexToRgb(0xffad70),
  moonKey: hexToRgb(0x9cbbe0),

  dayHemiSky: hexToRgb(0xd9ece9),
  dawnHemiSky: hexToRgb(0xf0ccb0),
  nightHemiSky: hexToRgb(0x3a5478),

  dayHemiGround: hexToRgb(0x5e7060),
  nightHemiGround: hexToRgb(0x1d2633),

  dayRim: hexToRgb(0x88b4bf),
  nightRim: hexToRgb(0x5b7da8),

  dayCloud: hexToRgb(0xfdfaf2),
  twilightCloud: hexToRgb(0xf7c59c),
  nightCloud: hexToRgb(0x5c7596),
};

/**
 * Evaluates full sky, fog, sun/moon orbital vectors, lighting rig, clouds, and stars
 * for any normalized phase in [0, 1).
 */
export function evaluateDayNightLighting(rawPhase: number): DayNightAtmosphere {
  const phase = ((rawPhase % 1) + 1) % 1;
  const period = getDayPeriod(phase);
  const clockLabel = formatCycleClock(phase);

  // Sun orbits East (+X at 0.25) -> Zenith (+Y at 0.50) -> West (-X at 0.75) -> Nadir (-Y at 0.00)
  const sunAngle = (phase - 0.25) * Math.PI * 2;
  const sunY = Math.sin(sunAngle);
  const sunX = Math.cos(sunAngle);
  const sunZ = 0.42; // Gentle southern inclination like northern-hemisphere classical sky
  const sunLen = Math.hypot(sunX, sunY, sunZ) || 1;
  const sunDir: [number, number, number] = [sunX / sunLen, sunY / sunLen, sunZ / sunLen];
  const moonDir: [number, number, number] = [-sunDir[0], -sunDir[1], -sunDir[2] * 0.6];

  const dayFactor = smoothstep(-0.14, 0.24, sunY);
  const nightFactor = 1 - dayFactor;
  // Bell curve peaking strictly around horizon crossings (dawn & dusk)
  const twilightFactor = Math.exp(-Math.pow((sunY - 0.02) / 0.16, 2));
  const isDawnSide = phase < 0.5;

  const baseZenith = lerpRgb(PALETTE.nightZenith, PALETTE.dayZenith, dayFactor);
  const twiZenith = isDawnSide ? PALETTE.dawnZenith : PALETTE.duskZenith;
  const skyZenith = lerpRgb(baseZenith, twiZenith, twilightFactor * 0.62);

  const baseHorizon = lerpRgb(PALETTE.nightHorizon, PALETTE.dayHorizon, dayFactor);
  const twiHorizon = isDawnSide ? PALETTE.dawnHorizon : PALETTE.duskHorizon;
  const skyHorizon = lerpRgb(baseHorizon, twiHorizon, twilightFactor * 0.76);

  // Key light switches smoothly from sun to silver moonlight when sun dips below horizon
  const sunColor = lerpRgb(PALETTE.twilightSunKey, PALETTE.daySunKey, smoothstep(0.0, 0.35, sunY));
  const keyLightColor = lerpRgb(PALETTE.moonKey, sunColor, dayFactor);
  const keyLightIntensity = lerp(0.56, 1.55, dayFactor) + twilightFactor * 0.14;

  const baseHemiSky = lerpRgb(PALETTE.nightHemiSky, PALETTE.dayHemiSky, dayFactor);
  const hemiSkyColor = lerpRgb(baseHemiSky, PALETTE.dawnHemiSky, twilightFactor * 0.45);
  const hemiGroundColor = lerpRgb(PALETTE.nightHemiGround, PALETTE.dayHemiGround, dayFactor);
  const hemiIntensity = lerp(0.38, 0.72, dayFactor);

  const rimLightColor = lerpRgb(PALETTE.nightRim, PALETTE.dayRim, dayFactor);
  const rimLightIntensity = lerp(0.36, 0.52, dayFactor);
  const envIntensity = lerp(0.2, 0.45, dayFactor);

  const baseCloud = lerpRgb(PALETTE.nightCloud, PALETTE.dayCloud, dayFactor);
  const cloudTint = lerpRgb(baseCloud, PALETTE.twilightCloud, twilightFactor * 0.68);
  const cloudOpacity = lerp(0.56, 0.86, dayFactor);

  const starOpacity = smoothstep(0.35, 0.92, nightFactor) * 0.92;
  const lanternIntensity = smoothstep(0.25, 0.85, nightFactor) * 2.4;

  return {
    phase,
    period,
    clockLabel,
    dayFactor,
    nightFactor,
    twilightFactor,
    sunElevation: sunY,
    sunDir,
    moonDir,
    skyZenith,
    skyHorizon,
    fogColor: skyHorizon,
    keyLightColor,
    keyLightIntensity,
    hemiSkyColor,
    hemiGroundColor,
    hemiIntensity,
    rimLightColor,
    rimLightIntensity,
    envIntensity,
    cloudTint,
    cloudOpacity,
    starOpacity,
    lanternIntensity,
  };
}
