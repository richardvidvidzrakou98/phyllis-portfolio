# Phyllis Ofosu Danso — Spatial Personal Portfolio

Phase 01 project foundation and design system (*Atmospheric Pearl & Midnight*) for the spatial personal portfolio of **Phyllis Ofosu Danso**.

## Stack

- React 19 + TypeScript (`strict: true`)
- Vite 8 + Tailwind CSS v4 (`@tailwindcss/vite`)
- Motion (`motion/react`)
- Embla Carousel (`embla-carousel-react`)
- Lucide React (`lucide-react`)
- Local Fontsource typography (`@fontsource-variable/plus-jakarta-sans`, `@fontsource-variable/dm-sans`)

## Structure

- `src/app/` — Foundation application shell (`App.tsx`)
- `src/styles/` — Atmospheric Pearl & Midnight tokens (`tokens.css`), type scale (`typography.css`), utilities (`utilities.css`), transitions (`motion.css`), and Tailwind entry (`index.css`)
- `src/config/` — Spatial motion presets (`motion.ts`) and site configuration (`site.ts`)
- `src/providers/` — Theme management (`ThemeProvider.tsx`, `themeLogic.ts`)
- `src/hooks/` — Accessibility and reduced-motion hooks (`useReducedMotion`, `useEscapeKey`, `useFocusTrap`)
- `src/types/` — Portfolio TypeScript definitions (`portfolio.ts`)
- `src/content/` — Verified profile, projects, technologies, and contact content (`profile.ts`, `projects.ts`, `skills.ts`)
- `public/images/` — Media directories (`portrait/`, `projects/`, `technologies/`)

## Scripts

```bash
npm run dev      # Start Vite dev server on port 3000
npm run lint     # Run strict TypeScript check (tsc --noEmit)
npm run build    # Build production bundle
```

See `DESIGN.md` for complete visual, typographic, spatial, asset, and reduced-scope rules.
