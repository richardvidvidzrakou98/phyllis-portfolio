# Design System — Phyllis Ofosu Danso: Spatial Personal Portfolio

This document is the authoritative design and architectural specification for the **Spatial Personal Portfolio** of **Phyllis Ofosu Danso**, AWS Certified Cloud Practitioner building practical experience across AWS infrastructure, Terraform provisioning, CI/CD automation, and Linux-based environments.

---

## 1. Creative Direction

- **Design Name:** Spatial Personal Portfolio
- **Creative Theme:** *Atmospheric Pearl & Midnight*
- **Design Benchmark:** Contemporary Apple.com product storytelling, Apple Vision Pro spatial restraint, and individually art-directed personal portfolios.

The visual environment combines calm editorial clarity with subtle atmospheric lighting, contemporary sans-serif typography, portrait-led storytelling, and physically grounded spatial depth. It feels welcoming, modern, technically credible, and memorable without visual clutter or decorative noise.

- **Spatial Depth Without Heavy Rendering:** Spatial interaction is achieved exclusively through CSS perspective (`1400px`), layered surface depth, hardware-accelerated transforms, and Motion springs (`motion/react`) — never WebGL, Three.js, React Three Fiber, or GSAP.
- **Environmental Lighting:** Subtle ambient atmosphere (`--atmosphere`, `--atmosphere-secondary`) anchors focal areas rather than decorative neon gradients or glowing borders.

---

## 2. Colour System — Atmospheric Pearl & Midnight

Source tokens are defined in `src/styles/tokens.css` and mapped cleanly to Tailwind CSS v4 utilities in `src/styles/index.css` via `@theme inline` without circular variable references.

### Light Theme (`:root`)

| Token | Value | Role |
| :--- | :--- | :--- |
| `--canvas` | `#EDEEF2` | Soft atmospheric pearl canvas (never stark `#FFFFFF`) |
| `--surface` | `#F8F9FC` | Primary editorial surface |
| `--surface-raised` | `#FFFFFF` | Elevated focal plane and active dialog surface |
| `--surface-secondary` | `#E2E5EC` | Subdued secondary container surface |
| `--ink` | `#191B23` | Primary display and body ink |
| `--ink-secondary` | `#535B6B` | Secondary narrative copy |
| `--ink-muted` | `#626B7C` | Quiet supporting captions |
| `--accent` | `#5265AD` | Refined cobalt-slate interactive accent |
| `--accent-hover` | `#405395` | Interactive hover/pressed state |
| `--on-accent` | `#FFFFFF` | High-contrast ink on accent fills |
| `--atmosphere` | `#C5CBE8` | Subtle ambient atmospheric tint |
| `--atmosphere-secondary` | `#D9DCE8` | Secondary ambient diffusion tone |
| `--line` | `#CFD3DE` | Structural border |
| `--line-subtle` | `#DDE0E8` | Hairline divider |
| `--focus` | `#5265AD` | Keyboard `:focus-visible` indicator |
| `--overlay` | `rgb(16 17 22 / 42%)` | Modal/overlay scrim |
| `--shadow-spatial` | `0 24px 64px rgb(37 44 65 / 12%), 0 4px 12px rgb(37 44 65 / 5%)` | Spatial elevation shadow |

### Dark Theme (`[data-theme="dark"]`)

| Token | Value | Role |
| :--- | :--- | :--- |
| `--canvas` | `#101116` | Deep midnight atmospheric canvas (never monotonous pure black) |
| `--surface` | `#1B1E28` | Primary elevated dark plane |
| `--surface-raised` | `#242936` | Active focal card and overlay plane |
| `--surface-secondary` | `#20232E` | Subdued secondary dark container |
| `--ink` | `#F5F6FA` | Crisp luminous off-white ink |
| `--ink-secondary` | `#BEC3D0` | Secondary editorial copy |
| `--ink-muted` | `#A3A8B8` | Supporting captions |
| `--accent` | `#A8B5F0` | Soft atmospheric periwinkle interactive accent |
| `--accent-hover` | `#C2CCFA` | Interactive hover/pressed state |
| `--on-accent` | `#171B2A` | High-contrast ink on dark-mode accent fills |
| `--atmosphere` | `#363E60` | Ambient midnight lighting tone |
| `--atmosphere-secondary` | `#252C43` | Secondary midnight ambient diffusion |
| `--line` | `#353A49` | Structural border |
| `--line-subtle` | `#292D39` | Subtle divider |
| `--focus` | `#A8B5F0` | Keyboard `:focus-visible` indicator |
| `--overlay` | `rgb(0 0 0 / 62%)` | Modal/overlay scrim |
| `--shadow-spatial` | `0 24px 64px rgb(0 0 0 / 30%), 0 4px 12px rgb(0 0 0 / 12%)` | Deep spatial elevation shadow |

