import useEmblaCarousel from 'embla-carousel-react';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from 'react';
import { ease, reveal } from '../../config/motion';
import { projects } from '../../content';
import { useReducedMotion } from '../../hooks';
import type { Project } from '../../types';
import {
  computeCircularSlideDistance,
  computeSlideSpatialTransform,
  type SlideSpatialTransform,
} from '../../components/portfolio/carouselMath';
import { ProjectCoverArtwork } from '../../components/portfolio/ProjectCoverArtwork';

export interface ProjectsSectionProps {
  readonly onOpenProject: (project: Project, triggerElement: HTMLElement | null) => void;
}

export function ProjectsSection({ onOpenProject }: ProjectsSectionProps) {
  const reducedMotion = useReducedMotion();
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  const dragStartRef = useRef<{ x: number; y: number } | null>(null);
  const didDragRef = useRef(false);

  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: 'center',
    skipSnaps: false,
    dragFree: false,
  });

  const [slideTransforms, setSlideTransforms] = useState<SlideSpatialTransform[]>(() =>
    projects.map((_, index) => computeSlideSpatialTransform(index, false, reducedMotion))
  );

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }
    const mediaQuery = window.matchMedia('(max-width: 767px)');
    const sync = () => setIsMobile(mediaQuery.matches);
    sync();
    mediaQuery.addEventListener('change', sync);
    return () => mediaQuery.removeEventListener('change', sync);
  }, []);

  const syncGalleryTransforms = useCallback(() => {
    if (!emblaApi) {
      return;
    }
    const scrollProgress = emblaApi.scrollProgress();
    const scrollSnaps = emblaApi.scrollSnapList();
    const total = scrollSnaps.length;

    const nextTransforms = scrollSnaps.map((snap) => {
      const distance = computeCircularSlideDistance(snap, scrollProgress, total);
      return computeSlideSpatialTransform(distance, isMobile, reducedMotion);
    });

    setSlideTransforms(nextTransforms);
  }, [emblaApi, isMobile, reducedMotion]);

  useEffect(() => {
    if (!emblaApi) {
      return;
    }

    const onSelect = () => {
      setSelectedIndex(emblaApi.selectedScrollSnap());
      syncGalleryTransforms();
    };

    const onPointerDownEmbla = () => {
      didDragRef.current = false;
    };

    const onScroll = () => {
      syncGalleryTransforms();
    };

    onSelect();
    emblaApi.on('select', onSelect);
    emblaApi.on('scroll', onScroll);
    emblaApi.on('reInit', onSelect);
    emblaApi.on('pointerDown', onPointerDownEmbla);

    return () => {
      emblaApi.off('select', onSelect);
      emblaApi.off('scroll', onScroll);
      emblaApi.off('reInit', onSelect);
      emblaApi.off('pointerDown', onPointerDownEmbla);
    };
  }, [emblaApi, syncGalleryTransforms]);

  const handlePointerDownCapture = (event: PointerEvent<HTMLDivElement>) => {
    dragStartRef.current = { x: event.clientX, y: event.clientY };
    didDragRef.current = false;
  };

  const handlePointerMoveCapture = (event: PointerEvent<HTMLDivElement>) => {
    if (!dragStartRef.current) {
      return;
    }
    const dx = Math.abs(event.clientX - dragStartRef.current.x);
    const dy = Math.abs(event.clientY - dragStartRef.current.y);
    if (dx > 8 || dy > 8) {
      didDragRef.current = true;
    }
  };

  const handleSlideClick = (
    index: number,
    project: Project,
    element: HTMLElement
  ) => {
    if (didDragRef.current) {
      didDragRef.current = false;
      return;
    }
    if (index === selectedIndex) {
      onOpenProject(project, element);
      return;
    }
    emblaApi?.scrollTo(index);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      emblaApi?.scrollPrev();
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      emblaApi?.scrollNext();
    }
  };

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="section-gap overflow-x-clip"
      onKeyDown={handleKeyDown}
    >
      <div className="page-container">
        <motion.div
          variants={reducedMotion ? undefined : reveal}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.3 }}
          className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between"
        >
          <h2 id="projects-heading" className="type-display text-ink">
            Selected projects
          </h2>
          <p className="type-body max-w-md text-secondary">
            Cloud infrastructure, automated delivery workflows, and managed serverless builds.
          </p>
        </motion.div>
      </div>

      {/* Spatial infinite gallery */}
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="Selected cloud and DevOps projects"
        className="relative mt-10 sm:mt-14"
      >
        <div
          ref={emblaRef}
          onPointerDownCapture={handlePointerDownCapture}
          onPointerMoveCapture={handlePointerMoveCapture}
          className="overflow-hidden cursor-grab active:cursor-grabbing spatial-stage py-4 sm:py-6"
        >
          <div className="flex touch-pan-y select-none">
            {projects.map((project, index) => {
              const isSelected = index === selectedIndex;
              const transformState = slideTransforms[index] ?? {
                signedDistance: 0,
                scale: 1,
                opacity: 1,
                rotateY: 0,
              };

              return (
                <article
                  key={project.id}
                  aria-current={isSelected ? 'true' : undefined}
                  className="min-w-0 shrink-0 grow-0 basis-[85%] sm:basis-[72%] md:basis-[60%] lg:basis-[54%] xl:basis-[48%] px-2.5 sm:px-5"
                >
                  <button
                    type="button"
                    onClick={(event) =>
                      handleSlideClick(index, project, event.currentTarget)
                    }
                    aria-label={
                      isSelected
                        ? `${project.title} — ${project.category}. Open project details`
                        : `Bring ${project.title} into focus`
                    }
                    className="group block w-full text-left focus-visible:outline-none"
                    style={{
                      transform: `perspective(var(--perspective)) rotateY(${transformState.rotateY}deg) scale(${transformState.scale})`,
                      opacity: Math.max(0.72, transformState.opacity),
                      transition: reducedMotion
                        ? 'none'
                        : 'opacity 180ms ease-out',
                      willChange: 'transform',
                    }}
                  >
                    <motion.div
                      layoutId={
                        reducedMotion ? undefined : `project-cover-${project.id}`
                      }
                      transition={{ duration: 0.45, ease: ease.reveal }}
                      className="transition-transform duration-300 group-hover:scale-[1.01] group-focus-visible:ring-2 group-focus-visible:ring-[var(--focus)] group-focus-visible:ring-offset-4 group-focus-visible:ring-offset-[var(--canvas)] rounded-[var(--radius-large)]"
                      style={{
                        boxShadow: isSelected
                          ? 'var(--shadow-spatial)'
                          : '0 12px 32px rgb(16 17 22 / 8%)',
                      }}
                    >
                      <ProjectCoverArtwork project={project} variant="gallery" />
                    </motion.div>

                    <div className="mt-4 sm:mt-5 px-1">
                      <div className="flex items-baseline justify-between gap-4">
                        <h3 className="font-display text-2xl sm:text-[1.85rem] font-semibold tracking-[-0.03em] text-ink group-hover:text-accent transition-micro">
                          {project.title}
                        </h3>
                        <span className="type-caption text-muted tabular-nums shrink-0">
                          {project.number} · {project.category}
                        </span>
                      </div>

                      <p className="type-small mt-1.5 text-secondary max-w-xl">
                        {project.shortDescription}
                      </p>
                    </div>
                  </button>
                </article>
              );
            })}
          </div>
        </div>

        {/* Unobtrusive progress & directional controls outside the artwork */}
        <div className="page-container mt-6 sm:mt-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <span
              className="type-caption text-secondary tabular-nums"
              aria-live="polite"
            >
              0{selectedIndex + 1} / 0{projects.length}
            </span>

            <div className="flex items-center gap-2" role="tablist" aria-label="Select project">
              {projects.map((project, index) => {
                const active = index === selectedIndex;
                return (
                  <button
                    key={project.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-label={`Show ${project.title}`}
                    onClick={() => emblaApi?.scrollTo(index)}
                    className="touch-target -mx-1.5 inline-flex items-center justify-center px-1.5"
                  >
                    <span
                      className={`block h-1 rounded-full transition-all duration-300 ${
                        active
                          ? 'w-7 bg-accent'
                          : 'w-2.5 bg-line hover:bg-secondary'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => emblaApi?.scrollPrev()}
              aria-label="Previous project"
              className="touch-target inline-flex items-center justify-center rounded-[var(--radius-small)] text-secondary hover:text-ink hover:bg-surface transition-micro"
            >
              <ChevronLeft className="h-5 w-5" strokeWidth={1.7} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => emblaApi?.scrollNext()}
              aria-label="Next project"
              className="touch-target inline-flex items-center justify-center rounded-[var(--radius-small)] text-secondary hover:text-ink hover:bg-surface transition-micro"
            >
              <ChevronRight className="h-5 w-5" strokeWidth={1.7} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
