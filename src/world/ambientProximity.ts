import { getRiverCarveAndBank } from './hydrology';
import { getTerrainHeight } from './terrainMath';
import type { TravelerVehicle } from '../types/atlas';

/** Vertical camera pitch limits in Explorer Mode (radians) */
export const MIN_EXPLORER_PITCH = -0.74; // Looking high into the night sky & celestial zenith
export const MAX_EXPLORER_PITCH = 0.88; // Looking down at footprints & mountain ridges
export const DEFAULT_EXPLORER_PITCH = 0.22; // Balanced scenic horizon view
export const PITCH_KEY_SPEED = 1.25; // rad/s when holding R / F or PageUp / PageDown

export interface WaterAudioLevels {
  /** Normalized [0..1] loudness of ocean/sea waves based on coastal or sailing proximity */
  seaGain: number;
  /** Normalized [0..1] loudness of flowing rivers based on distance to Yellow/Red/Black/Weak rivers */
  riverGain: number;
  /** Approximate distance (world units) to nearest river centerline */
  riverDistance: number;
  /** Approximate distance (world units) to nearest open sea / inland sea water */
  seaDistance: number;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

/**
 * Advances Explorer camera vertical pitch via keyboard look-up (+1) / look-down (-1) input.
 * Negative pitch tilts the gaze UP into the sky; positive pitch tilts the gaze DOWN toward the ground.
 */
export function stepExplorerPitch(
  currentPitch: number,
  lookUpInput: number, // +1 look up (R / PageUp), -1 look down (F / PageDown)
  dtSec: number,
): number {
  const dt = Math.min(0.08, Math.max(0, dtSec));
  const next = currentPitch - lookUpInput * PITCH_KEY_SPEED * dt;
  return Math.max(MIN_EXPLORER_PITCH, Math.min(MAX_EXPLORER_PITCH, next));
}

const SAMPLE_ANGLES = [0, 0.7854, 1.5708, 2.3562, 3.1416, 3.927, 4.7124, 5.4978];
const SAMPLE_RADII = [3.5, 8.0, 14.0, 21.0, 28.0];

/**
 * Computes deterministic distance-attenuated audio gain [0..1] for nearby seas and rivers.
 * - Rivers: uses exact Catmull-Rom segment distance across all 4 Shan Hai Jing rivers.
 * - Seas: probes nearby terrain elevation rings to detect coastlines, Four Seas, and Inland Seas.
 */
export function computeWaterAudioLevels(
  x: number,
  z: number,
  vehicle: TravelerVehicle,
): WaterAudioLevels {
  // 1. River proximity (audible within ~19 units, full richness right beside the banks)
  const riverSample = getRiverCarveAndBank(x, z);
  const riverDistance = riverSample.minDist;
  const riverGain = 1 - smoothstep(2.0, 19.0, riverDistance);

  // 2. Sea / ocean shoreline proximity (full waves on boat, audible surf up to ~28 units inland)
  let seaDistance = 32;
  const hHere = getTerrainHeight(x, z);
  if (vehicle === 'boat' || hHere < 0.08) {
    seaDistance = 0;
  } else {
    outer: for (let rIdx = 0; rIdx < SAMPLE_RADII.length; rIdx++) {
      const r = SAMPLE_RADII[rIdx];
      for (let aIdx = 0; aIdx < SAMPLE_ANGLES.length; aIdx++) {
        const ang = SAMPLE_ANGLES[aIdx];
        const sx = x + Math.cos(ang) * r;
        const sz = z + Math.sin(ang) * r;
        if (getTerrainHeight(sx, sz) < 0.05) {
          seaDistance = r;
          break outer;
        }
      }
    }
  }

  const rawSeaGain = vehicle === 'boat' ? 1.0 : 1 - smoothstep(1.5, 28.0, seaDistance);
  const seaGain = Math.max(0, Math.min(1, rawSeaGain));

  return {
    seaGain,
    riverGain: Math.max(0, Math.min(1, riverGain)),
    riverDistance,
    seaDistance,
  };
}
