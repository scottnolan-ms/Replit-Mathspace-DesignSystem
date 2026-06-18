# @mathspace/design-system

The **single source of truth** for Mathspace design tokens and UI primitives, generated
from Figma **DS2 — Mathspace — 2025**. Consume it from any Replit/React project to get
consistent colours, typography, spacing, and components.

This repo is also a live **docs/preview site** (run `npm run dev`) that renders every token
and component.

---

## Installing in another project (GitHub + Git)

While the design system is WIP, the recommended distribution is **install straight from
GitHub** — no package registry needed, and it ships both tokens and components.

```bash
# pnpm (recommended)
pnpm add github:YOUR-ORG/mathspace-design-system

# pin to a branch or commit for reproducible installs
pnpm add github:YOUR-ORG/mathspace-design-system#main
pnpm add github:YOUR-ORG/mathspace-design-system#<commit-sha>
```

> Replace `YOUR-ORG/mathspace-design-system` with the actual GitHub repo path once this
> project is pushed.

`react` and `react-dom` are **peer dependencies** (v18 or v19) — the consumer provides
them, so React is never duplicated.

---

## Using it

### 1. Load the stylesheet once (required)

The components are built purely from CSS custom properties (`--ms-*`), so you must import
the stylesheet once at your app root:

```ts
// components + tokens (everything)
import "@mathspace/design-system/styles.css";

// …or tokens only (CSS variables, no component styles)
import "@mathspace/design-system/tokens.css";
```

### 2. Use components

```tsx
import { Button, Chip, Icon } from "@mathspace/design-system";

export function Example() {
  return (
    <div>
      <Button variant="primary" leadingIcon={<Icon name="add" />}>Add</Button>
      <Chip intent="success" leadingIcon={<Icon name="check" fill />}>Mastered</Chip>
    </div>
  );
}
```

Icons are Google **Material Symbols (Rounded)**. Add the font once in the consumer's
`index.html` `<head>`:

```html
<link rel="stylesheet"
  href="https://fonts.googleapis.com/css2?family=Material+Symbols+Rounded:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200" />
```

### 3. Use tokens in TypeScript/JS

```ts
import { tokens, color, spacing, radius } from "@mathspace/design-system/tokens";

const brand = color.semantic.brand; // typed token constant
```

---

## Updating after the design system changes

**On the design-system side:**

```bash
npm run build:pkg     # rebuilds dist-pkg/ from source
git add -A && git commit -m "Update tokens/components"
git push              # via GitHub Desktop or CLI
```

(A `prepare` script also rebuilds automatically on install, so the consumer always gets a
fresh build matching the commit it installs.)

**On the consumer side:**

```bash
pnpm update @mathspace/design-system   # pull latest from the pinned ref
```

---

## What ships

The published package (`files` allowlist) contains only `dist-pkg/`:

- `dist-pkg/index.js` + `index.d.ts` — components + token constants (ESM, typed)
- `dist-pkg/index.css` — bundled component + token styles
- `dist-pkg/tokens.js` + `tokens.d.ts` — token constants only
- `dist-pkg/tokens.css` — CSS variables only

The docs site, Express server, and build tooling stay in the repo but are **not** part of
the consumable surface.

---

## Roadmap: graduating to npm

Once the token/component API stabilises, publish a versioned package so consumers opt into
upgrades explicitly:

```bash
npm publish --access public   # publishes @mathspace/design-system
# consumer:
pnpm add @mathspace/design-system@^1
```

> **WIP caveat:** because this repo is also the docs app, a GitHub install currently pulls
> the docs app's dependencies alongside the package. That's harmless (React stays a single
> peer copy) but heavier than necessary. Graduating to a clean npm package — or extracting
> the package into its own repo — removes that overhead.
