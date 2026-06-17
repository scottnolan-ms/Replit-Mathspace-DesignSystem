import type { HTMLAttributes, ReactNode } from "react";

export type BadgeIntent = "neutral" | "brand" | "success" | "warning" | "danger" | "info";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  intent?: BadgeIntent;
  solid?: boolean;
  leadingIcon?: ReactNode;
}

export function Badge({
  intent = "neutral",
  solid = false,
  leadingIcon,
  className = "",
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={`ms-badge ms-badge--${intent} ${solid ? "ms-badge--solid" : ""} ${className}`.trim()}
      {...props}
    >
      {leadingIcon}
      {children}
    </span>
  );
}
