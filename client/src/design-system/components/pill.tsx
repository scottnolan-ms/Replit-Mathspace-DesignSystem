import type { HTMLAttributes, ReactNode } from "react";

export type PillIntent = "brand" | "muted" | "success" | "danger" | "outline";

export interface PillProps extends HTMLAttributes<HTMLSpanElement> {
  intent?: PillIntent;
  icon?: ReactNode;
}

/** Question Number Pill — a DS component (Gilroy ExtraBold, full-rounded). */
export function Pill({ intent = "brand", icon, className = "", children, ...props }: PillProps) {
  const intentClass = intent === "brand" ? "" : `ms-pill--${intent}`;
  return (
    <span className={`ms-pill ${intentClass} ${className}`.trim()} {...props}>
      {icon}
      {children}
    </span>
  );
}
