import { useState } from "react";
import { Check, Copy } from "lucide-react";

interface CopyButtonProps {
  value: string;
  label?: string;
  className?: string;
}

export function CopyButton({ value, label, className = "" }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1400);
    } catch {
      /* clipboard unavailable */
    }
  };
  return (
    <button
      type="button"
      onClick={copy}
      data-testid={`button-copy-${(label || value).replace(/[^a-z0-9]+/gi, "-").toLowerCase()}`}
      className={`inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-semibold text-ms-text-muted transition-colors hover:bg-ms-surface-high hover:text-ms-text ${className}`}
      aria-label={`Copy ${label || value}`}
    >
      {copied ? <Check className="h-3.5 w-3.5 text-ms-success" /> : <Copy className="h-3.5 w-3.5" />}
      {label && <span>{copied ? "Copied" : label}</span>}
    </button>
  );
}
