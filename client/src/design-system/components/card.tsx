import type { HTMLAttributes, ReactNode } from "react";

export type CardElevation = 0 | 1 | 2 | 3;

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  elevation?: CardElevation;
  interactive?: boolean;
}

export function Card({ elevation = 0, interactive = false, className = "", children, ...props }: CardProps) {
  const elevClass = elevation > 0 ? `ms-card--${elevation}` : "";
  return (
    <div
      className={`ms-card ${elevClass} ${interactive ? "ms-card--interactive" : ""} ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardHeader({ className = "", children, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={`ms-card__header ${className}`.trim()} {...props}>
      {children}
    </div>
  );
}

export function CardBody({ className = "", children, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={`ms-card__body ${className}`.trim()} {...props}>
      {children}
    </div>
  );
}

export function CardFooter({ className = "", children, ...props }: HTMLAttributes<HTMLDivElement> & { children?: ReactNode }) {
  return (
    <div className={`ms-card__footer ${className}`.trim()} {...props}>
      {children}
    </div>
  );
}
