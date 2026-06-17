/**
 * Mathspace Design System — token generator.
 *
 * Reads the raw variable exports pulled from Figma (DS2 — Mathspace — 2025,
 * file key necw5Yysi70I8c7wbm3bmv) and emits the canonical token artifacts:
 *   - tokens.json  (machine-readable, primitives + semantic)
 *   - tokens.css   (CSS custom properties, --ms-* )
 *   - tokens.ts    (typed TypeScript constants)
 *
 * Re-run after re-pulling Figma variables:  node generate-tokens.mjs
 *
 * Maintenance model (see brief): hand-synced today; swap raw/*.json when DS2
 * changes meaningfully. Spacing/radius are DS conventions (not yet Figma vars)
 * and a few heading sizes are inferred from confirmed anchors — both are marked.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rawDir = path.resolve(__dirname, "../raw");
const outDir = path.resolve(__dirname, "../tokens");
const publicDir = path.resolve(__dirname, "../../../public/downloads");

const readRaw = (f) => JSON.parse(fs.readFileSync(path.join(rawDir, f), "utf8"));
const raw = {
  ...readRaw("colours_a.json"),
  ...readRaw("colours_b.json"),
  ...readRaw("surfaces.json"),
};

const isHex = (v) => typeof v === "string" && /^#([0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/.test(v);
const slug = (s) =>
  s
    .toLowerCase()
    .replace(/\([^)]*\)/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

/* -------------------------------------------------------------------------- */
/* 1. PRIMITIVE COLOR SCALES                                                  */
/* -------------------------------------------------------------------------- */
// Source keys look like "Secondary/Red/Red 40", "Purple (Primary)/Purple 50",
// "Neutral/Neutral 10", "Tertiary/Mint/Mint Vivid", "Neutral/Neutral 00 - Black".
const primitives = {};
for (const [key, value] of Object.entries(raw)) {
  if (!isHex(value)) continue;
  const parts = key.split("/");
  const leaf = parts[parts.length - 1]; // e.g. "Red 40", "Purple Vivid", "Neutral 00 - Black"
  const m = leaf.match(/^(.+?)\s+(.+)$/);
  if (!m) continue;
  let family = slug(m[1]);
  let step = slug(m[2].replace(/\s*-\s*(black|white)$/i, "")); // "00", "100", "vivid", "neon"
  // Only keep keys whose first token names a scale family (skip role tokens like "Primary").
  if (/^(primary|surface|background|alpha)$/.test(family)) continue;
  primitives[family] = primitives[family] || {};
  primitives[family][step] = value.toLowerCase();
}

/* -------------------------------------------------------------------------- */
/* 2. SEMANTIC COLOR TOKENS                                                   */
/* -------------------------------------------------------------------------- */
const pick = (k) => (isHex(raw[k]) ? raw[k].toLowerCase() : undefined);

// Map intent roles -> Figma colour family used for that role.
const intentFamily = {
  brand: "Primary",
  success: "Green",
  warning: "Yellow",
  danger: "Red",
  info: "Blue",
};
const roleSet = (family) => ({
  base: pick(`${family}/Primary`),
  on: pick(`${family}/Primary On`),
  container: pick(`${family}/Primary Container`),
  containerOn: pick(`${family}/Primary Container On`),
});

const semantic = {
  // Surfaces / backgrounds
  bg: pick("System/Background") ?? "#ffffff",
  "surface-lower": pick("System/Surface/Surface Container Lower") ?? "#ffffff",
  "surface-low": pick("System/Surface/Surface Container Low") ?? "#f9fafa",
  surface: pick("System/Surface/Surface Container") ?? "#f4f5f5",
  "surface-high": pick("System/Surface/Surface Container High") ?? "#eff0f0",
  "surface-highest": pick("System/Surface/Surface Container Highest") ?? "#ebecec",
  // Text / content
  text: pick("System/Surface/Surface On") ?? "#32323c",
  "text-muted": pick("System/Surface/Surface Variant On") ?? "#5a5a68",
  "text-faint": primitives.neutral?.["60"] ?? "#767682",
  "text-on-primary": "#ffffff",
  // Lines
  border: primitives.neutral?.["90"] ?? "#dfdfe5",
  "border-subtle": primitives.neutral?.["95"] ?? "#ebecec",
};

