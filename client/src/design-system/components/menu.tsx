import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode } from "react";

export interface MenuProps extends HTMLAttributes<HTMLDivElement> {}

export function Menu({ className = "", children, ...props }: MenuProps) {
  return (
    <div role="menu" className={`ms-menu ${className}`.trim()} {...props}>
      {children}
    </div>
  );
}

export interface MenuItemProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  leadingIcon?: ReactNode;
  trailingIcon?: ReactNode;
  active?: boolean;
}

export function MenuItem({ leadingIcon, trailingIcon, active, className = "", children, ...props }: MenuItemProps) {
  return (
    <button role="menuitem" type="button" className={`ms-menu-item ${className}`.trim()} data-active={active ? "true" : undefined} {...props}>
      {leadingIcon}
      <span style={{ flex: 1 }}>{children}</span>
      {trailingIcon}
    </button>
  );
}
