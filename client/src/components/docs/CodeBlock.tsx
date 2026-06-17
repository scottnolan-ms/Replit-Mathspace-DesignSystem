import { CopyButton } from "./CopyButton";

export function CodeBlock({ code, lang }: { code: string; lang?: string }) {
  return (
    <div className="relative overflow-hidden rounded-xl border border-ms-line-subtle bg-ms-surface-low">
      <div className="flex items-center justify-between border-b border-ms-line-subtle px-3 py-1.5">
        <span className="font-mono text-[11px] uppercase tracking-wide text-ms-text-faint">{lang || "code"}</span>
        <CopyButton value={code} label="Copy" />
      </div>
      <pre className="overflow-x-auto p-4 text-[13px] leading-relaxed">
        <code className="font-mono text-ms-text">{code}</code>
      </pre>
    </div>
  );
}
