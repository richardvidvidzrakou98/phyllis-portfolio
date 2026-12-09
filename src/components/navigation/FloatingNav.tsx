import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useRef, useState, type RefObject } from 'react';
import { ease, spring } from '../../config/motion';
import { profile } from '../../content';
import { useEscapeKey, useReducedMotion } from '../../hooks';
import { AnchoredContactPanel } from '../contact/AnchoredContactPanel';
import { ThemeToggle } from '../primitives/ThemeToggle';
import { AnchoredMenu } from './AnchoredMenu';
import type { ActivePanel } from './panelState';

export interface FloatingNavProps {
  readonly activePanel: ActivePanel;
  readonly menuTriggerRef: RefObject<HTMLButtonElement | null>;
  readonly contactTriggerRef: RefObject<HTMLButtonElement | null>;
  readonly onReturnHome: () => void;
  readonly onToggleMenu: () => void;
  readonly onToggleContact: () => void;
  readonly onSelectMenuSection: (sectionId: string) => void;
  readonly onDismissPanel: (restoreFocus?: boolean) => void;
}

export function FloatingNav({
  activePanel,
  menuTriggerRef,
  contactTriggerRef,
  onReturnHome,
  onToggleMenu,
  onToggleContact,
  onSelectMenuSection,
  onDismissPanel,
}: FloatingNavProps) {
  const reducedMotion = useReducedMotion();
  const [isScrolled, setIsScrolled] = useState(false);
  const anchorRef = useRef<HTMLDivElement>(null);

  const isMenuOpen = activePanel === 'menu';
  const isContactOpen = activePanel === 'contact';

  useEscapeKey(activePanel !== null, () => onDismissPanel(true));

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (activePanel === null) {
      return;
    }

    const handlePointerDown = (event: MouseEvent | TouchEvent) => {
      const target = event.target as Node | null;
      if (!target) {
        return;
      }
      if (anchorRef.current?.contains(target)) {
        return;
      }
      onDismissPanel(false);
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('touchstart', handlePointerDown);

    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('touchstart', handlePointerDown);
    };
  }, [activePanel, onDismissPanel]);

  const iconTransition = reducedMotion ? { duration: 0 } : spring.responsive;

  return (
    <motion.header
      initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: reducedMotion ? 0 : 0.4, ease: ease.reveal }}
      className={`fixed inset-x-0 top-0 z-40 safe-area-inset transition-surface ${
        isScrolled
          ? 'bg-canvas/85 backdrop-blur-md border-b border-line-subtle'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="page-container flex items-center justify-between gap-2 py-3 sm:py-4">
        <a
          href="#introduction"
          onClick={(event) => {
            event.preventDefault();
            onReturnHome();
          }}
          aria-label="Phyllis Ofosu Danso — Return to home"
          className="touch-target inline-flex items-center gap-2.5 text-ink hover:text-accent transition-micro whitespace-nowrap shrink-0"
        >
          <span className="font-display text-lg sm:text-xl font-semibold tracking-[-0.04em]">
            {profile.monogram}
          </span>
          <span className="hidden md:inline text-sm font-medium text-secondary">
            {profile.name}
          </span>
        </a>

        <div
          ref={anchorRef}
          className="navigation-anchor flex items-center gap-1 sm:gap-2"
        >
          <ThemeToggle />

          <button
            ref={contactTriggerRef}
            type="button"
            onClick={onToggleContact}
            aria-expanded={isContactOpen}
            aria-controls="header-contact-panel"
            className={`touch-target inline-flex items-center justify-center rounded-[var(--radius-small)] px-2.5 sm:px-3 text-sm font-medium transition-micro whitespace-nowrap shrink-0 ${
              isContactOpen
                ? 'bg-surface/90 text-accent'
                : 'text-secondary hover:text-ink'
            }`}
          >
            Contact
          </button>

          <button
            ref={menuTriggerRef}
            type="button"
            onClick={onToggleMenu}
            aria-expanded={isMenuOpen}
            aria-controls="spatial-menu"
            className="touch-target inline-flex items-center justify-center gap-2 rounded-[var(--radius-small)] px-2.5 sm:px-3.5 text-sm font-medium text-ink hover:bg-surface/80 transition-micro whitespace-nowrap shrink-0"
          >
            <span>{isMenuOpen ? 'Close' : 'Menu'}</span>
            <span
              className="relative inline-flex h-3.5 w-4 items-center justify-center"
              aria-hidden="true"
            >
              <motion.span
                initial={false}
                animate={
                  isMenuOpen
                    ? { y: 0, rotate: 45 }
                    : { y: -3, rotate: 0 }
                }
                transition={iconTransition}
                className="absolute block h-[1.5px] w-4 rounded-full bg-current"
              />
              <motion.span
                initial={false}
                animate={
                  isMenuOpen
                    ? { y: 0, rotate: -45 }
                    : { y: 3, rotate: 0 }
                }
                transition={iconTransition}
                className="absolute block h-[1.5px] w-4 rounded-full bg-current"
              />
            </span>
          </button>

          <AnimatePresence mode="wait">
            {isMenuOpen && (
              <AnchoredMenu
                key="anchored-menu"
                isActive={isMenuOpen}
                onSelectSection={onSelectMenuSection}
              />
            )}
            {isContactOpen && (
              <AnchoredContactPanel
                key="anchored-contact"
                isActive={isContactOpen}
              />
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.header>
  );
}
