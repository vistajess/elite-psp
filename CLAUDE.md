# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
pnpm dev          # Start dev server at http://localhost:3000
pnpm build        # Run check-copy linter, then next build
pnpm start        # Start production server
pnpm lint         # ESLint (flat config, ESLint 9)
pnpm check-copy   # Run compliance linter standalone (tsx scripts/check-copy.ts)
```

There are no tests. `pnpm build` will fail if `check-copy` finds any violating phrases in content files.

## Architecture

This is a **per-model static site template**. One codebase, many deployments — each deployment is a fork with a single env var (`MODEL_SLUG`) pointing to a model's content folder.

### How content is loaded

`MODEL_SLUG` (set in `.env.local` for dev, Vercel env for prod) drives everything:

1. `lib/model.ts` reads `MODEL_SLUG`, dynamically imports `content/{slug}/config.ts`, and validates it against the Zod schema in `lib/types.ts`.
2. Every page and component imports `model` from `lib/model.ts` — there is no database, no API, no CMS.
3. Bio text lives in `content/{slug}/bio.mdx` and is rendered server-side via `next-mdx-remote/rsc`.

### Adding a new model

Create `content/{slug}/config.ts` (export a `ModelConfig` object) and `content/{slug}/bio.mdx`, register the slug in `content/index.ts`, add photos to `public/models/{slug}/`, then set `MODEL_SLUG={slug}` in `.env.local`.

### Routing

App Router (`app/`). All pages are server components by default. Layout in `app/layout.tsx` wraps every page with `<AgeGate>`, `<Nav>`, and `<Footer>`. Client components are marked with `"use client"` (e.g., `AgeGate.tsx`, `FAQAccordion.tsx`, `GalleryGrid.tsx`).

## Styling

Tailwind CSS v4 with PostCSS — **no `tailwind.config.ts`**. Design tokens live in `app/globals.css` as CSS custom properties under `@theme`:

- Colors: `--color-canvas`, `--color-surface`, `--color-surface-2`, `--color-fg`, `--color-muted`, `--color-accent`
- Fonts: `--font-display` (Cormorant Garamond), `--font-sans` (Inter)
- Spacing: `--spacing-section`, `--spacing-section-sm`

The accent color is set dynamically per model: `app/layout.tsx` injects `style={{ "--color-accent": model.accentHex }}` on `<html>`.

Utility classes `.section-pad`, `.content-width`, `.accent-rule`, `.link-underline` etc. are defined in `globals.css`, not via Tailwind plugins.

## Compliance Linter

`scripts/check-copy.ts` runs before every build and scans all `.mdx` and `.ts` files in `content/` for phrases that could create legal liability (explicit services, GFE, "full service", etc.). **Builds will hard-fail** if violations are found. When writing bio copy or service descriptions, avoid ambiguous phrasing — the script's banned phrase list is the authoritative reference.

## MDX Components

Custom MDX element overrides are in `components/mdx-components.tsx`. When adding new MDX elements or changing bio rendering, update that file — the bio page (`app/about/page.tsx`) passes these as components to `next-mdx-remote/rsc`.

## Image Requirements

Photos live in `public/models/{slug}/`. Required files: `hero.jpg`, `og.jpg`, `gallery-01.jpg` through `gallery-06.jpg` (minimum). Next.js Image is configured for AVIF/WebP output. Unsplash remote images are allowed only in dev (configured in `next.config.ts`).

## Key Types

All data shapes are defined and Zod-validated in `lib/types.ts`: `ModelConfig`, `Service`, `FAQItem`, `Testimonial`. The exported TypeScript types from Zod are the source of truth — don't widen them.
