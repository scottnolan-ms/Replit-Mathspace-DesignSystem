/**
 * Mathspace Design System — token generator.
 *
 * Reads the OFFICIAL Figma variable exports (DTCG `.tokens.json`) pulled from
 * DS2 — Mathspace — 2025 (file key necw5Yysi70I8c7wbm3bmv) and emits the
 * canonical token artifacts:
 *   - tokens.json  (machine-readable: primitives, system, roles, type, shape, components)
 *   - tokens.css   (CSS custom properties, --ms-* )
 *   - tokens.ts    (typed TypeScript constants)
 *
 * Re-run after re-exporting Figma variables:  node generate-tokens.mjs
 *
 * Source files live in ../raw/figma/*.tokens.json. The colour System collection
 * exports RESOLVED hex (no aliases), so we build a hex -> primitive reverse map
 * from the Reference collection to label each semantic token with its scale name
 * (e.g. brand -> "Purple 50").
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const figmaDir = path.resolve(__dirname, "../raw/figma");
const outDir = path.resolve(__dirname, "../tokens");
const publicDir = path.resolve(__dirname, "../../../public/downloads");

const readJSON = (f) => JSON.parse(fs.readFileSync(path.join(figmaDir, f), "utf8"));
const slug = (s) =>
  String(s)
    .toLowerCase()
    .replace(/\([^)]*\)/g, "")
    .replace(/\+/g, "-")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

/* Walk a DTCG tree, calling fn(pathArray, token) for every leaf ($value present). */
function walkTokens(node, fn, trail = []) {
  for (const [k, v] of Object.entries(node)) {
    if (k.startsWith("$")) continue;
    if (v && typeof v === "object" && v.$value !== undefined) {
      fn([...trail, k], v);
    } else if (v && typeof v === "object") {
      walkTokens(v, fn, [...trail, k]);
    }
  }
}

