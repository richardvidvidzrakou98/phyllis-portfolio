import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { ease, reveal, spring } from '../../config/motion';
import { useReducedMotion } from '../../hooks';
import { TechLogo, type TechLogoId } from '../../components/toolkit/TechLogos';

interface TechnologyEntry {
  readonly id: TechLogoId;
  readonly name: string;
  readonly domain: string;
  readonly relatedTools: readonly string[];
}

const TECHNOLOGIES: readonly TechnologyEntry[] = [
  {
    id: 'aws',
    name: 'AWS',
    domain: 'Cloud',
    relatedTools: [
      'EC2',
      'S3',
      'CloudFront',
      'VPC',
      'IAM',
      'Systems Manager',
      'Lambda',
      'API Gateway',
      'DynamoDB',
      'Cognito',
      'CloudWatch',
    ],
  },
  {
    id: 'terraform',
    name: 'Terraform',
    domain: 'IaC',
    relatedTools: ['VPC & subnets', 'EC2 compute', 'ALB & Auto Scaling', 'Private S3'],
  },
  {
    id: 'github-actions',
    name: 'GitHub Actions',
    domain: 'CI/CD',
    relatedTools: ['Automated deployment workflows', 'GitHub OIDC keyless authentication'],
  },
  {
    id: 'docker',
    name: 'Docker',
    domain: 'Containers',
    relatedTools: ['Docker Compose', 'Multi-container orchestration'],
  },
  {
    id: 'linux',
    name: 'Linux',
    domain: 'Systems',
    relatedTools: ['AWS CLI', 'systemd', 'Nginx service setup', 'Systems Manager'],
  },
  {
    id: 'postgresql',
    name: 'PostgreSQL',
    domain: 'Databases',
    relatedTools: ['Containerized relational persistence'],
  },
  {
    id: 'nginx',
    name: 'Nginx',
    domain: 'Routing',
    relatedTools: ['Reverse proxy routing', 'Origin delivery'],
  },
  {
    id: 'figma',
    name: 'Figma',
    domain: 'Product UX',
    relatedTools: ['UI/UX', 'User research', 'Competitor analysis'],
  },
];

export function ToolkitSection() {
  const reducedMotion = useReducedMotion();
  const [activeId, setActiveId] = useState<TechLogoId>('aws');

  const activeTech =
    TECHNOLOGIES.find((item) => item.id === activeId) ?? TECHNOLOGIES[0];

  return (
    <section
      id="technologies"
      aria-labelledby="technologies-heading"
      className="section-gap border-t border-line-subtle"
    >
      <div className="page-container">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 items-start">
          {/* Narrative & active technology inspector */}
          <motion.div
            variants={reducedMotion ? undefined : reveal}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.25 }}
            className="min-w-0 lg:col-span-5"
          >
            <h2 id="technologies-heading" className="type-display text-ink">
              Tools &amp; technologies
            </h2>
            <p className="type-body mt-4 text-secondary max-w-md">
              Core platforms and systems I use to provision infrastructure, automate
              deployments, and design digital products.
            </p>

            {/* Live focus readout so hover, keyboard focus, or mobile tap stays crisp */}
            <div
              className="mt-8 rounded-[var(--radius-medium)] border border-line bg-surface p-5 sm:p-6 min-h-[152px]"
              aria-live="polite"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeTech.id}
                  initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                  transition={{ duration: reducedMotion ? 0 : 0.2, ease: ease.standard }}
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-display text-xl font-semibold tracking-[-0.025em] text-ink">
                      {activeTech.name}
                    </h3>
                    <span className="type-caption text-accent shrink-0">
                      {activeTech.domain}
                    </span>
                  </div>

                  <p className="type-small mt-3 text-secondary leading-relaxed">
                    {activeTech.relatedTools.join(' · ')}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Spatial object collection */}
          <div
            role="list"
            aria-label="Primary tools and technologies"
            className="min-w-0 lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 spatial-stage"
          >
            {TECHNOLOGIES.map((item, index) => {
              const isActive = item.id === activeId;
              const staggeredOffset =
                index % 2 === 1 ? 'sm:translate-y-2' : '';

              return (
                <div key={item.id} role="listitem" className={`min-w-0 ${staggeredOffset}`}>
                  <motion.button
                    type="button"
                    onMouseEnter={() => setActiveId(item.id)}
                    onFocus={() => setActiveId(item.id)}
                    onClick={() => setActiveId(item.id)}
                    aria-pressed={isActive}
                    whileHover={
                      reducedMotion ? undefined : { y: -4, scale: 1.02 }
                    }
                    whileTap={
                      reducedMotion ? undefined : { scale: 0.985 }
                    }
                    transition={reducedMotion ? { duration: 0 } : spring.responsive}
                    className={`touch-target flex h-full w-full flex-col justify-between rounded-[var(--radius-medium)] border p-4 sm:p-5 text-left transition-surface ${
                      isActive
                        ? 'border-accent bg-surface-raised text-ink'
                        : 'border-line-subtle bg-surface text-secondary hover:border-line hover:text-ink'
                    }`}
                    style={{
                      boxShadow: isActive ? 'var(--shadow-spatial)' : 'none',
                    }}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <TechLogo
                        id={item.id}
                        className={`h-7 w-7 transition-colors duration-200 ${
                          isActive ? 'text-ink' : 'text-secondary'
                        }`}
                      />
                    </div>

                    <div className="mt-6 min-w-0">
                      <span className="font-display block text-base font-semibold tracking-[-0.02em] text-ink truncate">
                        {item.name}
                      </span>
                      <span className="type-caption mt-0.5 block text-muted truncate">
                        {item.domain}
                      </span>
                    </div>
                  </motion.button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
