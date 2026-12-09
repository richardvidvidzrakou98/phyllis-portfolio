import type { Transition, Variants } from 'motion/react';

export const ease = {
  reveal: [0.22, 1, 0.36, 1],
  standard: [0.25, 0.8, 0.25, 1],
  exit: [0.4, 0, 1, 1],
} as const;

export const spring = {
  spatial: {
    type: 'spring',
    stiffness: 180,
    damping: 26,
    mass: 0.85,
  },
  responsive: {
    type: 'spring',
    stiffness: 300,
    damping: 30,
    mass: 0.7,
  },
} satisfies Record<string, Transition>;

export const reveal: Variants = {
  initial: {
    opacity: 0,
    y: 14,
  },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: ease.reveal,
    },
  },
};

export const menuContainer: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.94,
    y: -8,
  },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      type: 'spring',
      stiffness: 280,
      damping: 28,
      opacity: { duration: 0.1, ease: ease.standard },
      staggerChildren: 0.065,
    },
  },
  exit: {
    opacity: 0,
    scale: 0.96,
    y: -6,
    transition: {
      duration: 0.14,
      staggerChildren: 0.025,
      staggerDirection: -1,
      when: 'afterChildren',
    },
  },
};

export const menuItem: Variants = {
  hidden: {
    opacity: 0,
    x: 12,
    y: -6,
  },
  visible: {
    opacity: 1,
    x: 0,
    y: 0,
    transition: {
      type: 'spring',
      stiffness: 260,
      damping: 26,
    },
  },
  exit: {
    opacity: 0,
    x: 8,
    y: -4,
    transition: {
      duration: 0.12,
      ease: ease.exit,
    },
  },
};

export const contactGroup: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.075,
      delayChildren: 0.04,
    },
  },
  exit: {
    transition: {
      staggerChildren: 0.045,
      staggerDirection: -1,
    },
  },
};

export const contactItem: Variants = {
  hidden: {
    opacity: 0,
    x: 18,
    y: -8,
    scale: 0.97,
  },
  visible: {
    opacity: 1,
    x: 0,
    y: 0,
    scale: 1,
    transition: {
      type: 'spring',
      stiffness: 220,
      damping: 25,
      mass: 0.8,
    },
  },
  exit: {
    opacity: 0,
    x: 12,
    y: -6,
    scale: 0.98,
    transition: {
      duration: 0.18,
      ease: ease.exit,
    },
  },
};

export const wave: Variants = {
  initial: {},
  animate: contactGroup.visible,
  exit: contactGroup.exit,
};

export const waveItem: Variants = {
  initial: contactItem.hidden,
  animate: contactItem.visible,
  exit: contactItem.exit,
};

export const spatial = {
  perspective: 1400,
  maxRotateX: 3,
  maxRotateY: 5,
  inactiveScale: 0.92,
  inactiveOpacity: 0.7,
} as const;

export interface SpatialTilt {
  readonly rotateX: number;
  readonly rotateY: number;
}

/**
 * Computes bounded 3D tilt angles from normalized pointer offsets in [-1, 1].
 * Returns zeroed tilt when reduced motion is preferred.
 */
export function computeSpatialTilt(
  normalizedX: number,
  normalizedY: number,
  reducedMotion: boolean
): SpatialTilt {
  if (reducedMotion) {
    return { rotateX: 0, rotateY: 0 };
  }

  const clampedX = Math.max(-1, Math.min(1, normalizedX));
  const clampedY = Math.max(-1, Math.min(1, normalizedY));

  return {
    rotateX: Number((-clampedY * spatial.maxRotateX).toFixed(3)),
    rotateY: Number((clampedX * spatial.maxRotateY).toFixed(3)),
  };
}

export function getAccessibleTransition(
  baseTransition: Transition,
  reducedMotion: boolean
): Transition {
  if (reducedMotion) {
    return { duration: 0 };
  }
  return baseTransition;
}