const hexOf = (token) => {
  const val = token.$value;
  if (val && typeof val === "object" && val.hex) return String(val.hex).toLowerCase();
  if (typeof val === "string" && /^#/.test(val)) return val.toLowerCase();
  return undefined;
};

/* -------------------------------------------------------------------------- */
/* 1. REFERENCE PRIMITIVES + hex -> name reverse map                          */
/* -------------------------------------------------------------------------- */
const reference = readJSON("reference.tokens.json");
const primitives = {}; // family -> { step: hex }
const alpha = {}; // family -> { name: rgba }
const refIndex = {}; // hex -> "Purple 50"

const toRgba = (comp, a) => {
  const [r, g, b] = comp.map((c) => Math.round(c * 255));
  return `rgba(${r}, ${g}, ${b}, ${+a.toFixed(3)})`;
};

walkTokens(reference, (p, token) => {
  const leaf = p[p.length - 1]; // "Purple 50", "Neutral 00 - Black", "Alpha-25"
  const isAlpha = p.some((seg) => /^alpha/i.test(seg)) || /^alpha/i.test(leaf);
  const hex = hexOf(token);
  if (isAlpha) {
    // family = the scale group two levels up (e.g. Purple (Primary) / Alpha / Alpha-25)
    const famSeg = p.find((seg) => !/^alpha/i.test(seg)) || "neutral";
    const fam = slug(famSeg.replace(/primary/i, "")) || "neutral";
    const val = token.$value;
    const rgba =
      val && typeof val === "object" && Array.isArray(val.components)
        ? toRgba(val.components, val.alpha ?? 1)
        : hex;
    alpha[fam] = alpha[fam] || {};
    alpha[fam][slug(leaf)] = rgba;
    return;
  }
  if (!hex) return;
  // family = first word of leaf; step = remainder (minus " - Black/White")
  const clean = leaf.replace(/\s*-\s*(black|white)\s*$/i, "");
  const m = clean.match(/^(\S+)\s+(.+)$/);
  if (!m) return;
  const family = slug(m[1]);
  const step = slug(m[2]);
  primitives[family] = primitives[family] || {};
  primitives[family][step] = hex;
  refIndex[hex] = leaf; // human-readable reference name
});

/* -------------------------------------------------------------------------- */
/* 2. SYSTEM: foundational tokens + M3 role sets per family                   */
/* -------------------------------------------------------------------------- */
const systemRaw = readJSON("system.tokens.json");
const refOf = (hex) => (hex ? refIndex[hex] : undefined);

// Foundational "System" group (background / outline / surface ramp).
const system = {};
if (systemRaw.System) {
  walkTokens(systemRaw.System, (p, token) => {
    const hex = hexOf(token);
    if (!hex) return;
    const name = slug(p.join("-").replace(/varient/i, "variant"));
    system[name] = { hex, ref: refOf(hex) };
  });
}

// Role slug from an M3 key like "Primary Container On" -> "container-on".
const roleSlug = (key) => {
  const r = key.replace(/^Primary\s*/i, "").trim();
  return r === "" ? "base" : slug(r);
};

// Every non-System group is a colour family carrying the 9 M3 role slots.
const roles = {}; // familySlug -> { roleSlug: { hex, ref } }
for (const [groupName, group] of Object.entries(systemRaw)) {
  if (groupName.startsWith("$") || groupName === "System") continue;
  const fam = slug(groupName);
  roles[fam] = {};
  walkTokens(group, (p, token) => {
    const hex = hexOf(token);
    if (!hex) return;
    roles[fam][roleSlug(p[p.length - 1])] = { hex, ref: refOf(hex) };
  });
}

/* -------------------------------------------------------------------------- */
/* 3. BACKWARD-COMPATIBLE SEMANTIC LAYER (docs chrome + Tailwind depend on it) */
/* -------------------------------------------------------------------------- */
const sysHex = (name, fallback) => system[name]?.hex ?? fallback;
const role = (fam, r) => roles[fam]?.[r]?.hex;

const semantic = {
  bg: sysHex("background", "#ffffff"),
  "surface-lower": sysHex("surface-surface-container-lower", "#ffffff"),
  "surface-low": sysHex("surface-surface-container-low", "#f9fafa"),
  surface: sysHex("surface-surface-container", "#f4f5f5"),
  "surface-high": sysHex("surface-surface-container-high", "#eff0f0"),
  "surface-highest": sysHex("surface-surface-container-highest", "#ebecec"),
  text: sysHex("surface-surface-on", "#32323c"),
  "text-muted": sysHex("surface-surface-variant-on", "#5a5a68"),
  "text-faint": sysHex("outline-outline", "#93939c"),
  "text-on-primary": "#ffffff",
  border: sysHex("outline-outline-variant", "#dfdfe5"),
  "border-subtle": sysHex("surface-surface-container-highest", "#ebecec"),
};

// brand + intents -> mapped to M3 role families.
const intentFamily = { brand: "primary", success: "green", warning: "yellow", danger: "red", info: "blue" };
for (const [intent, fam] of Object.entries(intentFamily)) {
  semantic[intent] = role(fam, "base");
  semantic[`${intent}-on`] = role(fam, "on");
  semantic[`${intent}-container`] = role(fam, "container");
  semantic[`${intent}-container-on`] = role(fam, "container-on");
  semantic[`${intent}-subtle`] = role(fam, "container-light") ?? role(fam, "container");
}

/* -------------------------------------------------------------------------- */
/* 4. TYPOGRAPHY (from Typography/Desktop)                                    */
/* -------------------------------------------------------------------------- */
const typoRaw = readJSON("typography.desktop.tokens.json");
const fontFamily = {
  display: '"Gilroy", "Poppins", system-ui, sans-serif',
  plain: '"Proxima Nova", "Inter", system-ui, sans-serif',
};
const weightMap = { regular: 400, semibold: 600, extrabold: 800, strong: 600 };

// Pull a numeric value at a dotted path in the typography tree.
const tnum = (group, name, key) => {
  const v = typoRaw?.[group]?.[name]?.[key]?.$value;
  return typeof v === "number" ? v : undefined;
};

const headingNames = [
  ["heading-xl", "Heading Extra Large"],
  ["heading-l", "Heading Large"],
  ["heading-m", "Heading Medium"],
  ["heading-s", "Heading Small"],
  ["heading-xs", "Heading Extra Small"],
  ["heading-2xs", "Heading Double X Small"],
];
const bodyNames = [
  ["body-xl", "Body Extra Large"],
  ["body-l", "Body Large"],
  ["body", "Body"],
  ["body-s", "Body Small"],
  ["body-xs", "Body Extra Small"],
];

const scale = {};
for (const [name, src] of headingNames) {
  scale[name] = {
    group: "heading",
    family: "display",
    size: tnum("Headings", src, "Size"),
    line: tnum("Headings", src, "Line Height"),
    tracking: tnum("Headings", src, "Tracking") ?? 0,
    weight: 800,
  };
}
for (const [name, src] of bodyNames) {
  scale[name] = {
    group: "body",
    family: "plain",
    size: tnum("Body", src, "Size"),
    line: tnum("Body", src, "Line Height"),
    tracking: tnum("Body", src, "Tracking") ?? 0,
    weight: 400,
  };
}
const typography = {
  family: { ...fontFamily, heading: fontFamily.display, body: fontFamily.plain },
  weight: { regular: 400, strong: 600, extrabold: 800 },
  scale,
};

/* -------------------------------------------------------------------------- */
/* 5. SHAPE (corner radius + spacing scale)                                   */
/* -------------------------------------------------------------------------- */
const shapeRaw = readJSON("shape.tokens.json");
const spacePx = {}; // "8" -> 8
if (shapeRaw.Spacing) {
  walkTokens(shapeRaw.Spacing, (p, token) => {
    if (typeof token.$value === "number") {
      const m = p[p.length - 1].match(/(\d+)\s*$/); // trailing px in the name
      if (m) spacePx[m[1]] = token.$value;
    }
  });
}
// Resolve corner radii (values may alias {Spacing.X}; map to px).
const cornerAlias = {};
if (shapeRaw.Corner) {
  for (const [name, tok] of Object.entries(shapeRaw.Corner)) {
    if (name.startsWith("$")) continue;
    let v = tok.$value;
    if (typeof v === "string") {
      const m = v.match(/(\d+)/g);
      v = m ? +m[m.length - 1] : 0;
    }
    cornerAlias[slug(name)] = v;
  }
}
const corner = {
  none: cornerAlias["none"] ?? 0,
  xs: cornerAlias["extra-small"] ?? 4,
  s: cornerAlias["small"] ?? 8,
  m: cornerAlias["medium"] ?? 12,
  l: cornerAlias["large"] ?? 16,
  xl: cornerAlias["extra-large"] ?? 24,
  full: cornerAlias["full"] ?? 1000,
};
const shape = { corner, space: spacePx };

/* -------------------------------------------------------------------------- */
/* 6. COMPONENT SHAPE (per-component spec tokens)                             */
/* -------------------------------------------------------------------------- */
const compRaw = readJSON("component-shape.default.tokens.json");
const components = {};
for (const [groupName, group] of Object.entries(compRaw)) {
  if (groupName.startsWith("$")) continue;
  const g = slug(groupName);
  components[g] = {};
  walkTokens(group, (p, token) => {
    const key = slug(p[p.length - 1].replace(/^Btn-|^Chip\s*-?|^Input-|^Pill-/i, ""));
    components[g][key || slug(p[p.length - 1])] = token.$value;
  });
}

/* -------------------------------------------------------------------------- */
/* 7. SHADOW (elevation not in these exports; DS convention fallback)         */
/* -------------------------------------------------------------------------- */
const shadow = {
  1: "0px 2px 4px 0px rgba(62, 62, 76, 0.16)",
  2: "0px 8px 20px 0px rgba(62, 62, 76, 0.20)",
  3: "0px 16px 40px 0px rgba(62, 62, 76, 0.24)",
};

/* -------------------------------------------------------------------------- */
/* LEGACY ALIASES (kept so nothing downstream breaks silently)               */
/* -------------------------------------------------------------------------- */
const radius = {
  none: corner.none, xs: corner.xs, s: corner.s, m: corner.m, l: corner.l, xl: corner.xl, full: corner.full,
  // legacy names used by older code
  sm: corner.xs, md: corner.s, lg: corner.m, "2xl": corner.xl,
};
const spacing = { ...spacePx };

/* -------------------------------------------------------------------------- */
/* ASSEMBLE + WRITE                                                          */
/* -------------------------------------------------------------------------- */
const tokens = {
  color: { primitive: primitives, alpha, system, roles, semantic, refIndex },
  typography,
  shape,
  components,
  spacing,
  radius,
  shadow,
};

fs.mkdirSync(outDir, { recursive: true });
fs.mkdirSync(publicDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "tokens.json"), JSON.stringify(tokens, null, 2));

