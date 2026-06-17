---
name: Icon system (Material Symbols)
description: How icons work in the Mathspace DS and the sizing/color gotcha when mixing them into components.
---

# Icon system — Material Symbols (Rounded)

The DS icon set is Google **Material Symbols — Rounded**, weight 400, optical size 24, FILL off by default. The `Icon` component renders a `<span class="material-symbols-rounded ms-icon">` (a text glyph), NOT an `<svg>`, and drives the axes via inline `font-variation-settings`. FILL is turned on only for selected/complete states. Bespoke Mathspace glyphs (Coin, Milo, mastery/topic statuses) are separate SVG assets, out of scope for the font set.

**Sizing gotcha:** a Material Symbol's size is `font-size`, not `width/height`. Any component CSS that styles icons must target BOTH shapes and set font-size, e.g. `.ms-btn :where(svg, .ms-icon) { width:24px; height:24px; font-size:24px; }`. A selector that only matches `:where(svg)` silently fails to size/colour the glyph span.

**Why `Icon` size is optional (no inline default):** if `Icon` always wrote an inline `font-size`, it would override every component's CSS default (inline beats class). So `size` is omitted by default; the host component CSS (button/chip/input/menu/pill) sets the size, base `.material-symbols-rounded { font-size:24px }` is the standalone fallback, and passing `size` is an explicit per-call override.

**How to apply:** when adding a new component that hosts icons, add a `.ms-X :where(svg, .ms-icon)` rule with width+height+font-size. Don't pass explicit `size` in docs demos unless intentionally overriding — let the component default show.

**Accessibility:** `Icon` defaults `aria-hidden="true"` (decorative). It spreads `...rest` after the hardcoded attr, so a caller can pass `aria-hidden={false}` + `aria-label` to expose a meaningful standalone icon.
