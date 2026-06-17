import { useState } from "react";
import { Check } from "lucide-react";

function readableOn(hex: string): string {
  const h = hex.replace("#", "").slice(0, 6);
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return lum > 0.6 ? "#32323c" : "#ffffff";
}

interface SwatchProps {
  name: string;
  value: string;
  varName?: string;
  sub?: string;
}

export function Swatch({ name, value, varName, sub }: SwatchProps) {
  const [copied, setCopied] = useState(false);
  const copyText = varName ? `var(${varName})` : value;
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(copyText);
      setCopied(true);
      setTimeout(() => setCopied(false), 1200);
    } catch {
      /* noop */
    }
  };
  return (
    <button
      type="button"
      onClick={copy}
      data-testid={`swatch-${name.replace(/[^a-z0-9]+/gi, "-").toLowerCase()}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-ms-line-subtle bg-ms-surface-lower text-left transition-shadow hover:shadow-[var(--ms-shadow-1)]"
      title={`Click to copy ${copyText}`}
    >
      <div
        className="relative flex h-16 items-end justify-end p-2"
        style={{ backgroundColor: value, color: readableOn(value) }}
      >
        {copied && (
          <span className="inline-flex items-center gap-1 text-xs font-semibold">
            <Check className="h-3.5 w-3.5" /> Copied
          </span>
        )}
      </div>
      <div className="px-2.5 py-2">
        <div className="text-xs font-semibold text-ms-text">{name}</div>
        {sub && <div className="mt-0.5 text-[11px] font-medium text-ms-text-muted">{sub}</div>}
        <div className="mt-0.5 font-mono text-[11px] uppercase text-ms-text-faint">{value}</div>
      </div>
    </button>
  );
}
