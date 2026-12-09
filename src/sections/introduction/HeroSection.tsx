import { motion } from 'motion/react';
import { ArrowDown } from 'lucide-react';
import { useEffect, useState, type MouseEvent } from 'react';
import { computeSpatialTilt, ease, spring } from '../../config/motion';
import { profile } from '../../content';
import { useReducedMotion } from '../../hooks';

export interface HeroSectionProps {
  readonly onExploreWork: () => void;
}

function PortraitEnvironment({
  portraitFailed,
  onPortraitError,
}: {
  readonly portraitFailed: boolean;
  readonly onPortraitError: () => void;
}) {
  return (
    <div className="hero-portrait-environment relative grid h-full w-full place-items-center">
      <div
        aria-hidden="true"
        className="hero-portrait-atmosphere pointer-events-none absolute inset-[4%] rounded-full border border-line-subtle"
        style={{
          background:
            'radial-gradient(circle at 50% 42%, var(--atmosphere) 0%, var(--atmosphere-secondary) 56%, transparent 71%)',
          opacity: 0.55,
        }}
      />

      {!portraitFailed ? (
        <div className="hero-portrait-frame relative aspect-square w-[84%] overflow-hidden rounded-full border border-line bg-surface-raised shadow-[var(--shadow-spatial)]">
          <img
            src={profile.portraitPath}
            alt={profile.portraitAlt}
            loading="eager"
            decoding="async"
            onError={onPortraitError}
            className="hero-portrait-image h-full w-full object-cover object-[50%_20%] grayscale"
          />
        </div>
      ) : (
        <div
          role="img"
          aria-label="Atmospheric portrait composition ready for supplied photograph"
          className="relative flex h-full w-full items-center justify-center"
        >
          <svg
            viewBox="0 0 480 540"
            className="h-[84%] w-[84%] select-none"
            aria-hidden="true"
          >
            <defs>
              <radialGradient id="pearl-aperture" cx="50%" cy="46%" r="48%">
                <stop offset="0%" stopColor="var(--surface-raised)" stopOpacity="0.92" />
                <stop offset="48%" stopColor="var(--atmosphere)" stopOpacity="0.56" />
                <stop offset="100%" stopColor="var(--canvas)" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="lens-arc" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.45" />
                <stop offset="50%" stopColor="var(--line)" stopOpacity="0.65" />
                <stop offset="100%" stopColor="var(--accent)" stopOpacity="0.15" />
              </linearGradient>
            </defs>
            <circle cx="240" cy="255" r="215" fill="url(#pearl-aperture)" />
            <ellipse
              cx="240"
              cy="260"
              rx="154"
              ry="202"
              fill="none"
              stroke="url(#lens-arc)"
              strokeWidth="1.2"
            />
            <ellipse
              cx="240"
              cy="260"
              rx="116"
              ry="152"
              fill="none"
              stroke="var(--line)"
              strokeWidth="0.9"
              strokeOpacity="0.5"
            />
          </svg>
        </div>
      )}
    </div>
  );
}

export function HeroSection({ onExploreWork }: HeroSectionProps) {
  const reducedMotion = useReducedMotion();
  const [portraitFailed, setPortraitFailed] = useState(false);
  const [canHoverPointer, setCanHoverPointer] = useState(false);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }
    const query = window.matchMedia('(hover: hover) and (pointer: fine)');
    const update = () => setCanHoverPointer(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    if (!canHoverPointer || reducedMotion) {
      return;
    }
    const rect = event.currentTarget.getBoundingClientRect();
    const nx = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    setTilt(computeSpatialTilt(nx * 0.45, ny * 0.45, reducedMotion));
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  return (
    <section
      id="introduction"
      aria-labelledby="hero-greeting"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="hero-section relative overflow-x-clip pt-24 pb-10 sm:pt-28 sm:pb-16 lg:pt-32 lg:pb-20"
    >
      {/* Environmental atmospheric backdrop blending portrait and typography into one space */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[85%]"
        style={{
          background:
            'radial-gradient(ellipse 68% 58% at 75% 36%, var(--atmosphere-secondary) 0%, transparent 72%)',
          opacity: 0.68,
        }}
      />

      <div className="page-container relative z-10">
        <div className="hero-layout grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Primary typography and identity */}
          <div className="hero-copy min-w-0 lg:col-span-6 xl:col-span-6">
            <div className="hero-identity">
              <motion.h1
                id="hero-greeting"
                initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: reducedMotion ? 0 : 0.6,
                  ease: ease.reveal,
                }}
                className="type-hero text-ink"
              >
                Hi, I&apos;m Phyllis.
              </motion.h1>

              <motion.p
                initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: reducedMotion ? 0 : 0.55,
                  delay: reducedMotion ? 0 : 0.12,
                  ease: ease.reveal,
                }}
                className="hero-tagline type-heading mt-4 sm:mt-5 text-secondary"
              >
                Product thinking. Cloud technology.
              </motion.p>
            </div>

            <motion.p
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: reducedMotion ? 0 : 0.55,
                delay: reducedMotion ? 0 : 0.18,
                ease: ease.reveal,
              }}
              className="hero-description type-body mt-4 sm:mt-5 max-w-[36rem] text-secondary"
            >
              Exploring cloud infrastructure, automation and DevOps with a product-focused
              perspective.
            </motion.p>

            <motion.div
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: reducedMotion ? 0 : 0.55,
                delay: reducedMotion ? 0 : 0.24,
                ease: ease.reveal,
              }}
              className="hero-action mt-7 sm:mt-10"
            >
              <button
                type="button"
                onClick={onExploreWork}
                className="touch-target group inline-flex items-center gap-3 rounded-full bg-accent px-6 py-3 text-sm font-medium text-on-accent hover:bg-accent-hover transition-micro whitespace-nowrap"
              >
                <span>Explore my work</span>
                <ArrowDown
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </button>
            </motion.div>
          </div>

          {/* Portrait follows the headline on compact screens and occupies the right column on desktop. */}
          <div
            className={`${
              portraitFailed ? 'hidden lg:block' : 'block'
            } hero-portrait lg:col-span-6 xl:col-span-6 spatial-stage`}
          >
            <motion.div
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.98 }}
              animate={{
                opacity: 1,
                scale: 1,
                rotateX: tilt.rotateX,
                rotateY: tilt.rotateY,
              }}
              transition={
                reducedMotion
                  ? { duration: 0 }
                  : {
                      opacity: { duration: 0.65, ease: ease.reveal },
                      scale: { duration: 0.65, ease: ease.reveal },
                      rotateX: spring.spatial,
                      rotateY: spring.spatial,
                    }
              }
              className="hero-portrait-stage relative mx-auto h-[260px] w-full max-w-[340px] sm:h-[340px] sm:max-w-[400px] lg:ml-auto lg:mr-0 lg:h-[460px] lg:max-w-[460px] xl:h-[520px] xl:max-w-[520px]"
            >
              <PortraitEnvironment
                portraitFailed={portraitFailed}
                onPortraitError={() => setPortraitFailed(true)}
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
