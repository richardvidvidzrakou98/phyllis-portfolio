import { useState } from 'react';
import type { Project } from '../../types';

export interface ProjectCoverArtworkProps {
  readonly project: Project;
  readonly variant?: 'gallery' | 'detail';
}

function DansowaaSculpturalSvg() {
  return (
    <svg
      viewBox="0 0 800 500"
      className="h-full w-full select-none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="dansowaa-bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="var(--surface)" />
          <stop offset="55%" stopColor="var(--atmosphere-secondary)" />
          <stop offset="100%" stopColor="var(--atmosphere)" />
        </linearGradient>
        <linearGradient id="dansowaa-plane-1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="var(--surface-raised)" stopOpacity="0.92" />
          <stop offset="100%" stopColor="var(--atmosphere)" stopOpacity="0.58" />
        </linearGradient>
        <linearGradient id="dansowaa-arc" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.18" />
          <stop offset="55%" stopColor="var(--accent)" stopOpacity="0.82" />
          <stop offset="100%" stopColor="var(--surface-raised)" stopOpacity="0.95" />
        </linearGradient>
      </defs>

      <rect width="800" height="500" fill="url(#dansowaa-bg)" />

      {/* Atmospheric Horizon Depth */}
      <ellipse
        cx="540"
        cy="170"
        rx="280"
        ry="210"
        fill="var(--atmosphere)"
        opacity="0.45"
      />

      {/* Stepped delivery planes */}
      <path
        d="M84 378 L315 260 L545 332 L314 448 Z"
        fill="url(#dansowaa-plane-1)"
        stroke="var(--line)"
        strokeWidth="1"
      />
      <path
        d="M175 292 L410 172 L645 248 L410 368 Z"
        fill="var(--surface-raised)"
        fillOpacity="0.72"
        stroke="var(--line)"
        strokeWidth="1"
      />
      <path
        d="M276 212 L488 104 L700 174 L488 282 Z"
        fill="url(#dansowaa-plane-1)"
        stroke="var(--accent)"
        strokeOpacity="0.42"
        strokeWidth="1.2"
      />

      {/* Continuous delivery trajectory curves */}
      <path
        d="M110 356 C250 185, 435 120, 678 164"
        fill="none"
        stroke="url(#dansowaa-arc)"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <path
        d="M150 388 C295 232, 465 170, 690 212"
        fill="none"
        stroke="var(--accent)"
        strokeOpacity="0.35"
        strokeWidth="1.5"
        strokeDasharray="6 6"
      />

      {/* Focal elevation nodes */}
      <circle cx="298" cy="212" r="8" fill="var(--accent)" />
      <circle cx="488" cy="148" r="14" fill="var(--surface-raised)" stroke="var(--accent)" strokeWidth="2.5" />
      <circle cx="662" cy="164" r="6" fill="var(--accent)" />
    </svg>
  );
}

function AvoraArchitecturalSvg() {
  return (
    <svg
      viewBox="0 0 800 500"
      className="h-full w-full select-none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="avora-bg" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="var(--surface-secondary)" />
          <stop offset="50%" stopColor="var(--surface)" />
          <stop offset="100%" stopColor="var(--atmosphere)" />
        </linearGradient>
        <linearGradient id="avora-slab" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="var(--surface-raised)" stopOpacity="0.95" />
          <stop offset="100%" stopColor="var(--atmosphere-secondary)" stopOpacity="0.72" />
        </linearGradient>
        <linearGradient id="avora-core" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.88" />
          <stop offset="100%" stopColor="var(--atmosphere)" stopOpacity="0.48" />
        </linearGradient>
      </defs>

      <rect width="800" height="500" fill="url(#avora-bg)" />

      {/* Perspective spatial lattice */}
      <g stroke="var(--line)" strokeWidth="1" opacity="0.55">
        <line x1="70" y1="410" x2="730" y2="410" />
        <line x1="120" y1="355" x2="680" y2="355" />
        <line x1="185" y1="300" x2="615" y2="300" />
      </g>

      {/* Architectural stepped infrastructure monoliths */}
      <rect
        x="150"
        y="175"
        width="136"
        height="220"
        rx="18"
        fill="url(#avora-slab)"
        stroke="var(--line)"
        strokeWidth="1"
      />
      <rect
        x="514"
        y="175"
        width="136"
        height="220"
        rx="18"
        fill="url(#avora-slab)"
        stroke="var(--line)"
        strokeWidth="1"
      />
      <rect
        x="272"
        y="108"
        width="256"
        height="287"
        rx="22"
        fill="url(#avora-slab)"
        stroke="var(--accent)"
        strokeOpacity="0.45"
        strokeWidth="1.25"
      />

      {/* Balanced ingress and scaling core */}
      <rect
        x="324"
        y="162"
        width="152"
        height="152"
        rx="20"
        fill="url(#avora-core)"
      />
      <rect
        x="352"
        y="190"
        width="96"
        height="96"
        rx="14"
        fill="var(--surface-raised)"
        fillOpacity="0.92"
      />

      {/* Structural arch linking availability planes */}
      <path
        d="M218 175 C218 82, 582 82, 582 175"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="2"
        strokeOpacity="0.65"
      />
    </svg>
  );
}

