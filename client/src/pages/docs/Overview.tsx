import { Link } from "wouter";
import { ArrowRight, Palette, Type, Shapes, Download } from "lucide-react";
import { tokens } from "@/design-system";
import { Badge, Card, CardBody } from "@/design-system";
import { DocsLayout, PageHeader } from "@/components/docs/DocsLayout";
import { CodeBlock } from "@/components/docs/CodeBlock";
import logoMark from "@/assets/logos/mark-colourful.svg";

const familyCount = Object.keys(tokens.color.primitive).length;
const swatchCount = Object.values(tokens.color.primitive).reduce((n, s) => n + Object.keys(s).length, 0);
const typeStyleCount = Object.keys(tokens.typography.scale).length;
const dsComponentCount = Object.keys(tokens.components).filter((k) => k !== "shared-typography").length;

const stats = [
  { label: "Colour families", value: String(familyCount) },
  { label: "Primitive swatches", value: String(swatchCount) },
  { label: "Type styles", value: String(typeStyleCount) },
  { label: "DS components", value: String(dsComponentCount) },
];

const quickLinks = [
  { href: "/colors", label: "Colour", desc: "Primitive scales + semantic roles", icon: Palette },
  { href: "/typography", label: "Typography", desc: "Gilroy headings, Proxima Nova body", icon: Type },
  { href: "/components", label: "Components", desc: "Button, Chip, Badge, Card, Toast", icon: Shapes },
  { href: "/downloads", label: "Downloads", desc: "tokens.css · tokens.ts · tokens.json", icon: Download },
];

const usage = `import { tokens, Button, Chip } from "@/design-system";
import "@/design-system/tokens/tokens.css";

<Button variant="primary">Get started</Button>
<Chip intent="success">Mastered</Chip>`;

export default function Overview() {
  return (
    <DocsLayout>
      <div className="relative mb-10 overflow-hidden rounded-3xl border border-ms-line-subtle bg-gradient-to-br from-ms-brand-subtle via-ms-surface-lower to-ms-info-subtle p-8 sm:p-10">
        <img src={logoMark} alt="" className="absolute -right-6 -top-6 h-40 w-40 opacity-20" />
        <div className="relative">
          <Badge intent="brand">Source of truth</Badge>
          <h1 className="mt-4 font-ms-heading text-4xl font-extrabold leading-tight text-ms-text sm:text-5xl">
            Mathspace
            <br />
            Design System
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-ms-text-muted">
            One versioned home for design tokens and UI primitives, generated from Figma DS2.
            Other projects consume it instead of re-pulling from Figma each time.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/colors" className="ms-btn ms-btn--primary ms-btn--md" data-testid="link-explore-tokens">
              Explore tokens
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/downloads" className="ms-btn ms-btn--ghost ms-btn--md" data-testid="link-get-files">
              Get the files
            </Link>
          </div>
        </div>
      </div>

      <div className="mb-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {stats.map((s) => (
          <Card key={s.label} elevation={1}>
            <CardBody className="!p-4">
              <div className="font-ms-heading text-3xl font-extrabold text-ms-brand">{s.value}</div>
              <div className="mt-1 text-sm text-ms-text-muted">{s.label}</div>
            </CardBody>
          </Card>
        ))}
      </div>

      <PageHeader title="Quick start" intro="Import the tokens and primitives directly. Tokens ship as CSS custom properties and typed TypeScript constants from a single generated source." />
      <CodeBlock code={usage} lang="tsx" />

      <h2 className="mb-4 mt-12 font-ms-heading text-xl font-extrabold text-ms-text">Browse</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        {quickLinks.map((q) => {
          const Icon = q.icon;
          return (
            <Link key={q.href} href={q.href} data-testid={`link-quick-${q.label.toLowerCase()}`}>
              <Card interactive className="h-full">
                <CardBody className="flex items-center gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-ms-brand-subtle text-ms-brand">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <div className="font-ms-heading font-extrabold text-ms-text">{q.label}</div>
                    <div className="text-sm text-ms-text-muted">{q.desc}</div>
                  </div>
                  <ArrowRight className="ml-auto h-4 w-4 shrink-0 text-ms-text-faint" />
                </CardBody>
              </Card>
            </Link>
          );
        })}
      </div>
    </DocsLayout>
  );
}
