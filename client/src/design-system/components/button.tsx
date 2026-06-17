import { forwardRef } from "react";
import type { ButtonHTMLAttributes, ReactNode } from "react";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  leadingIcon?: ReactNode;
  trailingIcon?: ReactNode;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", size = "md", leadingIcon, trailingIcon, className = "", children, ...props }, ref) => (
    <button
      ref={ref}
      className={`ms-btn ms-btn--${variant} ms-btn--${size} ${className}`.trim()}
      {...props}
    >
      {leadingIcon}
      {children != null && children !== false && <span className="ms-btn__label">{children}</span>}
      {trailingIcon}
    </button>
  ),
);
Button.displayName = "Button";
