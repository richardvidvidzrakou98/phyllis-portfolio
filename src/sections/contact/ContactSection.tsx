import { AnimatePresence, motion } from 'motion/react';
import { ArrowUp, ChevronDown, Mail } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { ContactWaveRows } from '../../components/contact/ContactWaveRows';
import { ease, reveal } from '../../config/motion';
import { profile } from '../../content';
import { useReducedMotion } from '../../hooks';

export interface ContactSectionProps {
  readonly onBackToTop: () => void;
}

const inlinePanelVariants = {
  hidden: {
    height: 0,
    opacity: 0,
  },
  visible: {
    height: 'auto',
    opacity: 1,
    transition: {
      height: { duration: 0.3, ease: ease.reveal },
      opacity: { duration: 0.2, ease: ease.standard },
      when: 'beforeChildren' as const,
    },
  },
  exit: {
    height: 0,
    opacity: 0,
    transition: {
      height: { duration: 0.24, ease: ease.standard },
      opacity: { duration: 0.16, ease: ease.exit },
      when: 'afterChildren' as const,
    },
  },
};

export function ContactSection({ onBackToTop }: ContactSectionProps) {
  const reducedMotion = useReducedMotion();
  const [isExpanded, setIsExpanded] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const inlineRef = useRef<HTMLDivElement>(null);
  const currentYear = new Date().getFullYear();

  useEffect(() => {
    if (!isExpanded) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') {
        return;
      }
      const active = document.activeElement;
      if (
        active &&
        (inlineRef.current?.contains(active) || triggerRef.current?.contains(active))
      ) {
        event.stopPropagation();
        setIsExpanded(false);
        requestAnimationFrame(() => {
          triggerRef.current?.focus({ preventScroll: true });
        });
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isExpanded]);

  return (
    <footer
      id="contact"
      aria-labelledby="contact-section-heading"
      className="section-gap border-t border-line-subtle"
    >
      <div className="page-container">
        <motion.div
          variants={reducedMotion ? undefined : reveal}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.25 }}
          className="relative overflow-hidden rounded-[var(--radius-large)] border border-line bg-surface p-6 sm:p-10 lg:p-14"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full"
            style={{
              background:
                'radial-gradient(circle, var(--atmosphere) 0%, transparent 70%)',
              opacity: 0.55,
            }}
          />

          <div className="relative z-10 flex flex-col gap-7 lg:flex-row lg:items-start lg:justify-between lg:gap-12">
            <div className="max-w-xl">
              <h2 id="contact-section-heading" className="type-display text-ink">
                Let&apos;s connect.
              </h2>
              <p className="type-body mt-4 text-secondary">
                Open to conversations, collaboration and opportunities in cloud
                engineering and DevOps.
              </p>
            </div>

            <div className="flex w-full flex-col items-start lg:w-auto lg:min-w-[340px] lg:max-w-[420px] lg:items-end">
              <button
                ref={triggerRef}
                type="button"
                onClick={() => setIsExpanded((prev) => !prev)}
                aria-expanded={isExpanded}
                aria-controls="footer-contact-inline"
                className="touch-target inline-flex items-center gap-2.5 rounded-full bg-accent px-6 py-3 text-sm font-medium text-on-accent hover:bg-accent-hover transition-micro whitespace-nowrap"
              >
                <Mail className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                <span>Get in touch</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    isExpanded ? 'rotate-180' : ''
                  }`}
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </button>

              <AnimatePresence initial={false}>
                {isExpanded && (
                  <motion.div
                    id="footer-contact-inline"
                    ref={inlineRef}
                    aria-hidden={!isExpanded}
                    inert={!isExpanded}
                    variants={reducedMotion ? undefined : inlinePanelVariants}
                    initial={reducedMotion ? { opacity: 1 } : 'hidden'}
                    animate={reducedMotion ? { opacity: 1 } : 'visible'}
                    exit={reducedMotion ? { opacity: 0 } : 'exit'}
                    className="contact-inline overflow-hidden"
                  >
                    <div className="mt-6 border-t border-line pt-2">
                      <ContactWaveRows isInteractive={isExpanded} />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="type-caption text-muted flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <span>{profile.name}</span>
            <span aria-hidden="true">·</span>
            <span>{profile.location}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{currentYear}</span>
          </p>

          <button
            type="button"
            onClick={onBackToTop}
            className="touch-target inline-flex items-center gap-2 text-sm font-medium text-secondary hover:text-ink transition-micro self-start sm:self-auto"
          >
            <span>Back to top</span>
            <ArrowUp className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