// ---- tokens.css ----
const css = [
  "/* Mathspace Design System — generated tokens. Do not edit by hand. */",
  "/* Source: Figma DS2 — Mathspace — 2025. Run generate-tokens.mjs to refresh. */",
  ":root {",
  "  /* ---- primitive colour scales ---- */",
];
for (const [family, steps] of Object.entries(primitives))
  for (const [step, hex] of Object.entries(steps)) css.push(`  --ms-${family}-${step}: ${hex};`);
css.push("  /* ---- primitive alpha ---- */");
for (const [family, vals] of Object.entries(alpha))
  for (const [name, rgba] of Object.entries(vals)) css.push(`  --ms-${family}-${name}: ${rgba};`);
css.push("  /* ---- system foundations ---- */");
for (const [name, t] of Object.entries(system)) css.push(`  --ms-sys-${name}: ${t.hex};`);
css.push("  /* ---- M3 role sets ---- */");
for (const [fam, set] of Object.entries(roles))
  for (const [r, t] of Object.entries(set)) css.push(`  --ms-${fam}-${r}: ${t.hex};`);
css.push("  /* ---- semantic (intent) colours ---- */");
for (const [name, hex] of Object.entries(semantic)) if (hex) css.push(`  --ms-color-${name}: ${hex};`);
css.push("  /* ---- typography ---- */");
css.push(`  --ms-font-display: ${fontFamily.display};`);
css.push(`  --ms-font-plain: ${fontFamily.plain};`);
css.push(`  --ms-font-heading: ${fontFamily.display};`);
css.push(`  --ms-font-body: ${fontFamily.plain};`);
for (const [name, t] of Object.entries(scale)) {
  if (t.size) css.push(`  --ms-text-${name}-size: ${t.size}px;`);
  if (t.line) css.push(`  --ms-text-${name}-line: ${t.line}px;`);
  css.push(`  --ms-text-${name}-weight: ${t.weight};`);
}
css.push("  /* ---- shape: corner radius ---- */");
for (const [k, v] of Object.entries(corner)) css.push(`  --ms-radius-${k}: ${v >= 1000 ? "9999px" : v + "px"};`);
for (const [k, v] of Object.entries({ sm: corner.xs, md: corner.s, lg: corner.m, "2xl": corner.xl }))
  css.push(`  --ms-radius-${k}: ${v}px;`); // legacy aliases
