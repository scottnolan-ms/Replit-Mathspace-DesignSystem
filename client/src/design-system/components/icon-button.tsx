import { forwardRef } from "react";
import type { ButtonHTMLAttributes, ReactNode } from "react";

export type IconButtonVariant = "ghost" | "primary" | "outline";

export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: IconButtonVariant;
  icon: ReactNode;
  "aria-label": string;
}

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  ({ variant = "ghost", icon, className = "", ...props }, ref) => (
    <button ref={ref} className={`ms-icon-btn ms-icon-btn--${variant} ${className}`.trim()} {...props}>
      {icon}
    </button>
  ),
);
IconButton.displayName = "IconButton";
