import { tokens } from "@/design-system";
import { DocsLayout, PageHeader, SectionTitle } from "@/components/docs/DocsLayout";
import { CodeBlock } from "@/components/docs/CodeBlock";

const { family, scale } = tokens.typography;

const sample = "The quick brown fox jumps over 12 lazy dogs.";

export default function Typography() {
  return (
    <DocsLayout>
      <PageHeader
        eyebrow="Foundations"
        title="Typography"
        intro="Gilroy ExtraBold carries headings; Proxima Nova carries body and labels. Sizes and line-heights below are applied live from the generated scale."
      />

      <SectionTitle>Families</SectionTitle>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-ms-line-subtle bg-ms-surface-lower p-5">
          <div className="text-xs font-semibold uppercase tracking-wide text-ms-text-faint">Heading</div>
          <div className="mt-2 font-ms-heading text-3xl font-extrabold text-ms-text">Gilroy ExtraBold</div>
          <div className="mt-1 font-mono text-xs text-ms-text-faint">{family.heading}</div>
        </div>
        <div className="rounded-xl border border-ms-line-subtle bg-ms-surface-lower p-5">
          <div className="text-xs font-semibold uppercase tracking-wide text-ms-text-faint">Body</div>
          <div className="mt-2 font-ms-body text-3xl text-ms-text">Proxima Nova</div>
          <div className="mt-1 font-mono text-xs text-ms-text-faint">{family.body}</div>
        </div>
      </div>

      <SectionTitle>Scale</SectionTitle>
      <div className="flex flex-col divide-y divide-ms-line-subtle rounded-xl border border-ms-line-subtle bg-ms-surface-lower">
        {Object.entries(scale).map(([name, s]) => (
          <div key={name} className="flex flex-col gap-2 p-5 sm:flex-row sm:items-baseline sm:gap-6">
            <div className="w-40 shrink-0">
              <div className="font-mono text-sm font-semibold text-ms-text">{name}</div>
              <div className="mt-0.5 font-mono text-[11px] text-ms-text-faint">
                {s.size}/{s.line} · {s.weight}
              </div>
            </div>
            <div
              className="min-w-0 truncate text-ms-text"
              style={{
                fontFamily: family[s.family as "heading" | "body"],
                fontSize: `${s.size}px`,
                lineHeight: `${s.line}px`,
                fontWeight: s.weight,
              }}
            >
              {sample}
            </div>
          </div>
        ))}
      </div>

      <SectionTitle>Usage</SectionTitle>
      <CodeBlock
        lang="css"
        code={`/* CSS custom properties */
font-family: var(--ms-font-heading);
font-size: var(--ms-text-heading-m-size);
line-height: var(--ms-text-heading-m-line);
font-weight: var(--ms-text-heading-m-weight);`}
      />
    </DocsLayout>
  );
}
