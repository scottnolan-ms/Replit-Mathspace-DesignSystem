import { tokens } from "@/design-system";
import { DocsLayout, PageHeader, SectionTitle } from "@/components/docs/DocsLayout";
import { Swatch } from "@/components/docs/Swatch";

const { primitive, roles, system, semantic } = tokens.color;

type RoleSlot = { hex: string; ref?: string };
type RoleSet = Record<string, RoleSlot>;

/* Material-style contrast pairs: a surface colour + the "on" colour that sits on it. */
const PAIRS: { label: string; base: string; on: string }[] = [
  { label: "Main", base: "base", on: "on" },
  { label: "Container", base: "container", on: "container-on" },
  { label: "Fixed", base: "fixed", on: "fixed-on" },
  { label: "Fixed Variant", base: "fixed-variant", on: "fixed-variant-on" },
];

/* Role families shown in full M3 detail (slug -> display label). */
const ROLE_FAMILIES: { slug: string; label: string }[] = [
  { slug: "primary", label: "Brand · Primary" },
  { slug: "green", label: "Success · Green" },
  { slug: "yellow", label: "Warning · Yellow" },
  { slug: "red", label: "Danger · Red" },
  { slug: "blue", label: "Info · Blue" },
  { slug: "neutral", label: "Neutral" },
];

function ContrastTile({ label, base, on, varName }: { label: string; base: RoleSlot; on: RoleSlot; varName: string }) {
  if (!base?.hex) return null;
  return (
    <div className="overflow-hidden rounded-xl border border-ms-line-subtle bg-ms-surface-lower">
      <div
        className="flex h-28 flex-col justify-between p-3.5"
        style={{ backgroundColor: base.hex, color: on?.hex ?? "#fff" }}
      >
        <span className="text-xs font-semibold opacity-90">{label}</span>
        <div>
          <span className="font-ms-heading text-2xl font-extrabold leading-none">Aa</span>
          {on?.ref && <span className="ml-2 align-middle text-[11px] font-medium opacity-90">on · {on.ref}</span>}
        </div>
      </div>
      <div className="px-3 py-2">
        <div className="font-mono text-[11px] text-ms-text-muted">{varName}</div>
        <div className="mt-0.5 flex items-center justify-between gap-2">
          <span className="text-[11px] font-semibold text-ms-text">{base.ref ?? "—"}</span>
          <span className="font-mono text-[11px] uppercase text-ms-text-faint">{base.hex}</span>
        </div>
      </div>
    </div>
  );
}

function RoleBlock({ slug, label }: { slug: string; label: string }) {
  const set = (roles as Record<string, RoleSet>)[slug];
  if (!set) return null;
  return (
    <div>
      <div className="mb-3 text-sm font-semibold text-ms-text">{label}</div>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {PAIRS.map((p) => (
          <ContrastTile
            key={p.label}
            label={p.label}
            base={set[p.base]}
            on={set[p.on]}
            varName={`--ms-${slug}-${p.base}`}
          />
        ))}
      </div>
      {set["container-light"] && (
        <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
          <Swatch
            name="Container Light"
            value={set["container-light"].hex}
            sub={set["container-light"].ref}
            varName={`--ms-${slug}-container-light`}
          />
        </div>
      )}
    </div>
  );
}

export default function Colors() {
  const systemGroups: { title: string; keys: { k: string; name: string }[] }[] = [
    {
      title: "Surface ramp",
      keys: [
        { k: "surface-surface-container-lower", name: "Container Lower" },
        { k: "surface-surface-container-low", name: "Container Low" },
        { k: "surface-surface-container", name: "Container" },
        { k: "surface-surface-container-high", name: "Container High" },
        { k: "surface-surface-container-highest", name: "Container Highest" },
      ],
    },
    {
      title: "Background, text & outline",
      keys: [
        { k: "background", name: "Background" },
        { k: "surface-surface-on", name: "Surface On (text)" },
        { k: "surface-surface-variant-on", name: "Surface Variant On (muted)" },
        { k: "outline-outline", name: "Outline" },
        { k: "outline-outline-variant", name: "Outline Variant" },
      ],
    },
  ];

  return (
    <DocsLayout>
      <PageHeader
        eyebrow="Foundations"
        title="Colour"
        intro="A Material-style system: every role pairs a surface colour with an accessible 'on' colour. Each semantic token resolves to a named primitive from the reference scale (e.g. Brand → Purple 50). Click any swatch to copy its CSS variable."
      />

      <SectionTitle>Role contrast groups</SectionTitle>
      <p className="-mt-2 mb-6 max-w-2xl text-sm text-ms-text-muted">
        Pair a background with its matching <em>on</em> colour for guaranteed contrast. Main and Container are the
        everyday roles; Fixed / Fixed Variant hold their value across light and dark surfaces. All 22 colour families
        carry this same role structure — the key intents are shown here.
      </p>
      <div className="flex flex-col gap-9">
        {ROLE_FAMILIES.map((f) => (
          <RoleBlock key={f.slug} slug={f.slug} label={f.label} />
        ))}
      </div>

      <SectionTitle>System surfaces</SectionTitle>
      <div className="flex flex-col gap-8">
        {systemGroups.map((group) => (
          <div key={group.title}>
            <div className="mb-3 text-sm font-semibold text-ms-text-muted">{group.title}</div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
              {group.keys
                .filter(({ k }) => (system as Record<string, RoleSlot>)[k])
                .map(({ k, name }) => {
                  const t = (system as Record<string, RoleSlot>)[k];
                  return <Swatch key={k} name={name} value={t.hex} sub={t.ref} varName={`--ms-sys-${k}`} />;
                })}
            </div>
          </div>
        ))}
      </div>

      <SectionTitle>Intent shortcuts</SectionTitle>
      <p className="-mt-2 mb-6 max-w-2xl text-sm text-ms-text-muted">
        Convenience aliases for product code — these point at the role colours above.
      </p>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
        {["brand", "success", "warning", "danger", "info"].map((k) => (
          <Swatch
            key={k}
            name={k}
            value={(semantic as Record<string, string>)[k]}
            varName={`--ms-color-${k}`}
          />
        ))}
      </div>

      <SectionTitle>Primitive scales</SectionTitle>
      <p className="-mt-2 mb-6 max-w-2xl text-sm text-ms-text-muted">
        The reference layer: {Object.keys(primitive).length} families, each stepped 10 → 99 (plus Vivid / Neon where
        defined). Semantic roles are built from these.
      </p>
      <div className="flex flex-col gap-8">
        {Object.entries(primitive).map(([family, steps]) => (
          <div key={family}>
            <div className="mb-3 text-sm font-semibold capitalize text-ms-text-muted">{family}</div>
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-6 md:grid-cols-9 lg:grid-cols-13">
              {Object.entries(steps as Record<string, string>).map(([step, hex]) => (
                <Swatch key={step} name={step} value={hex} varName={`--ms-${family}-${step}`} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </DocsLayout>
  );
}
