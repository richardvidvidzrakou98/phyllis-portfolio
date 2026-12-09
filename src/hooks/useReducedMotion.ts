import { useReducedMotion as useMotionReducedMotion } from 'motion/react';

/**
 * Reports whether the user prefers reduced motion.
 * Wraps motion/react's hook so components share a single accessible abstraction.
 */
export function useReducedMotion(): boolean {
  return Boolean(useMotionReducedMotion());
}
