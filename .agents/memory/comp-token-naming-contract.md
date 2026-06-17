---
name: Component token naming contract
description: How --ms-comp-* CSS var names must align with the token generator, and why mismatches fail silently.
---

# Component token naming contract

`components/components.css` references `var(--ms-comp-<group>-<key>, <fallback>)` and the names MUST match exactly what `scripts/generate-tokens.mjs` emits into `tokens.css`. A mismatch does not error — the CSS `var()` fallback kicks in, so the component renders but silently ignores the real DS spec.

**Why:** the generator derives `<group>` from the DTCG component-shape file name/key and `<key>` from the nested token path. Earlier the CSS guessed names with extra prefixes (`input-field-input-…`, `drop-down-item-input-drpdwn-…`, `question-number-pill-pill-label-…`) that the generator never emits, so Input/Menu/Pill quietly used fallbacks instead of tokens.

**How to apply:** after touching the generator or component CSS, diff the two sets and ensure every CSS-referenced comp var exists:

```
comm -23 \
  <(grep -oE 'var\(--ms-comp-[a-z0-9-]+' client/src/design-system/components/components.css | sed 's/var(//' | sort -u) \
  <(grep -oE '--ms-comp-[a-z0-9-]+' client/src/design-system/tokens/tokens.css | sort -u)
```

Empty output = good. Anything listed is a CSS var with no backing token (silent fallback).
