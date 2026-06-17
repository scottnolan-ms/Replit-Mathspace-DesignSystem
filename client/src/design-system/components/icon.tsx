import type { CSSProperties, HTMLAttributes } from "react";

export interface IconProps extends Omit<HTMLAttributes<HTMLSpanElement>, "children"> {
  /** Material Symbols (Rounded) glyph name, e.g. "search", "check", "home". */
  name: string;
  /** Fill axis — off by default, turn on for selected / complete / active states. */
  fill?: boolean;
  /** Weight axis (100–700). DS default is 400. */
  weight?: number;
  /** Grade axis (-50–200). */
  grade?: number;
  /** Optical size axis (20–48). DS default is 24. */
  opticalSize?: number;
  /** Rendered glyph size in px. When omitted, the host component's CSS sets it
   *  (button/chip/input/etc. each define their own); standalone falls back to 24. */
  size?: number;
}

/**
 * Icon — Google Material Symbols (Rounded). The Mathspace icon set is built on
 * Material Symbols (Rounded, weight 400, optical size 24, fill off by default;
 * fill on where relevant e.g. selected or complete). Bespoke Mathspace glyphs
 * (Coin, Milo, mastery/topic statuses, etc.) live as separate SVG assets.
 */
export function Icon({
  name,
  fill = false,
  weight = 400,
  grade = 0,
  opticalSize = 24,
  size,
  className = "",
  style,
  ...rest
}: IconProps) {
  const vars: CSSProperties = {
    fontVariationSettings: `'FILL' ${fill ? 1 : 0}, 'wght' ${weight}, 'GRAD' ${grade}, 'opsz' ${opticalSize}`,
    ...(size !== undefined ? { fontSize: size } : {}),
    ...style,
  };
  return (
    <span className={`material-symbols-rounded ms-icon ${className}`.trim()} aria-hidden="true" style={vars} {...rest}>
      {name}
    </span>
  );
}
