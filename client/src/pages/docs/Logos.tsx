import { Download } from "lucide-react";
import { DocsLayout, PageHeader, SectionTitle } from "@/components/docs/DocsLayout";
import markColourful from "@/assets/logos/mark-colourful.svg";
import markMonoDark from "@/assets/logos/mark-mono-dark.svg";
import markMonoLight from "@/assets/logos/mark-mono-light.svg";
import horizontalColourful from "@/assets/logos/horizontal-colourful.svg";
import horizontalMonoDark from "@/assets/logos/horizontal-mono-dark.svg";
import stackedColourful from "@/assets/logos/stacked-colourful.svg";

interface LogoItem {
  name: string;
  src: string;
  file: string;
  dark?: boolean;
}

const lockups: LogoItem[] = [
  { name: "Horizontal — Colourful", src: horizontalColourful, file: "horizontal-colourful.svg" },
  { name: "Stacked — Colourful", src: stackedColourful, file: "stacked-colourful.svg" },
  { name: "Horizontal — Mono Dark", src: horizontalMonoDark, file: "horizontal-mono-dark.svg" },
];

const marks: LogoItem[] = [
  { name: "Mark — Colourful", src: markColourful, file: "mark-colourful.svg" },
  { name: "Mark — Mono Dark", src: markMonoDark, file: "mark-mono-dark.svg" },
  { name: "Mark — Mono Light", src: markMonoLight, file: "mark-mono-light.svg", dark: true },
];

function LogoTile({ item }: { item: LogoItem }) {
  return (
    <div className="overflow-hidden rounded-xl border border-ms-line-subtle bg-ms-surface-lower">
      <div
        className={`flex h-40 items-center justify-center p-8 ${item.dark ? "bg-ms-text" : "bg-ms-surface"}`}
      >
        <img src={item.src} alt={item.name} className="max-h-full max-w-full" />
      </div>
      <div className="flex items-center justify-between gap-3 px-4 py-3">
        <span className="text-sm font-semibold text-ms-text">{item.name}</span>
        <a
          href={`/downloads/logos/${item.file}`}
          download
          data-testid={`link-download-${item.file}`}
          className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-semibold text-ms-brand hover:bg-ms-brand-subtle"
        >
          <Download className="h-3.5 w-3.5" /> SVG
        </a>
      </div>
    </div>
  );
}

export default function Logos() {
  return (
    <DocsLayout>
      <PageHeader
        eyebrow="Brand"
        title="Logo"
        intro="The Mathspace mark and wordmark in their core lockups. Use colourful on light, neutral surfaces; switch to mono when colour would clash. Keep clear space and never recolour the colourful mark."
      />

      <SectionTitle>Lockups</SectionTitle>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {lockups.map((l) => (
          <LogoTile key={l.file} item={l} />
        ))}
      </div>

      <SectionTitle>Marks</SectionTitle>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {marks.map((l) => (
          <LogoTile key={l.file} item={l} />
        ))}
      </div>
    </DocsLayout>
  );
}
