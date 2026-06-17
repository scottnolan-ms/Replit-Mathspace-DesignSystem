import { tokens } from "@/design-system";
import { DocsLayout, PageHeader, SectionTitle } from "@/components/docs/DocsLayout";

const spacingEntries = Object.entries(tokens.spacing)
  .map(([k, v]) => ({ k, v: v as number }))
  .sort((a, b) => a.v - b.v);

const RADIUS_ORDER = ["none", "xs", "s", "m", "l", "xl", "full"] as const;
const radiusEntries = RADIUS_ORDER.map((k) => ({ k, v: (tokens.radius as Record<string, number>)[k] })).filter(
  (e) => e.v !== undefined,
);

export default function SpacingRadius() {
  return (
    <DocsLayout>
      <PageHeader
        eyebrow="Foundations"
        title="Spacing & Radius"
        intro="Spacing follows the Figma Shape scale (4px-based). Corner radii run none → full; the Shape names map xs=4, s=8, m=12, l=16, xl=24. Reference via --ms-space-* and --ms-radius-*."
      />

      <SectionTitle>Spacing</SectionTitle>
      <div className="flex flex-col gap-2.5">
        {spacingEntries.map(({ k, v }) => (
          <div key={k} className="flex items-center gap-4">
            <div className="w-20 shrink-0 font-mono text-sm text-ms-text-muted">--ms-space-{k}</div>
            <div className="w-12 shrink-0 font-mono text-xs text-ms-text-faint">{v}px</div>
            <div className="h-5 rounded bg-ms-brand" style={{ width: `${Math.max(v, 2)}px` }} />
          </div>
        ))}
      </div>

      <SectionTitle>Radius</SectionTitle>
      <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-7">
        {radiusEntries.map(({ k, v }) => (
          <div key={k} className="flex flex-col items-center gap-2">
            <div
              className="h-20 w-20 border-2 border-ms-brand bg-ms-brand-subtle"
              style={{ borderRadius: `${Math.min(v, 40)}px` }}
            />
            <div className="text-center">
              <div className="font-mono text-sm font-semibold text-ms-text">{k}</div>
              <div className="font-mono text-xs text-ms-text-faint">{v >= 1000 ? "full" : `${v}px`}</div>
            </div>
          </div>
        ))}
      </div>
    </DocsLayout>
  );
}
