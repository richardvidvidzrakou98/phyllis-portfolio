import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, X } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { ease, spring } from '../../config/motion';
import { useEscapeKey, useFocusTrap, useReducedMotion } from '../../hooks';
import type { Project } from '../../types';
import { ProjectArchitectureDiagram } from '../portfolio/ProjectArchitectureDiagram';
import { ProjectCoverArtwork } from '../portfolio/ProjectCoverArtwork';

export interface ProjectDetailOverlayProps {
  readonly project: Project | null;
  readonly onClose: () => void;
}

export function ProjectDetailOverlay({
  project,
  onClose,
}: ProjectDetailOverlayProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const isOpen = project !== null;

  useEscapeKey(isOpen, onClose);
  useFocusTrap(dialogRef, isOpen);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const scrollY = window.scrollY;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousOverflow;
      window.scrollTo({ top: scrollY, behavior: 'instant' as ScrollBehavior });
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {project && (
        <div className="fixed inset-0 z-50 overflow-y-auto overscroll-contain safe-area-inset sm:p-6 lg:p-10">
          <motion.div
            key="project-detail-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.24, ease: ease.standard }}
            onClick={onClose}
            className="fixed inset-0"
            style={{ backgroundColor: 'var(--overlay)' }}
            aria-hidden="true"
          />

          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-detail-title"
            initial={
              reducedMotion
                ? { opacity: 1 }
                : { opacity: 1, y: 20, scale: 0.985 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              reducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 14, scale: 0.985 }
            }
            transition={reducedMotion ? { duration: 0 } : spring.spatial}
            className="relative z-10 mx-auto min-h-dvh w-full max-w-[1060px] bg-surface-raised text-ink sm:min-h-0 sm:rounded-[var(--radius-large)] sm:border sm:border-line"
            style={{ boxShadow: 'var(--shadow-spatial)' }}
          >
            {/* Sticky editorial bar */}
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-line-subtle bg-surface-raised/95 backdrop-blur-sm px-5 py-3.5 sm:rounded-t-[var(--radius-large)] sm:px-9 sm:py-4">
              <p className="type-caption text-secondary flex items-center gap-2">
                <span className="tabular-nums">{project.number}</span>
                <span aria-hidden="true">·</span>
                <span>{project.category}</span>
              </p>

              <button
                type="button"
                onClick={onClose}
                aria-label={`Close ${project.title} details`}
                className="touch-target inline-flex items-center gap-2 rounded-[var(--radius-small)] px-3 text-sm font-medium text-ink hover:bg-surface hover:text-accent transition-micro"
              >
                <span>Close</span>
                <X className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
              </button>
            </div>

            <div className="px-5 py-7 sm:px-9 sm:py-10 lg:px-12 lg:py-12">
              <div className="max-w-3xl">
                <h2 id="project-detail-title" className="type-display text-ink">
                  {project.title}
                </h2>
                <p className="type-subheading mt-3.5 text-secondary">
                  {project.overview}
                </p>
              </div>

              {/* Shared-layout expanded landscape artwork */}
              <motion.div
                layoutId={reducedMotion ? undefined : `project-cover-${project.id}`}
                transition={{ duration: 0.45, ease: ease.reveal }}
                className="mt-7 sm:mt-8"
              >
                <ProjectCoverArtwork project={project} variant="detail" />
              </motion.div>

              {/* Editorial technical details */}
              <motion.div
                initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: reducedMotion ? 0 : 0.45,
                  delay: reducedMotion ? 0 : 0.08,
                  ease: ease.reveal,
                }}
                className="mt-10 sm:mt-12 space-y-10"
              >
                <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
                  <div className="lg:col-span-7 space-y-9">
                    <section aria-labelledby="detail-features-heading">
                      <h3
                        id="detail-features-heading"
                        className="type-caption text-muted pb-2.5 border-b border-line-subtle"
                      >
                        Implementation highlights
                      </h3>
                      <ul className="mt-4 space-y-3">
                        {project.implementedFeatures.map((feature) => (
                          <li
                            key={feature}
                            className="type-body flex items-baseline gap-3 text-ink"
                          >
                            <span className="text-accent shrink-0" aria-hidden="true">
                              —
                            </span>
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </section>

                    <section aria-labelledby="detail-security-heading">
                      <h3
                        id="detail-security-heading"
                        className="type-caption text-muted pb-2.5 border-b border-line-subtle"
                      >
                        Security &amp; monitoring practices
                      </h3>
                      <ul className="mt-4 space-y-3">
                        {[...project.securityConsiderations, ...project.monitoringDetails].map(
                          (item) => (
                            <li
                              key={item}
                              className="type-body flex items-baseline gap-3 text-secondary"
                            >
                              <span className="text-accent shrink-0" aria-hidden="true">
                                —
                              </span>
                              <span>{item}</span>
                            </li>
                          )
                        )}
                      </ul>
                    </section>
                  </div>

                  <aside className="lg:col-span-5 space-y-7 border-t border-line-subtle pt-8 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
                    <div>
                      <h3 className="type-caption text-muted">Deployment approach</h3>
                      <p className="type-body mt-2 text-ink">
                        {project.deploymentApproach}
                      </p>
                    </div>

                    <div className="border-t border-line-subtle pt-6">
                      <h3 className="type-caption text-muted">
                        Infrastructure components
                      </h3>
                      <p className="type-body mt-2 text-ink">
                        {project.infrastructureComponents.join(' · ')}
                      </p>
                    </div>

                    <div className="border-t border-line-subtle pt-6">
                      <h3 className="type-caption text-muted">Technologies</h3>
                      <p className="type-body mt-2 text-ink">
                        {project.technologies.join(' · ')}
                      </p>
                    </div>

                    {(project.repositoryUrl || project.liveUrl) && (
                      <div className="border-t border-line-subtle pt-6 flex flex-wrap gap-3">
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="touch-target inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-on-accent hover:bg-accent-hover transition-micro"
                          >
                            <span>Live deployment</span>
                            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                          </a>
                        )}
                        {project.repositoryUrl && (
                          <a
                            href={project.repositoryUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="touch-target inline-flex items-center gap-2 rounded-full border border-line bg-surface px-5 py-2.5 text-sm font-medium text-ink hover:border-accent transition-micro"
                          >
                            <span>Repository</span>
                            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    )}
                  </aside>
                </div>

                {/* Conceptual Architecture Diagram shown specifically inside project details */}
                <section aria-labelledby="detail-architecture-heading">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3">
                    <h3 id="detail-architecture-heading" className="type-caption text-muted">
                      System architecture overview
                    </h3>
                    <span className="type-caption text-secondary">
                      {project.artworkLabel}
                    </span>
                  </div>
                  <ProjectArchitectureDiagram project={project} />
                </section>
              </motion.div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
