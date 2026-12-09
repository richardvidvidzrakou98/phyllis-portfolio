import { spatial } from '../../config/motion';

export interface SlideSpatialTransform {
  readonly signedDistance: number;
  readonly scale: number;
  readonly opacity: number;
  readonly rotateY: number;
}

/**
 * Computes the shortest signed circular distance in slide units ([-N/2, N/2])
 * between a slide's snap position and the normalized carousel scroll progress.
 */
export function computeCircularSlideDistance(
  slideSnap: number,
  rawScrollProgress: number,
  totalSlides: number
): number {
  if (totalSlides <= 1) {
    return 0;
  }

  const normalizedProgress = ((rawScrollProgress % 1) + 1) % 1;
  let diff = slideSnap - normalizedProgress;

  if (diff > 0.5) {
    diff -= 1;
  } else if (diff < -0.5) {
    diff += 1;
  }

  return diff * totalSlides;
}

/**
 * Maps signed circular slide distance into restrained scale, opacity, and Y-axis rotation.
 */
export function computeSlideSpatialTransform(
  signedDistance: number,
  isMobile: boolean,
  reducedMotion: boolean
): SlideSpatialTransform {
  const absDistance = Math.min(Math.abs(signedDistance), 2);
  const clampedDistance = Math.max(-2, Math.min(2, signedDistance));

  if (reducedMotion) {
    const scale = 1 - Math.min(absDistance, 1) * 0.04;
    const opacity = 1 - Math.min(absDistance, 1) * (1 - spatial.inactiveOpacity);
    return {
      signedDistance,
      scale: Number(scale.toFixed(4)),
      opacity: Number(opacity.toFixed(4)),
      rotateY: 0,
    };
  }

  const primaryDelta = Math.min(absDistance, 1);
  const secondaryDelta = Math.max(0, absDistance - 1);

  const scale =
    1 -
    primaryDelta * (1 - spatial.inactiveScale) -
    secondaryDelta * (spatial.inactiveScale - 0.86);

  const opacity =
    1 -
    primaryDelta * (1 - spatial.inactiveOpacity) -
    secondaryDelta * (spatial.inactiveOpacity - 0.48);

  const maxRotateY = isMobile ? 3 : 6.5;
  const rotateY = -clampedDistance * maxRotateY;

  return {
    signedDistance,
    scale: Number(scale.toFixed(4)),
    opacity: Number(opacity.toFixed(4)),
    rotateY: Number(rotateY.toFixed(3)),
  };
}
