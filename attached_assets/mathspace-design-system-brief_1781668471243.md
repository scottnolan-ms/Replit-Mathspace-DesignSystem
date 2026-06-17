# Brief: Mathspace Design System (source of truth)

## Purpose
Build a standalone, referenceable **design-system package** for Mathspace — the single
source of truth for design tokens and a small set of UI primitives. Other projects
(the Teacher Agent, future apps) consume it instead of re-pulling from Figma each time.
This project does **not** contain product features; it only ships tokens + primitives +
documentation.

## Why this exists
Pulling design data live from Figma per-session is slow and fragile. We want the DS
captured **in code once**, versioned, and imported everywhere.

## Source of truth (Figma)
- **DS2 — Mathspace — 2025**, file key `necw5Yysi70I8c7wbm3bmv`. Relevant pages/nodes:
  - Colours → `node-id=0-1`
  - Typography → `node-id=8-399`
  - Icons → `node-id=59-2031`
  - Components → `node-id=136-8889`
  - Content components (chips — reusable content/language/icons) → `node-id=2729-65851`
- **Student Dashboard** (delight/inspiration reference, not tokens), file key
  `XyCDphHXFKgTBKDsbgqhLa`, `node-id=6158-99891`. Delight cues to echo: mascot character,
  streak/points gamification, gradient hero cards, playful rounded badges.

## ⚠️ Figma access gotcha (important — saves hours)
The connected Figma MCP is the **Dev Mode** server. It reads a node by ID **only if that
file is the active/open file in the Figma desktop app**; otherwise every call fails with
*"You currently have nothing selected."*
- **To pull manually:** open DS2 in the Figma **desktop app**, **select** the target
  layer (e.g. the Colours frame), then ask the agent to read it. Repeat per page.
- **To automate later:** use Figma's **Variables REST API** with a personal access token
  (store as a project secret) and a small script that regenerates the tokens file by file
  key — pulls all pages by ID in one go, no desktop babysitting. Set this up only once
  DS2's variables stabilise (it's WIP today).
- Account that has access: `snolan@mathspace.com.au` (Mathspace pro team).

## Token architecture
- Export tokens in **two formats from one source**: CSS custom properties
  (`--ms-color-...`) and TypeScript constants. Categories: **color, typography
  (family/size/weight/line-height), spacing, radius, shadow**.
- Semantic naming over raw hex (e.g. `color.bg.surface`, `color.text.muted`,
  `color.intent.success`), with primitive scales underneath.
- Light mode first; structure tokens so dark mode can be added as a theme later.

### v0 seed palette (extracted approximations — REPLACE with official DS variables once pulled)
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

## Component kit (grow lazily)
Only build a primitive when a second consumer needs it. Start with: **Chip, Badge,
Button, Card, Toast**. Each built purely from tokens, documented with a live preview.
Don't pre-build the whole library.

## Design constraints (carry into every consumer)
- **Primary desktop viewport: 1280×720** — schools run Chromebooks; design to this first,
  not 1920×1080.
- **Mobile is a first-class priority**, not a scaled-down afterthought.
- Personality: clean and trustworthy, with room for the playful/delightful student-side
  cues where appropriate.

## Suggested stack
React + TypeScript + Tailwind (or CSS variables), in a **pnpm monorepo** so the package
can be imported by other apps directly and later graduate into production with no rework.

## Maintenance model
- **Now:** hand-synced — pull from Figma, write the tokens file, re-pull when the DS
  changes meaningfully.
- **Later (DS2 stable):** automated REST API sync script regenerates tokens on demand.

## First milestones
1. Scaffold the package (tokens module exporting CSS vars + TS constants), seeded with the
   v0 palette above.
2. Pull **Colours + Typography** from DS2 (desktop-select method) and replace the seed
   values.
3. Add a docs/preview page rendering every token.
4. Build the first 2–3 primitives (Chip, Badge, Card) from tokens.
5. (Later) Pull Icons + Components + Content chips; wire REST API auto-sync.
