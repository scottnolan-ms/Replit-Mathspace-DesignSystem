import { useState } from "react";
import { Link, useLocation } from "wouter";
import {
  Palette,
  Type,
  Layers,
  Ruler,
  Shapes,
  Download,
  Home,
  Menu,
  X,
  BadgeCheck,
} from "lucide-react";
import logoHorizontal from "@/assets/logos/horizontal-colourful.svg";

const NAV: { group: string; items: { href: string; label: string; icon: typeof Home }[] }[] = [
  {
    group: "Overview",
    items: [{ href: "/", label: "Introduction", icon: Home }],
  },
  {
    group: "Foundations",
    items: [
      { href: "/colors", label: "Colour", icon: Palette },
      { href: "/typography", label: "Typography", icon: Type },
      { href: "/surfaces", label: "Surfaces & Elevation", icon: Layers },
      { href: "/spacing", label: "Spacing & Radius", icon: Ruler },
    ],
  },
  {
    group: "Brand",
    items: [{ href: "/logos", label: "Logo", icon: BadgeCheck }],
  },
  {
    group: "Components",
    items: [{ href: "/components", label: "Primitives", icon: Shapes }],
  },
  {
    group: "Resources",
    items: [{ href: "/downloads", label: "Downloads", icon: Download }],
  },
];

export function DocsLayout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [open, setOpen] = useState(false);

  const Sidebar = (
    <nav className="flex h-full flex-col gap-7 overflow-y-auto p-5">
      <Link href="/" onClick={() => setOpen(false)} className="flex items-center" data-testid="link-home-logo">
        <img src={logoHorizontal} alt="Mathspace" className="h-7 w-auto" />
      </Link>
      <div className="flex flex-col gap-6">
        {NAV.map((section) => (
          <div key={section.group}>
            <div className="mb-1.5 px-3 text-[11px] font-semibold uppercase tracking-wider text-ms-text-faint">
              {section.group}
            </div>
            <div className="flex flex-col gap-0.5">
              {section.items.map((item) => {
                const active = location === item.href;
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    data-testid={`link-nav-${item.label.replace(/[^a-z0-9]+/gi, "-").toLowerCase()}`}
                    className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                      active
                        ? "bg-ms-brand-subtle text-ms-brand-container-on"
                        : "text-ms-text-muted hover:bg-ms-surface hover:text-ms-text"
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-auto px-3 pt-4 text-[11px] leading-relaxed text-ms-text-faint">
        DS2 — Mathspace — 2025
        <br />
        Single source of truth
      </div>
    </nav>
  );

  return (
    <div className="min-h-screen bg-ms-bg font-ms-body text-ms-text">
      {/* Mobile top bar */}
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-ms-line-subtle bg-ms-surface-lower px-4 py-3 lg:hidden">
        <Link href="/" data-testid="link-home-mobile">
          <img src={logoHorizontal} alt="Mathspace" className="h-6 w-auto" />
        </Link>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="rounded-lg p-1.5 text-ms-text-muted hover:bg-ms-surface"
          aria-label="Toggle navigation"
          data-testid="button-toggle-nav"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </header>

      <div className="mx-auto flex w-full max-w-[1400px]">
        {/* Desktop sidebar */}
        <aside className="sticky top-0 hidden h-screen w-64 shrink-0 border-r border-ms-line-subtle bg-ms-surface-lower lg:block">
          {Sidebar}
        </aside>

        {/* Mobile drawer */}
        {open && (
          <div className="fixed inset-0 z-40 lg:hidden">
            <div className="absolute inset-0 bg-black/30" onClick={() => setOpen(false)} />
            <div className="absolute left-0 top-0 h-full w-72 bg-ms-surface-lower shadow-[var(--ms-shadow-3)]">
              {Sidebar}
            </div>
          </div>
        )}

        <main className="min-w-0 flex-1 px-5 py-8 sm:px-8 lg:px-12 lg:py-12">
          <div className="mx-auto max-w-4xl">{children}</div>
        </main>
      </div>
    </div>
  );
}

export function PageHeader({ eyebrow, title, intro }: { eyebrow?: string; title: string; intro?: string }) {
  return (
    <div className="mb-8">
      {eyebrow && (
        <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-ms-brand">{eyebrow}</div>
      )}
      <h1 className="font-ms-heading text-3xl font-extrabold text-ms-text sm:text-4xl" data-testid="text-page-title">
        {title}
      </h1>
      {intro && <p className="mt-3 max-w-2xl text-base leading-relaxed text-ms-text-muted">{intro}</p>}
    </div>
  );
}

export function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-4 mt-12 font-ms-heading text-xl font-extrabold text-ms-text first:mt-0">{children}</h2>
  );
}
