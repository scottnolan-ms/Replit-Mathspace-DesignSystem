import { Download, FileCode, FileJson, FileType } from "lucide-react";
import { DocsLayout, PageHeader, SectionTitle } from "@/components/docs/DocsLayout";
import { CodeBlock } from "@/components/docs/CodeBlock";

const files = [
  {
    name: "tokens.css",
    desc: "CSS custom properties (--ms-*) for any stack",
    href: "/downloads/tokens.css",
    icon: FileCode,
  },
  {
    name: "tokens.ts",
    desc: "Typed TypeScript constants + Tokens type",
    href: "/downloads/tokens.ts",
    icon: FileType,
  },
  {
    name: "tokens.json",
    desc: "Raw token map for tooling and pipelines",
    href: "/downloads/tokens.json",
    icon: FileJson,
  },
];

export default function Downloads() {
  return (
    <DocsLayout>
      <PageHeader
        eyebrow="Resources"
        title="Downloads"
        intro="Pull the generated token files into any project. They are produced from the Figma source by the token generator, so re-running it keeps every consumer in sync."
      />

      <SectionTitle>Token files</SectionTitle>
      <div className="grid gap-4 sm:grid-cols-3">
        {files.map((f) => {
          const Icon = f.icon;
          return (
            <a
              key={f.name}
              href={f.href}
              download
              data-testid={`link-download-${f.name}`}
              className="group flex flex-col gap-3 rounded-xl border border-ms-line-subtle bg-ms-surface-lower p-5 transition-shadow hover:shadow-[var(--ms-shadow-1)]"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-ms-brand-subtle text-ms-brand">
                <Icon className="h-5 w-5" />
              </span>
              <div>
                <div className="flex items-center gap-1.5 font-ms-heading font-extrabold text-ms-text">
                  {f.name}
                  <Download className="h-3.5 w-3.5 text-ms-text-faint group-hover:text-ms-brand" />
                </div>
                <div className="mt-1 text-sm text-ms-text-muted">{f.desc}</div>
              </div>
            </a>
          );
        })}
      </div>

      <SectionTitle>Consuming the tokens</SectionTitle>
      <p className="mb-4 text-sm leading-relaxed text-ms-text-muted">
        Drop <code className="rounded bg-ms-surface-high px-1.5 py-0.5 font-mono text-xs">tokens.css</code> into your
        global stylesheet to expose every variable, or import the typed constants where you need values in JavaScript.
      </p>
      <div className="flex flex-col gap-4">
        <CodeBlock
          lang="css"
          code={`/* global.css */\n@import "./tokens.css";\n\n.button {\n  background: var(--ms-color-brand);\n  color: var(--ms-color-brand-on);\n  border-radius: var(--ms-radius-lg);\n}`}
        />
        <CodeBlock
          lang="ts"
          code={`import { tokens } from "./tokens";\n\nconst brand = tokens.color.semantic.brand;\nconst cardRadius = tokens.radius.xl;`}
        />
      </div>
    </DocsLayout>
  );
}
