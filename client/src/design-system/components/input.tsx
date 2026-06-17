import { forwardRef } from "react";
import type { InputHTMLAttributes, ReactNode } from "react";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  leadingIcon?: ReactNode;
  trailingIcon?: ReactNode;
  invalid?: boolean;
  wrapClassName?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, leadingIcon, trailingIcon, invalid, className = "", wrapClassName = "", id, ...props }, ref) => {
    const control = (
      <span className={`ms-input ${className}`.trim()} data-invalid={invalid ? "true" : undefined}>
        {leadingIcon}
        <input ref={ref} id={id} {...props} />
        {trailingIcon}
      </span>
    );
    if (!label) return control;
    return (
      <label className={`ms-field ${wrapClassName}`.trim()} htmlFor={id}>
        <span className="ms-field__label">{label}</span>
        {control}
      </label>
    );
  },
);
Input.displayName = "Input";
