---
name: Figma MCP SVG export artifacts
description: SVGs exported via the Figma MCP downloadAssets tool ship with editor-frame junk that must be stripped before use.
---

# Figma MCP SVG exports include frame artifacts

When exporting a node/component as SVG through the Figma MCP (`mcpFigma_downloadAssets`, `defaultFormat: "svg"`), the returned SVG often contains two non-content artifacts that ruin it as a production asset:

- A **full-canvas background rect** matching the svg width/height, e.g. `<rect width="400" height="286" fill="#D8D8D8"/>` — makes the asset opaque/grey instead of transparent.
- A **dashed guide/selection rect**, e.g. `<rect ... stroke="#9747FF" stroke-dasharray="10 5"/>` — the purple Figma guide outline.

**Why:** these come from the Figma frame/editor chrome, not the artwork. They render visibly (grey box + dashed border) in previews and in any consumer that uses the file.

**How to apply:** after exporting, strip both before saving. A reliable line/tag removal:
```
perl -0pi -e 's/<rect[^>]*fill="#D8D8D8"\/>\s*//g; s/<rect[^>]*stroke-dasharray="[^"]*"[^>]*\/>\s*//g' file.svg
```
Then re-verify with `grep -l "D8D8D8\|stroke-dasharray"` (should be empty). Validate any newly exported brand SVGs the same way.
