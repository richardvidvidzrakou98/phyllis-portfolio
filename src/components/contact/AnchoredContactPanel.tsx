import { motion } from 'motion/react';
import { useEffect, useRef } from 'react';
import { ease, spring } from '../../config/motion';
import { useReducedMotion } from '../../hooks';
import { ContactWaveRows } from './ContactWaveRows';

export interface AnchoredContactPanelProps {
  readonly isActive: boolean;
}

const panelVariants = {
  hidden: {
    opacity: 0,
    scale: 0.95,
    y: -8,
  },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      ...spring.spatial,
      opacity: { duration: 0.09, ease: ease.standard },
    },
  },
  exit: {
    opacity: 0,
    scale: 0.96,
    y: -6,
    transition: {
      duration: 0.15,
      ease: ease.exit,
      when: 'afterChildren' as const,
    },
  },
};

export function AnchoredContactPanel({ isActive }: AnchoredContactPanelProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!isActive || !panelRef.current) {
      return;
    }
    const firstLink = panelRef.current.querySelector<HTMLElement>('a[href]');
    firstLink?.focus({ preventScroll: true });
  }, [isActive]);

  return (
    <motion.section
      ref={panelRef}
      id="header-contact-panel"
      aria-label="Contact information"
      aria-hidden={!isActive}
      inert={!isActive}
      variants={reducedMotion ? undefined : panelVariants}
      initial={reducedMotion ? { opacity: 1 } : 'hidden'}
      animate={reducedMotion ? { opacity: 1 } : 'visible'}
      exit={reducedMotion ? { opacity: 0 } : 'exit'}
      className="contact-panel"
    >
      <ContactWaveRows isInteractive={isActive} />
    </motion.section>
  );
}
