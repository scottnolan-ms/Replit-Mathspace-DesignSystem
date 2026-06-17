import { tokens } from "@/design-system";
import { DocsLayout, PageHeader, SectionTitle } from "@/components/docs/DocsLayout";
import { Swatch } from "@/components/docs/Swatch";

const { primitive, semantic } = tokens.color;

const semanticGroups: { title: string; keys: string[] }[] = [
  { title: "Surfaces & background", keys: ["bg", "surface-lower", "surface-low", "surface", "surface-high", "surface-highest"] },
  { title: "Text & lines", keys: ["text", "text-muted", "text-faint", "text-on-primary", "border", "border-subtle"] },
  { title: "Brand", keys: ["brand", "brand-on", "brand-container", "brand-container-on", "brand-subtle"] },
  { title: "Success", keys: ["success", "success-on", "success-container", "success-container-on", "success-subtle"] },
  { title: "Warning", keys: ["warning", "warning-on", "warning-container", "warning-container-on", "warning-subtle"] },
  { title: "Danger", keys: ["danger", "danger-on", "danger-container", "danger-container-on", "danger-subtle"] },
  { title: "Info", keys: ["info", "info-on", "info-container", "info-container-on", "info-subtle"] },
];

export default function Colors() {
  return (
    <DocsLayout>
      <PageHeader
        eyebrow="Foundations"
        title="Colour"
        intro="Semantic roles map to primitive scales. Reference semantic tokens in product code (color.bg.surface, color.intent.success); the primitive scales sit underneath. Click any swatch to copy its CSS variable."
      />

      <SectionTitle>Semantic tokens</SectionTitle>
      <div className="flex flex-col gap-8">
        {semanticGroups.map((group) => (
          <div key={group.title}>
            <div className="mb-3 text-sm font-semibold text-ms-text-muted">{group.title}</div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
              {group.keys
                .filter((k) => (semantic as Record<string, string>)[k])
                .map((k) => (
                  <Swatch
                    key={k}
                    name={k}
                    value={(semantic as Record<string, string>)[k]}
                    varName={`--ms-color-${k}`}
                  />
                ))}
            </div>
          </div>
        ))}
      </div>

      <SectionTitle>Primitive scales</SectionTitle>
      <div className="flex flex-col gap-8">
        {Object.entries(primitive).map(([family, steps]) => (
          <div key={family}>
            <div className="mb-3 text-sm font-semibold capitalize text-ms-text-muted">{family}</div>
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-6 md:grid-cols-9 lg:grid-cols-11">
              {Object.entries(steps).map(([step, hex]) => (
                <Swatch key={step} name={step} value={hex as string} varName={`--ms-${family}-${step}`} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </DocsLayout>
  );
}
