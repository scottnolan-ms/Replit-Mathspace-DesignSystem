/**
 * Mathspace Design System — package entry.
 *
 * Single source of truth for design tokens + UI primitives, generated from
 * Figma DS2 — Mathspace — 2025. Consume from other projects by importing the
 * tokens (CSS vars or TS constants) and the primitives.
 *
 *   import { tokens, Button, Chip } from "@/design-system";
 *   import "@/design-system/tokens/tokens.css"; // CSS custom properties
 */
import "./tokens/tokens.css";

export { tokens, color, typography, spacing, radius, shadow } from "./tokens/tokens";
export type { Tokens } from "./tokens/tokens";
export * from "./components";
