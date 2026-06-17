import type { HTMLAttributes, ReactNode } from "react";

export type ChipIntent = "default" | "brand" | "success" | "warning" | "danger" | "info";

export interface ChipProps extends HTMLAttributes<HTMLSpanElement> {
  intent?: ChipIntent;
  leadingIcon?: ReactNode;
  onDismiss?: () => void;
}

export function Chip({
  intent = "default",
  leadingIcon,
  onDismiss,
  onClick,
  className = "",
  children,
  ...props
}: ChipProps) {
  const intentClass = intent === "default" ? "" : `ms-chip--${intent}`;
  return (
    <span
      className={`ms-chip ${intentClass} ${className}`.trim()}
      data-clickable={onClick ? "true" : undefined}
      onClick={onClick}
      {...props}
    >
      {leadingIcon}
      {children != null && children !== false && <span className="ms-chip__label">{children}</span>}
      {onDismiss && (
        <button
          type="button"
          className="ms-chip__dismiss"
          aria-label="Remove"
          onClick={(e) => {
            e.stopPropagation();
            onDismiss();
          }}
        >
          ×
        </button>
      )}
    </span>
  );
}