css.push("  /* ---- shape: spacing scale ---- */");
for (const [k, v] of Object.entries(spacePx)) css.push(`  --ms-space-${k}: ${v}px;`);
css.push("  /* ---- component shape specs ---- */");
for (const [g, set] of Object.entries(components))
  for (const [k, v] of Object.entries(set))
    if (typeof v === "number") css.push(`  --ms-comp-${g}-${k}: ${v}px;`);
css.push("  /* ---- elevation ---- */");
for (const [k, v] of Object.entries(shadow)) css.push(`  --ms-shadow-${k}: ${v};`);
css.push("}");
fs.writeFileSync(path.join(outDir, "tokens.css"), css.join("\n") + "\n");

// ---- tokens.ts ----
fs.writeFileSync(
  path.join(outDir, "tokens.ts"),
  `// Mathspace Design System — generated tokens. Do not edit by hand.
// Source: Figma DS2 — Mathspace — 2025. Run generate-tokens.mjs to refresh.
export const tokens = ${JSON.stringify(tokens, null, 2)} as const;

export type Tokens = typeof tokens;
export const color = tokens.color;
export const typography = tokens.typography;
export const shape = tokens.shape;
export const components = tokens.components;
export const spacing = tokens.spacing;
export const radius = tokens.radius;
export const shadow = tokens.shadow;
export default tokens;
`
);

// ---- mirror downloadable artifacts ----
for (const f of ["tokens.json", "tokens.css", "tokens.ts"])
  fs.copyFileSync(path.join(outDir, f), path.join(publicDir, f));

const familyCount = Object.keys(primitives).length;
const swatchCount = Object.values(primitives).reduce((n, s) => n + Object.keys(s).length, 0);
const roleFamilies = Object.keys(roles).length;
console.log(
  `Generated: ${familyCount} primitive families / ${swatchCount} swatches, ` +
    `${roleFamilies} M3 role families, ${Object.keys(system).length} system tokens, ` +
    `${Object.keys(scale).length} type styles, ${Object.keys(components).length} component specs.`
);
