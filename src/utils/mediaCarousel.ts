import type { ShanHaiEntity } from '../types/atlas';

export type MediaSlideKind = 'model' | 'illustration';

export interface MediaSlide {
  kind: MediaSlideKind;
  label: string;
  caption: string;
}

export interface ModelFraming {
  targetY: number;
  defaultDistance: number;
  minDistance: number;
  maxDistance: number;
  cameraOffset: readonly [number, number, number];
}

/**
 * Returns the ordered slides for an entity's detail card media frame.
 * Every entity leads with its interactive 3D model; entities with an existing
 * silk illustration add a second swipeable/slideable illustration plate.
 */
export function getMediaSlides(entity: ShanHaiEntity, imgFailed = false): MediaSlide[] {
  const slides: MediaSlide[] = [
    {
      kind: 'model',
      label: '3D Model',
      caption: 'Drag to rotate · Scroll or +/- to zoom',
    },
  ];

  if (entity.illustrationPath && !imgFailed) {
    slides.push({
      kind: 'illustration',
      label: 'Illustration',
      caption: entity.illustrationCaption ?? `${entity.nameEn} (${entity.nameZh}) classical scroll painting`,
    });
  }

  return slides;
}

/**
 * Steps the active slide index cleanly within [0, total - 1] (wrapping when requested).
 */
export function stepSlideIndex(current: number, delta: number, total: number, wrap = true): number {
  if (total <= 1) return 0;
  if (wrap) {
    return ((current + delta) % total + total) % total;
  }
  return Math.max(0, Math.min(total - 1, current + delta));
}

/**
 * Resolves a horizontal pointer/touch drag gesture into a slide direction.
 * Returns +1 (next slide / swiped left), -1 (prev slide / swiped right), or 0 (not a swipe).
 */
export function resolveSwipeDelta(dx: number, dy: number, threshold = 38): -1 | 0 | 1 {
  if (Math.abs(dx) < threshold) return 0;
  if (Math.abs(dx) < Math.abs(dy) * 1.2) return 0;
  return dx < 0 ? 1 : -1;
}

/**
 * Computes balanced studio turntable framing from an object's bounding box dimensions
 * so tall pagodas/trees and wide beasts/dragons both fill ~68% of the card viewport.
 */
export function computeModelFraming(
  size: { x: number; y: number; z: number },
  centerY: number,
  fovDeg = 38,
): ModelFraming {
  const radius = Math.max(0.85, Math.hypot(size.x, size.y, size.z) * 0.5);
  const halfFovRad = ((fovDeg * Math.PI) / 180) * 0.5;
  const fitDist = (radius / Math.sin(halfFovRad)) * 0.76;
  const defaultDistance = Math.max(2.6, Math.min(6.2, fitDist));
  const minDistance = Math.max(1.35, defaultDistance * 0.42);
  const maxDistance = Math.max(defaultDistance * 2.2, minDistance + 3.0);

  // Heroic 3/4 studio turntable elevation (~22° above target)
  const elevAngle = 0.36;
  const azimAngle = 0.52;
  const horiz = defaultDistance * Math.cos(elevAngle);
  const camY = centerY + defaultDistance * Math.sin(elevAngle);
  const camX = Math.sin(azimAngle) * horiz;
  const camZ = Math.cos(azimAngle) * horiz;

  return {
    targetY: centerY,
    defaultDistance,
    minDistance,
    maxDistance,
    cameraOffset: [camX, camY, camZ],
  };
}

/**
 * Computes the next clamped orbit camera distance for zoom-in / zoom-out button clicks.
 */
export function computeZoomStep(
  currentDistance: number,
  factor: number,
  minDistance: number,
  maxDistance: number,
): number {
  const next = currentDistance * factor;
  return Math.max(minDistance, Math.min(maxDistance, next));
}
