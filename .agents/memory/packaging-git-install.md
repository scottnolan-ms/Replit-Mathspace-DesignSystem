---
name: Packaging the DS as a GitHub-installable package
description: How this repo doubles as @mathspace/design-system and the JSX-runtime gotcha when bundling React components.
---

# Distributing the design system

This repo is BOTH the docs/preview app AND the consumable `@mathspace/design-system` package (single repo, root `package.json`). Consumers install via `pnpm add github:org/repo`.

- The package builds with **tsup** → `dist-pkg/` (NOT `dist/` — that's the app's own server build, `start` runs `node dist/index.cjs`). `dist-pkg` is committed (`.gitignore` only ignores exact `dist`). Exports: `.` (components+tokens), `./tokens`, `./styles.css` (bundled component+token css), `./tokens.css` (tokens only). react/react-dom are `peerDependencies` and externalized in the build.

**JSX runtime gotcha (caused a consumer-breaking bug):** by default tsup/esbuild emit the *classic* JSX runtime (`React.createElement`) with NO `import React`. The Vite docs app hides this because its JSX transform injects React, so it builds and renders fine here — but the shipped `dist-pkg/index.js` then throws `React is not defined` in any consumer. **Fix:** set `esbuildOptions(o => { o.jsx = "automatic" })` in `tsup.config.ts` so the bundle imports `react/jsx-runtime`.

**Why:** "works in our app" ≠ "works when imported elsewhere" for a React component library. The app's bundler masks missing React imports.

**How to apply:** after any package-build change, smoke-test the OUTPUT as a consumer would — `renderToStaticMarkup(h(Button,...))` against `dist-pkg/index.js` — not just the docs site. Note `forwardRef` components (Button etc.) are objects, not callable functions, so call them through `createElement`, not directly.

**WIP tradeoff (documented in README):** because the package shares the repo with the docs app, a git install drags in the app's full dependency graph. Harmless (React stays a single peer) but heavy; the clean fix is npm publish / extracting to its own repo once the API stabilises.
