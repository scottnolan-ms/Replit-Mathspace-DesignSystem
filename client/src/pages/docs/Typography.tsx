import { tokens } from "@/design-system";
import { DocsLayout, PageHeader, SectionTitle } from "@/components/docs/DocsLayout";
import { CodeBlock } from "@/components/docs/CodeBlock";

const { family, scale } = tokens.typography;

const sample = "The quick brown fox jumps over 12 lazy dogs.";

const groups: { title: string; group: "heading" | "body" }[] = [
  { title: "Headings — Gilroy ExtraBold", group: "heading" },
  { title: "Body — Proxima Nova", group: "body" },
];

export default function Typography() {
  const entries = Object.entries(scale) as [string, (typeof scale)[keyof typeof scale]][];
  return (
    <DocsLayout>
      <PageHeader
        eyebrow="Foundations"
        title="Typography"
        intro="Gilroy ExtraBold carries headings; Proxima Nova carries body. Every size, line-height and tracking below is applied live from the generated scale (Figma Typography · Desktop)."
      />

      <SectionTitle>Families</SectionTitle>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-ms-line-subtle bg-ms-surface-lower p-5">
          <div className="text-xs font-semibold uppercase tracking-wide text-ms-text-faint">Display</div>
          <div className="mt-2 font-ms-heading text-3xl font-extrabold text-ms-text">Gilroy ExtraBold</div>
          <div className="mt-1 font-mono text-xs text-ms-text-faint">{family.display}</div>
        </div>
        <div className="rounded-xl border border-ms-line-subtle bg-ms-surface-lower p-5">
          <div className="text-xs font-semibold uppercase tracking-wide text-ms-text-faint">Plain</div>
          <div className="mt-2 font-ms-body text-3xl text-ms-text">Proxima Nova</div>
          <div className="mt-1 font-mono text-xs text-ms-text-faint">{family.plain}</div>
        </div>
      </div>

      {groups.map(({ title, group }) => (
        <div key={group}>
          <SectionTitle>{title}</SectionTitle>
          <div className="flex flex-col divide-y divide-ms-line-subtle rounded-xl border border-ms-line-subtle bg-ms-surface-lower">
            {entries
              .filter(([, s]) => s.group === group)
              .map(([name, s]) => (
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
                      fontFamily: family[s.family as "display" | "plain"],
                      fontSize: `${s.size}px`,
                      lineHeight: `${s.line}px`,
                      fontWeight: s.weight,
                      letterSpacing: s.tracking ? `${s.tracking}px` : undefined,
                    }}
                  >
                    {sample}
                  </div>
                </div>
              ))}
          </div>
        </div>
      ))}

      <SectionTitle>Usage</SectionTitle>
      <CodeBlock
        lang="css"
        code={`/* CSS custom properties */
font-family: var(--ms-font-display);
font-size: var(--ms-text-heading-m-size);
line-height: var(--ms-text-heading-m-line);
font-weight: var(--ms-text-heading-m-weight);`}
      />
    </DocsLayout>
  );
}
