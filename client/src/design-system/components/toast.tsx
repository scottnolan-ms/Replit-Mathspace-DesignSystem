import type { HTMLAttributes, ReactNode } from "react";

export type ToastIntent = "default" | "success" | "warning" | "danger" | "info";

export interface ToastProps extends HTMLAttributes<HTMLDivElement> {
  intent?: ToastIntent;
  title: string;
  description?: string;
  icon?: ReactNode;
  onClose?: () => void;
}

export function Toast({
  intent = "default",
  title,
  description,
  icon,
  onClose,
  className = "",
  ...props
}: ToastProps) {
  const intentClass = intent === "default" ? "" : `ms-toast--${intent}`;
  return (
    <div role="status" className={`ms-toast ${intentClass} ${className}`.trim()} {...props}>
      {icon && <span className="ms-toast__icon">{icon}</span>}
      <div className="ms-toast__content">
        <div className="ms-toast__title">{title}</div>
        {description && <div className="ms-toast__desc">{description}</div>}
      </div>
      {onClose && (
        <button type="button" className="ms-toast__close" aria-label="Dismiss" onClick={onClose}>
          ×
        </button>
      )}
    </div>
  );
}