### Colour Principles

- Maintain WCAG AA contrast (`>= 4.5:1` body text, `>= 3:1` display headings) across light and dark modes.
- Keep photography and supplied artwork color-true; theme changes never wash out or invert natural media tones.
- Use `--atmosphere` and `--atmosphere-secondary` strictly for quiet ambient lighting—never loud SaaS gradients or glowing borders.

---

## 3. Typography

All typography is bundled locally via Fontsource in `src/main.tsx` with zero runtime network requests:

- **Display Font (`--font-family-display` / `font-display`):** `Plus Jakarta Sans Variable` (`@fontsource-variable/plus-jakarta-sans`)
- **Body & Interface Font (`--font-family-body` / `font-sans`):** `DM Sans Variable` (`@fontsource-variable/dm-sans`)

### Type Scale (`src/styles/typography.css`)

| Utility | Desktop Size | Mobile (`<= 600px`) | Weight / Line Height / Tracking |
| :--- | :--- | :--- | :--- |
| `.type-hero` | `clamp(2.5rem, 5.8vw, 5.5rem)` | `clamp(2.4rem, 10vw, 3.5rem)` | `650`, `1.06` (`1.08` mobile), `-0.055em` (`-0.045em` mobile) |
| `.type-display` | `clamp(2rem, 4.2vw, 4rem)` | `clamp(1.85rem, 7.5vw, 2.75rem)` | `600`, `1.12`, `-0.045em` |
| `.type-heading` | `clamp(1.5rem, 2.8vw, 2.5rem)` | `clamp(1.375rem, 5vw, 1.875rem)` | `600`, `1.2`, `-0.035em` |
| `.type-subheading` | `clamp(1.125rem, 1.8vw, 1.5rem)` | fluid | `500`, `1.35`, `-0.02em` |
| `.type-body` | `clamp(1rem, 1.1vw, 1.125rem)` | fluid | `400`, `1.65`, `-0.01em` |
| `.type-small` | `0.875rem` | `0.875rem` | `400`, `1.5`, `-0.005em` |
| `.type-caption` | `0.75rem` | `0.75rem` | `500`, `1.5`, `0.015em` |

### Typographic Discipline

- Communicate hierarchy through scale, weight (`400`–`650`), spacing, and contrast—not decorative fonts.
- Avoid artificial font stretching, extreme negative tracking, widespread italicization, or hairline weights.
- Avoid uniform giant headings repeated across every section.

---

## 4. Layout & Responsive Principles

Defined in `src/styles/tokens.css`, `src/styles/utilities.css`, and `src/styles/index.css`:

- **Max Width & Gutters:** `--content-max: 1440px` centered via `.page-container`, with `--page-gutter: clamp(20px, 5vw, 80px)` (`20px` below `600px`).
- **Vertical Cadence:** `--section-gap: clamp(56px, 7vw, 112px)` (`56px` below `600px`) — purposeful visual pacing without hollow excess whitespace or forced `100vh` section locks.
- **Touch Targets & Safe Areas:** Minimum interactive control size `--control-size: 44px` (`.touch-target`) and `env(safe-area-inset-*)` support (`.safe-area-inset`).
- **Overflow Integrity:** Never conceal broken geometry with global `overflow-x: hidden`. Apply localized clipping strictly to spatial containers (such as the project carousel stage) and use `min-width: 0` on constrained flex/grid children.
- **Mobile-First Architecture:** Mobile screens (`320px`–`600px`) receive dedicated compositions rather than collapsed desktop sidebars.

---

## 5. Spatial Interaction & Motion

Centralized in `src/config/motion.ts` using `motion/react`:

