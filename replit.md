# Mathspace Design System

A standalone design system project that serves as the **single source of truth** for design tokens, UI primitives, and brand assets across Mathspace projects (Teacher Agent, future apps). It is both a docs/preview site and a set of exportable token & component files.

Source of truth: Figma **DS2 — Mathspace — 2025** (file key `necw5Yysi70I8c7wbm3bmv`).

## Architecture

- **Stack:** Vite + React + TypeScript + Express, Tailwind, served on port 5000 (`npm run dev`). Routing via `wouter`.
- **Design system package:** `client/src/design-system/`
  - `tokens/` — generated `tokens.css` (CSS custom properties `--ms-*`), `tokens.ts` (typed constants), `tokens.json`.
  - `components/` — portable primitives (Button, Chip, Badge, Card, Toast) built purely from CSS variables (no Tailwind dependency) so they drop into any consumer.
  - `raw/` — raw Figma token JSON pulled via the Figma MCP.
  - `scripts/generate-tokens.mjs` — regenerates the token files from `raw/`. Re-run to refresh, then mirror outputs to `client/public/downloads/`.
  - `index.ts` — package entry: re-exports tokens + components and imports `tokens.css`.
- **Docs site:** `client/src/pages/docs/` (Overview, Colors, Typography, Surfaces, SpacingRadius, Logos, Components, Downloads), shell in `client/src/components/docs/`.
- **Downloadable artifacts:** `client/public/downloads/` (token files + `logos/` SVGs) — served as static files for consumers to grab.
- **Logos:** `client/src/assets/logos/` (SVGs exported from Figma).

## Token conventions

- Semantic naming over raw hex: reference semantic tokens (e.g. `color.semantic.brand`, `--ms-color-success`) in product code; primitive scales (21 families × steps) sit underneath.
- Intent → family: brand=Purple (#5d51ae), success=Green, warning=Yellow, danger=Red, info=Blue. `-subtle` = step 95.
- Typography: Gilroy ExtraBold (800) headings, Proxima Nova body/labels. Some scale steps are inferred (marked in generator). Fonts fall back to Poppins/Inter.
- Spacing (4px grid) and radius (card = xl = 16px) are DS conventions, not Figma variables.
- Light mode first; structure is ready for a dark theme later.

## Tailwind integration

`tailwind.config.ts` exposes `ms` semantic colors (`bg-ms-surface`, `text-ms-text`, `ms-brand`, intents) and `font-ms-heading`/`font-ms-body`, all backed by the `--ms-*` CSS variables, for use in the docs site.

## Forbidden / careful changes

- Never edit `package.json` directly (use the packager tools).
- Don't modify the Vite setup (`server/vite.ts`, `vite.config.ts`) or `drizzle.config.ts` unless necessary.

## User preferences

- Wants a portable, self-contained design-system folder (NOT a pnpm monorepo, which fights Replit) plus downloadable token/component files.
