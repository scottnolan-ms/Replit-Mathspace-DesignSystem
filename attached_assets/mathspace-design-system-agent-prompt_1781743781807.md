# Prompt for the Design-System project's agent

> Paste everything below into the new Replit project's agent.

---

Build me a **standalone Mathspace Design System** that other Replit projects can install
and reference. This project is NOT a product app — it only ships design **tokens**, a
small set of UI **primitives**, and a **docs/preview** page. Follow best practice for
making it consumable by other projects.

## 1. Make it consumable by other projects (most important)
The whole point is that my other Replit project (a Teacher Agent app) can install this and
use its tokens/components. Set it up so:

- It is a proper installable package with a `package.json`:
  - `"name": "@mathspace/design-system"`, start at `"version": "0.1.0"`.
  - Correct `"exports"` map with separate entry points: the token CSS file, the TS/JS
    token constants, and the React components. Include `"types"` for TypeScript.
  - `"peerDependencies"` for `react` and `react-dom` (don't bundle React).
  - A `"files"` allowlist so only the built output ships.
- Distribution method: **installable from GitHub via Git** (my preferred path while this is
  WIP). So either commit the built `dist/` output, OR add a `"prepare"` script that builds
  on install — whichever is the standard, reliable way for `pnpm add github:...` to work.
  Document the exact install command a consumer runs in the README.
- Also document (briefly) the upgrade path to publishing on npm later, without doing it now.
- Add a clear README explaining: how to install it in another project, how to import tokens
  (both CSS and TS), how to import a component, and how to update after the DS changes.

## 2. Token architecture (the backbone)
- One source of truth that outputs **two formats**: CSS custom properties (`--ms-...`) and
  **TypeScript constants**. Categories: color, typography (family / size / weight /
  line-height), spacing, radius, shadow.
- Use **semantic naming** on top of primitive scales — e.g. `color.bg.surface`,
  `color.text.muted`, `color.intent.success` — not raw hex at call sites.
- Light mode first, but structure tokens so a dark theme can be added later.

### v0 seed palette (use as placeholders — REPLACE with the official Figma values in step 4)
```
teal      #1CB7C8  hover #178A98  subtle #E1F7FA
indigo    #3F4694  subtle #E4E6F4
bg        #FAFAFB  surface #FFFFFF  border #ECECF0
text      #3E3E4C  muted #6F6F82  faint #99A4AF
success   #5BC986  subtle #DEF7E7
warning   #FFCB45  subtle #FFF5DA
danger    #EF5A6F  subtle #FCE3E7
info      #66B1E2  subtle #E2F0FA
praise    #8B5CF6  subtle #EDE9FE
font: Inter   card radius: 16px
```

## 3. Component primitives (grow lazily)
Build only these to start, each purely from tokens: **Chip, Badge, Button, Card, Toast**.
Don't pre-build a whole library. Add a docs/preview page that renders every token and every
component so I can see them live.

## 4. Pull the real values from Figma
Source file: **DS2 — Mathspace — 2025**, file key `necw5Yysi70I8c7wbm3bmv`. Relevant nodes:
- Colours → `node-id=0-1`
- Typography → `node-id=8-399`
- Icons → `node-id=59-2031`
- Components → `node-id=136-8889`
- Content components (chips / reusable language & icons) → `node-id=2729-65851`

Delight/inspiration reference (not tokens): **Student Dashboard**, file key
`XyCDphHXFKgTBKDsbgqhLa`, `node-id=6158-99891` — mascot, streak/points gamification,
gradient hero cards, playful rounded badges.

**⚠️ Figma MCP access gotcha (saves hours):** the connected Figma MCP is the Dev Mode
server. It reads a node by ID **only if that file is the active/open file in the Figma
desktop app**; otherwise every call fails with *"You currently have nothing selected."* To
pull manually, I'll open DS2 in the Figma desktop app and select the target layer, then ask
you to read it (repeat per page). To automate later, use Figma's **Variables REST API** with
a personal access token stored as a project secret — only set this up once the DS variables
stabilise (it's WIP). The account with access is `snolan@mathspace.com.au` (Mathspace pro
team).

Start with the v0 seed palette so the package works immediately; replace with official
Figma values as I select each page.

## 5. Design constraints (bake these into docs and component defaults)
- **Primary desktop viewport: 1280×720** — schools run Chromebooks; design to this first,
  not 1920×1080.
- **Mobile is a first-class priority**, not a scaled-down afterthought.
- Personality: clean and trustworthy, with room for playful/delightful student-side cues.

## 6. Stack
React + TypeScript + Tailwind (or CSS variables). Keep it lightweight and framework-agnostic
where possible so the tokens (CSS) can be used even outside React.

## First milestones
1. Scaffold the installable package (package.json + exports + build) seeded with the v0 palette.
2. Confirm a consumer can install it from GitHub and import both a token and a component.
3. Pull Colours + Typography from DS2 and replace the seed values.
4. Add the docs/preview page.
5. Build Chip, Badge, Card from tokens.
6. (Later) Icons + Components + Content chips; wire REST API auto-sync.
