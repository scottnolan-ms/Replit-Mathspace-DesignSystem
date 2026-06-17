import { tokens } from "@/design-system";
import { DocsLayout, PageHeader, SectionTitle } from "@/components/docs/DocsLayout";

const surfaces = [
  { name: "bg", varName: "--ms-color-bg", desc: "App background, behind everything" },
  { name: "surface-lower", varName: "--ms-color-surface-lower", desc: "Cards, raised panels" },
  { name: "surface-low", varName: "--ms-color-surface-low", desc: "Subtle fills" },
  { name: "surface", varName: "--ms-color-surface", desc: "Default surface" },
  { name: "surface-high", varName: "--ms-color-surface-high", desc: "Hover / pressed fills" },
  { name: "surface-highest", varName: "--ms-color-surface-highest", desc: "Strongest neutral fill" },
];

const elevations = [
  { level: 1, varName: "--ms-shadow-1", desc: "Resting cards, chips" },
  { level: 2, varName: "--ms-shadow-2", desc: "Menus, popovers, sticky bars" },
  { level: 3, varName: "--ms-shadow-3", desc: "Modals, drawers, toasts" },
];

export default function Surfaces() {
  const semantic = tokens.color.semantic as Record<string, string>;
  return (
    <DocsLayout>
      <PageHeader
        eyebrow="Foundations"
        title="Surfaces & Elevation"
        intro="Light mode is the default. Surfaces form a near-neutral ramp that layers content; elevation uses a single brand-tinted shadow at three depths. The structure is ready for a dark theme later."
      />

      <SectionTitle>Surfaces</SectionTitle>
      <div className="overflow-hidden rounded-2xl border border-ms-line-subtle">
        {surfaces.map((s) => (
          <div
            key={s.name}
            className="flex items-center justify-between gap-4 border-b border-ms-line-subtle px-5 py-4 last:border-b-0"
            style={{ backgroundColor: semantic[s.name] }}
          >
            <div>
              <div className="font-mono text-sm font-semibold text-ms-text">{s.name}</div>
              <div className="text-sm text-ms-text-muted">{s.desc}</div>
            </div>
            <div className="text-right">
              <div className="font-mono text-xs uppercase text-ms-text-faint">{semantic[s.name]}</div>
              <div className="font-mono text-[11px] text-ms-text-faint">var({s.varName})</div>
            </div>
          </div>
        ))}
      </div>

      <SectionTitle>Elevation</SectionTitle>
      <div className="grid gap-6 sm:grid-cols-3">
        {elevations.map((e) => (
          <div key={e.level} className="flex flex-col items-center">
            <div
              className="flex h-28 w-full items-center justify-center rounded-2xl bg-ms-surface-lower"
              style={{ boxShadow: `var(${e.varName})` }}
            >
              <span className="font-ms-heading text-2xl font-extrabold text-ms-brand">0{e.level}</span>
            </div>
            <div className="mt-3 text-center">
              <div className="text-sm font-semibold text-ms-text">Shadow {e.level}</div>
              <div className="text-xs text-ms-text-muted">{e.desc}</div>
              <div className="mt-1 font-mono text-[11px] text-ms-text-faint">var({e.varName})</div>
            </div>
          </div>
        ))}
      </div>
    </DocsLayout>
  );
}