// Brand + intents (base / on / container / container-on / subtle)
for (const [role, family] of Object.entries(intentFamily)) {
  const r = roleSet(family);
  semantic[role] = r.base;
  semantic[`${role}-on`] = r.on;
  semantic[`${role}-container`] = r.container;
  semantic[`${role}-container-on`] = r.containerOn;
  // soft tinted background (95 step) for chips/toasts
  const fam = slug(family === "Primary" ? "Purple" : family);
  semantic[`${role}-subtle`] = primitives[fam]?.["95"] ?? r.container;
}

/* -------------------------------------------------------------------------- */
/* 3. TYPOGRAPHY                                                              */
/* -------------------------------------------------------------------------- */
// Confirmed from Figma + imported index.css. Sizes marked (inferred) are
// extrapolated from confirmed anchors on a clean scale until the Typography
// page is pulled exactly.
const typography = {
  family: {
    heading: '"Gilroy", "Poppins", "Proxima Nova", system-ui, sans-serif',
    body: '"Proxima Nova", "Inter", system-ui, sans-serif',
  },
  scale: {
    "heading-xl": { family: "heading", size: 40, line: 48, weight: 800 }, // inferred
    "heading-l": { family: "heading", size: 32, line: 40, weight: 800 }, // inferred
    "heading-m": { family: "heading", size: 28, line: 34, weight: 800 }, // confirmed
    "heading-s": { family: "heading", size: 20, line: 26, weight: 800 }, // inferred
    "heading-xs": { family: "heading", size: 16, line: 20, weight: 800 }, // confirmed
    "body-l": { family: "body", size: 18, line: 26, weight: 400 }, // inferred
    "body-m": { family: "body", size: 16, line: 22, weight: 400 }, // confirmed
    "body-s": { family: "body", size: 14, line: 18, weight: 400 }, // confirmed
    "label-m": { family: "body", size: 14, line: 14, weight: 600 }, // inferred
    "label-s": { family: "body", size: 13, line: 13, weight: 600 }, // inferred
    "label-xs": { family: "body", size: 12, line: 12, weight: 600 }, // confirmed
  },
};

/* -------------------------------------------------------------------------- */
/* 4. SPACING / RADIUS / SHADOW                                              */
/* -------------------------------------------------------------------------- */
// Spacing + radius are DS conventions (not yet Figma variables); 4px base grid.
const spacing = {
  0: 0, 0.5: 2, 1: 4, 2: 8, 3: 12, 4: 16, 5: 20, 6: 24, 8: 32, 10: 40, 12: 48, 16: 64,
};
const radius = { sm: 4, md: 8, lg: 12, xl: 16, "2xl": 24, full: 9999 }; // card = xl (16, from brief)

const parseEffect = (s) => {
  // "Effect(type: DROP_SHADOW, color: ..., offset: (0, 8), radius: 20, spread: 0)"
  const off = s.match(/offset:\s*\(([-\d.]+),\s*([-\d.]+)\)/);
  const rad = s.match(/radius:\s*([-\d.]+)/);
  const spr = s.match(/spread:\s*([-\d.]+)/);
  const x = off ? +off[1] : 0;
  const y = off ? +off[2] : 0;
  const blur = rad ? +rad[1] : 0;
  const spread = spr ? +spr[1] : 0;
  return `${x}px ${y}px ${blur}px ${spread}px rgba(62, 62, 76, 0.25)`;
};
const shadow = {
  1: raw["level-01"] ? parseEffect(raw["level-01"]) : "0px 2px 4px 0px rgba(62, 62, 76, 0.25)",
  2: raw["level-02"] ? parseEffect(raw["level-02"]) : "0px 8px 20px 0px rgba(62, 62, 76, 0.25)",
  3: raw["level-03"] ? parseEffect(raw["level-03"]) : "0px 16px 40px 0px rgba(62, 62, 76, 0.25)",
};