function N8nModularSvg() {
  return (
    <svg
      viewBox="0 0 800 500"
      className="h-full w-full select-none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="n8n-bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="var(--atmosphere-secondary)" />
          <stop offset="60%" stopColor="var(--surface)" />
          <stop offset="100%" stopColor="var(--surface-secondary)" />
        </linearGradient>
        <linearGradient id="n8n-prism" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="var(--surface-raised)" />
          <stop offset="100%" stopColor="var(--atmosphere)" stopOpacity="0.62" />
        </linearGradient>
      </defs>

      <rect width="800" height="500" fill="url(#n8n-bg)" />

      {/* Subtle ambient glow behind modular forms */}
      <circle cx="400" cy="250" r="190" fill="var(--atmosphere)" opacity="0.42" />

      {/* Interconnecting workflow ribbon */}
      <path
        d="M150 250 C235 135, 315 365, 400 250 C485 135, 565 365, 650 250"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="3.5"
        strokeOpacity="0.72"
      />
      <path
        d="M150 250 C235 365, 315 135, 400 250 C485 365, 565 135, 650 250"
        fill="none"
        stroke="var(--line)"
        strokeWidth="1.5"
      />

      {/* Modular containerized prisms */}
      <g>
        <rect
          x="146"
          y="188"
          width="124"
          height="124"
          rx="26"
          transform="rotate(-8 208 250)"
          fill="url(#n8n-prism)"
          stroke="var(--line)"
          strokeWidth="1.2"
        />
        <rect
          x="338"
          y="174"
          width="152"
          height="152"
          rx="30"
          fill="url(#n8n-prism)"
          stroke="var(--accent)"
          strokeOpacity="0.55"
          strokeWidth="1.5"
        />
        <rect
          x="530"
          y="188"
          width="124"
          height="124"
          rx="26"
          transform="rotate(8 592 250)"
          fill="url(#n8n-prism)"
          stroke="var(--line)"
          strokeWidth="1.2"
        />
      </g>

      {/* Precision synchronization cores */}
      <circle cx="208" cy="250" r="16" fill="var(--accent)" fillOpacity="0.22" stroke="var(--accent)" strokeWidth="2" />
      <circle cx="414" cy="250" r="24" fill="var(--accent)" />
      <circle cx="414" cy="250" r="9" fill="var(--on-accent)" />
      <circle cx="592" cy="250" r="16" fill="var(--accent)" fillOpacity="0.22" stroke="var(--accent)" strokeWidth="2" />
    </svg>
  );
}

function TaskFlowServerlessSvg() {
  return (
    <svg
      viewBox="0 0 800 500"
      className="h-full w-full select-none"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="tf-bg" cx="62%" cy="38%" r="72%">
          <stop offset="0%" stopColor="var(--atmosphere)" />
          <stop offset="52%" stopColor="var(--surface)" />
          <stop offset="100%" stopColor="var(--surface-secondary)" />
        </radialGradient>
        <linearGradient id="tf-ribbon" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="var(--surface-raised)" stopOpacity="0.92" />
          <stop offset="100%" stopColor="var(--accent)" stopOpacity="0.35" />
        </linearGradient>
      </defs>

      <rect width="800" height="500" fill="url(#tf-bg)" />

      {/* Concentric event-driven rings */}
      <circle cx="515" cy="220" r="185" fill="none" stroke="var(--line)" strokeWidth="1" strokeOpacity="0.65" />
      <circle cx="515" cy="220" r="132" fill="none" stroke="var(--accent)" strokeWidth="1.25" strokeOpacity="0.45" />
      <circle cx="515" cy="220" r="78" fill="var(--surface-raised)" fillOpacity="0.68" stroke="var(--accent)" strokeWidth="1.5" strokeOpacity="0.65" />

      {/* Lightweight stacked floating planes */}
      <rect
        x="118"
        y="148"
        width="340"
        height="68"
        rx="34"
        fill="url(#tf-ribbon)"
        stroke="var(--line)"
        strokeWidth="1"
      />
      <rect
        x="176"
        y="228"
        width="368"
        height="68"
        rx="34"
        fill="var(--surface-raised)"
        fillOpacity="0.88"
        stroke="var(--accent)"
        strokeOpacity="0.4"
        strokeWidth="1.25"
      />
      <rect
        x="144"
        y="308"
        width="310"
        height="68"
        rx="34"
        fill="url(#tf-ribbon)"
        stroke="var(--line)"
        strokeWidth="1"
      />

      {/* Event pulse anchors */}
      <circle cx="515" cy="220" r="12" fill="var(--accent)" />
      <circle cx="212" cy="182" r="7" fill="var(--accent)" fillOpacity="0.7" />
      <circle cx="250" cy="262" r="9" fill="var(--accent)" />
      <circle cx="222" cy="342" r="7" fill="var(--accent)" fillOpacity="0.7" />
    </svg>
  );
}

export function ProjectCoverArtwork({
  project,
  variant = 'gallery',
}: ProjectCoverArtworkProps) {
  const [coverImageFailed, setCoverImageFailed] = useState(false);

  const aspectClass =
    variant === 'detail' ? 'aspect-[16/9]' : 'aspect-[16/10]';

  return (
    <div
      className={`relative w-full overflow-hidden rounded-[var(--radius-large)] bg-surface-secondary ${aspectClass}`}
    >
      {!coverImageFailed ? (
        <img
          src={project.coverPath}
          alt={project.coverAlt}
          loading={variant === 'detail' ? 'eager' : 'lazy'}
          decoding="async"
          onError={() => setCoverImageFailed(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        <div
          role="img"
          aria-label={project.coverAlt}
          className="h-full w-full"
        >
          {project.artworkKind === 'dansowaa' && <DansowaaSculpturalSvg />}
          {project.artworkKind === 'avora' && <AvoraArchitecturalSvg />}
          {project.artworkKind === 'n8n' && <N8nModularSvg />}
          {project.artworkKind === 'taskflow' && <TaskFlowServerlessSvg />}
        </div>
      )}
    </div>
  );
}
