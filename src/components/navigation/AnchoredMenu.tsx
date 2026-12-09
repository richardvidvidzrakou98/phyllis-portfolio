import { motion } from 'motion/react';
import { useEffect, useRef } from 'react';
import { menuContainer, menuItem } from '../../config/motion';
import { useReducedMotion } from '../../hooks';

export interface MenuDestination {
  readonly id: string;
  readonly label: string;
}

const MENU_DESTINATIONS: readonly MenuDestination[] = [
  { id: 'introduction', label: 'Home' },
  { id: 'projects', label: 'Projects' },
  { id: 'technologies', label: 'Toolkit' },
  { id: 'contact', label: 'Contact' },
];

export interface AnchoredMenuProps {
  readonly isActive: boolean;
  readonly onSelectSection: (sectionId: string) => void;
}

export function AnchoredMenu({
  isActive,
  onSelectSection,
}: AnchoredMenuProps) {
  const navRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!isActive || !navRef.current) {
      return;
    }
    const firstButton = navRef.current.querySelector<HTMLButtonElement>('button');
    firstButton?.focus({ preventScroll: true });
  }, [isActive]);

  return (
    <motion.nav
      ref={navRef}
      id="spatial-menu"
      aria-label="Primary sections"
      aria-hidden={!isActive}
      inert={!isActive}
      variants={reducedMotion ? undefined : menuContainer}
      initial={reducedMotion ? { opacity: 1 } : 'hidden'}
      animate={reducedMotion ? { opacity: 1 } : 'visible'}
      exit={reducedMotion ? { opacity: 0 } : 'exit'}
      className="navigation-panel flex flex-col gap-0.5"
    >
      {MENU_DESTINATIONS.map((item) => (
        <motion.div
          key={item.id}
          variants={reducedMotion ? undefined : menuItem}
        >
          <button
            type="button"
            tabIndex={isActive ? undefined : -1}
            onClick={() => onSelectSection(item.id)}
            className="navigation-item text-ink hover:bg-surface hover:text-accent transition-micro"
          >
            {item.label}
          </button>
        </motion.div>
      ))}
    </motion.nav>
  );
}