/* -------------------------------------------------------------------------- */
/* ASSEMBLE + WRITE                                                          */
/* -------------------------------------------------------------------------- */
const tokens = { color: { primitive: primitives, semantic }, typography, spacing, radius, shadow };

// ---- tokens.json ----
fs.mkdirSync(outDir, { recursive: true });
fs.mkdirSync(publicDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "tokens.json"), JSON.stringify(tokens, null, 2));

// ---- tokens.css ----
const cssLines = [
  "/* Mathspace Design System — generated tokens. Do not edit by hand. */",
  "/* Source: Figma DS2 — Mathspace — 2025. Run generate-tokens.mjs to refresh. */",
  ":root {",
];
cssLines.push("  /* ---- primitive colours ---- */");
for (const [family, steps] of Object.entries(primitives))
  for (const [step, hex] of Object.entries(steps))
    cssLines.push(`  --ms-${family}-${step}: ${hex};`);
cssLines.push("  /* ---- semantic colours ---- */");
for (const [name, hex] of Object.entries(semantic))
  if (hex) cssLines.push(`  --ms-color-${name}: ${hex};`);
cssLines.push("  /* ---- typography ---- */");
cssLines.push(`  --ms-font-heading: ${typography.family.heading};`);
cssLines.push(`  --ms-font-body: ${typography.family.body};`);
for (const [name, t] of Object.entries(typography.scale)) {
  cssLines.push(`  --ms-text-${name}-size: ${t.size}px;`);
  cssLines.push(`  --ms-text-${name}-line: ${t.line}px;`);
  cssLines.push(`  --ms-text-${name}-weight: ${t.weight};`);
}
cssLines.push("  /* ---- spacing ---- */");
for (const [k, v] of Object.entries(spacing)) cssLines.push(`  --ms-space-${String(k).replace(".", "_")}: ${v}px;`);
cssLines.push("  /* ---- radius ---- */");
for (const [k, v] of Object.entries(radius)) cssLines.push(`  --ms-radius-${k}: ${v === 9999 ? "9999px" : v + "px"};`);
cssLines.push("  /* ---- shadow ---- */");
for (const [k, v] of Object.entries(shadow)) cssLines.push(`  --ms-shadow-${k}: ${v};`);
cssLines.push("}");
fs.writeFileSync(path.join(outDir, "tokens.css"), cssLines.join("\n") + "\n");

// ---- tokens.ts ----
const ts = `// Mathspace Design System — generated tokens. Do not edit by hand.
// Source: Figma DS2 — Mathspace — 2025. Run generate-tokens.mjs to refresh.
export const tokens = ${JSON.stringify(tokens, null, 2)} as const;

export type Tokens = typeof tokens;
export const color = tokens.color;
export const typography = tokens.typography;
export const spacing = tokens.spacing;
export const radius = tokens.radius;
export const shadow = tokens.shadow;
export default tokens;
`;
fs.writeFileSync(path.join(outDir, "tokens.ts"), ts);

// ---- mirror downloadable artifacts ----
for (const f of ["tokens.json", "tokens.css", "tokens.ts"])
  fs.copyFileSync(path.join(outDir, f), path.join(publicDir, f));

const familyCount = Object.keys(primitives).length;
const swatchCount = Object.values(primitives).reduce((n, s) => n + Object.keys(s).length, 0);
console.log(`Generated tokens: ${familyCount} colour families, ${swatchCount} primitive swatches, ${Object.keys(semantic).length} semantic tokens.`);