- **Easing Curves:**
  - `ease.reveal`: `[0.22, 1, 0.36, 1]`
  - `ease.standard`: `[0.25, 0.8, 0.25, 1]`
  - `ease.exit`: `[0.4, 0, 1, 1]`
- **Physics Springs:**
  - `spring.spatial`: `{ type: 'spring', stiffness: 180, damping: 26, mass: 0.85 }`
  - `spring.responsive`: `{ type: 'spring', stiffness: 300, damping: 30, mass: 0.7 }`
- **Orchestration Variants:** `reveal`, `wave` (`staggerChildren: 0.075`, reverse exit `0.045`), and `waveItem`.
- **Spatial Stage:** `perspective: 1400px` (`--perspective`) for carousel depth and bounded pointer tilt (`maxRotateX: 3deg`, `maxRotateY: 5deg`).
- **Interaction Polish:** Opening and closing animations receive equal refinement; no scroll hijacking, blocking splash animations, or repetitive scroll-triggered gimmicks.
- **Reduced Motion:** `MotionConfig reducedMotion="user"`, `useReducedMotion()`, `computeSpatialTilt()`, and `src/styles/motion.css` disable nonessential motion cleanly.

---

## 6. Theme Management & Accessibility

- **Zero Flash Initial Render:** Inline `<head>` script in `index.html` applies stored preference (`phyllis-portfolio-theme`) or OS `prefers-color-scheme` before first paint.
- **Synchronized Provider:** `src/providers/ThemeProvider.tsx` tracks OS appearance changes dynamically unless explicitly overridden by the user and switches themes smoothly (`240ms`) without blocking interaction.
- **Keyboard & Dialogs:** `useEscapeKey` and `useFocusTrap` (with focus restoration), `scroll-padding-top` (`96px` desktop / `76px` mobile), `.skip-link`, and `2px` `--focus` outlines (`4px` offset).

---

## 7. Reduced Content Scope

This portfolio is intentionally curated rather than structured as a multi-section CV:

1. **Personal introduction** — Portrait-led spatial opening with `Phyllis Ofosu Danso`, `"From product thinking to cloud engineering."`, supporting narrative, Accra, Ghana, and optional concise `AWS Certified Cloud Practitioner` detail.
2. **Selected projects** — Verified cloud and DevOps builds only: **Dansowaa**, **Avora**, **n8n**, and **TaskFlow**.
3. **Tools and technologies** — Preserved verified capabilities across Cloud Infrastructure, Infrastructure as Code & CI/CD, Systems, Containers & Databases, and Product Development (presented thoughtfully, never as a plain CV table).
4. **Contact experience** — Verified direct channels (`dansophyllis4@gmail.com`, `+233 20 523 2877`, `Accra, Ghana`) without fabricated social links.

Removed permanently: employment timelines, CV experience histories, education sections, and standalone certification sections.

---

## 8. Asset Requirements

Media directories live under `public/images/`:

- `public/images/portrait/phyllis.webp` — Integrated directly into the hero spatial environment (never placed in a generic card).
- `public/images/projects/{dansowaa,avora,n8n,taskflow}.webp` — Landscape-oriented, individually art-directed project covers (architecture diagrams belong strictly inside project details, never as primary carousel covers).
- `public/images/technologies/` — Supporting technical visuals if supplied.

**Strict Authenticity Rule:** Never fabricate portraits, project screenshots, metrics, external URLs, or unverified functionality.

---

## 9. Permanently Prohibited Patterns

The following patterns are explicitly rejected and must never be reintroduced:

- Botanical green or olive colour palettes.
- `Bodoni Moda`, `Manrope`, `IBM Plex Mono`, or decorative fashion-magazine serif headings.
- Monospaced metadata labels scattered across the UI.
- Oversized decorative surnames or low-opacity background watermark text.
- Generic portrait cards or repetitive rounded container grids.
- Project cards dominated by technical architecture diagrams or circular diagonal-arrow buttons on every item.
- CV-style experience sections, employment timelines, education blocks, or standalone certification sections.
- Technical skills presented as a plain table.
- Generic SaaS top navigation bars, pill-tag clutter, neon glows, purple SaaS gradients, excessive glassmorphism, floating particles, or random decorative shapes.
- Excessive empty whitespace without composition purpose.
