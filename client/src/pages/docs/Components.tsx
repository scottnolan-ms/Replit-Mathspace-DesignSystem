import { useState } from "react";
import {
  Icon,
  Button,
  IconButton,
  Chip,
  Input,
  Menu,
  MenuItem,
  Pill,
  Badge,
  Card,
  CardHeader,
  CardBody,
  CardFooter,
  Toast,
} from "@/design-system";
import { DocsLayout, PageHeader, SectionTitle } from "@/components/docs/DocsLayout";
import { CodeBlock } from "@/components/docs/CodeBlock";

function Demo({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-center gap-3 rounded-xl border border-ms-line-subtle bg-ms-surface-lower p-6">
      {children}
    </div>
  );
}

function GroupLabel({ children, tone = "ds" }: { children: React.ReactNode; tone?: "ds" | "extra" }) {
  return (
    <div className="mt-12 flex items-center gap-3 border-b border-ms-line-subtle pb-3 first:mt-0">
      <h2 className="font-ms-heading text-xl font-extrabold text-ms-text">{children}</h2>
      <span
        className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
          tone === "ds" ? "bg-ms-brand-subtle text-ms-brand-container-on" : "bg-ms-surface-high text-ms-text-muted"
        }`}
      >
        {tone === "ds" ? "Design system" : "Convenience extra"}
      </span>
    </div>
  );
}

/* A representative slice of the Material Symbols used in the Mathspace set. */
const ICON_SAMPLE = [
  "home", "search", "settings", "add", "close", "check", "delete", "edit",
  "visibility", "menu", "arrow_forward", "download", "share", "notifications",
  "school", "trophy", "star", "bookmark", "person", "mail", "send", "language",
  "calculate", "lightbulb_2",
];

/* Glyphs that read better filled when the thing they represent is selected / complete. */
const FILL_PAIRS = ["home", "star", "bookmark", "notifications", "check_circle", "favorite"];

export default function Components() {
  const [showToast, setShowToast] = useState(true);
  return (
    <DocsLayout>
      <PageHeader
        eyebrow="Components"
        title="Components"
        intro="Built purely from design tokens — no Tailwind dependency — so they drop into any project that imports the system. Previews are live. Design-system components mirror the Figma spec; convenience extras are not in the DS but follow its tokens."
      />

      {/* ============================== Iconography ============================== */}
      <GroupLabel>Iconography</GroupLabel>
      <p className="mt-3 max-w-2xl text-sm text-ms-text-muted">
        Icons are <strong className="text-ms-text">Google Material Symbols — Rounded</strong>, weight 400, optical size
        24. <strong className="text-ms-text">Fill is off by default</strong> and turned on only where it carries meaning,
        e.g. a selected or completed state. Bespoke Mathspace glyphs (Coin, Milo, mastery &amp; topic statuses) ship as
        separate SVG assets.
      </p>
      <div className="mt-4">
        <Demo>
          <div className="grid w-full grid-cols-4 gap-x-4 gap-y-5 sm:grid-cols-6 md:grid-cols-8">
            {ICON_SAMPLE.map((name) => (
              <div key={name} className="flex flex-col items-center gap-1.5 text-center" data-testid={`icon-${name}`}>
                <Icon name={name} className="text-ms-text" />
                <span className="truncate text-[11px] text-ms-text-faint" style={{ maxWidth: "100%" }}>{name}</span>
              </div>
            ))}
          </div>
        </Demo>
      </div>
      <div className="mt-4">
        <SectionTitle>Fill on for selected / complete</SectionTitle>
        <Demo>
          <div className="flex flex-wrap items-end gap-7">
            {FILL_PAIRS.map((name) => (
              <div key={name} className="flex items-center gap-4">
                <div className="flex flex-col items-center gap-1">
                  <Icon name={name} size={28} className="text-ms-text-muted" />
                  <span className="text-[11px] text-ms-text-faint">off</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <Icon name={name} fill size={28} className="text-ms-brand" />
                  <span className="text-[11px] text-ms-text-faint">on</span>
                </div>
              </div>
            ))}
          </div>
        </Demo>
      </div>
      <div className="mt-4">
        <CodeBlock
          lang="tsx"
          code={`<Icon name="search" />                 // default: rounded, w400, opsz 24, fill off\n<Icon name="check_circle" fill />      // fill on for selected / complete\n<Icon name="star" weight={500} />`}
        />
      </div>

      {/* ============================== DS ============================== */}
      <GroupLabel>Button</GroupLabel>
      <Demo>
        <Button variant="primary">Primary</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="danger">Danger</Button>
        <Button variant="primary" leadingIcon={<Icon name="add" />}>With icon</Button>
      </Demo>
      <p className="mt-3 max-w-2xl text-sm text-ms-text-muted">
        Icon + text stays balanced: a small 4px outer pad with the label carrying its own side padding, so a text edge
        breathes while an icon edge sits flush to its optical box.
      </p>
      <div className="mt-3">
        <Demo>
          <Button variant="primary" size="sm">Small</Button>
          <Button variant="primary" size="md">Medium</Button>
          <Button variant="primary" size="lg">Large</Button>
          <Button variant="secondary" leadingIcon={<Icon name="download" />}>Export</Button>
          <Button variant="ghost" trailingIcon={<Icon name="keyboard_arrow_down" />}>Actions</Button>
        </Demo>
      </div>
      <div className="mt-4">
        <CodeBlock lang="tsx" code={`<Button variant="primary" size="md">Save</Button>\n<Button variant="ghost" leadingIcon={<Icon name="add" />}>Add</Button>`} />
      </div>

      <GroupLabel>Icon button</GroupLabel>
      <Demo>
        <IconButton variant="primary" aria-label="Add" icon={<Icon name="add" />} />
        <IconButton variant="ghost" aria-label="Settings" icon={<Icon name="settings" />} />
        <IconButton variant="outline" aria-label="Favourite" icon={<Icon name="star" />} />
      </Demo>
      <div className="mt-4">
        <CodeBlock lang="tsx" code={`<IconButton variant="ghost" aria-label="Settings" icon={<Icon name="settings" />} />`} />
      </div>

      <GroupLabel>Chip</GroupLabel>
      <p className="mt-3 max-w-2xl text-sm text-ms-text-muted">
        <strong className="text-ms-text">Chips are interactive.</strong> Use them for things the user selects, filters,
        toggles or removes — 32px tall, 4px corner, with an optional leading icon or dismiss control.
      </p>
      <div className="mt-3">
        <Demo>
          <Chip>Default</Chip>
          <Chip intent="brand">Brand</Chip>
          <Chip intent="success" leadingIcon={<Icon name="check" fill />}>Mastered</Chip>
          <Chip intent="warning">Review</Chip>
          <Chip intent="danger">Incorrect</Chip>
          <Chip intent="info">Hint</Chip>
          <Chip intent="brand" onDismiss={() => {}}>Algebra</Chip>
        </Demo>
      </div>
      <div className="mt-4">
        <CodeBlock lang="tsx" code={`<Chip intent="success" leadingIcon={<Icon name="check" fill />}>Mastered</Chip>\n<Chip intent="brand" onDismiss={() => remove()}>Algebra</Chip>`} />
      </div>

      <GroupLabel>Input field</GroupLabel>
      <Demo>
        <div className="flex w-full max-w-md flex-col gap-3">
          <Input label="Search topics" placeholder="Try “quadratics”" leadingIcon={<Icon name="search" />} />
          <Input label="Class code" placeholder="e.g. 7B-MATH" />
        </div>
      </Demo>
      <div className="mt-4">
        <CodeBlock lang="tsx" code={`<Input label="Search topics" placeholder="…" leadingIcon={<Icon name="search" />} />`} />
      </div>

      <GroupLabel>Dropdown</GroupLabel>
      <Demo>
        <Menu>
          <MenuItem leadingIcon={<Icon name="auto_awesome" fill />} active>Assign task</MenuItem>
          <MenuItem leadingIcon={<Icon name="check" />}>Mark complete</MenuItem>
          <MenuItem leadingIcon={<Icon name="settings" />}>Settings</MenuItem>
        </Menu>
        <Button variant="ghost" trailingIcon={<Icon name="keyboard_arrow_down" />}>Actions</Button>
      </Demo>
      <div className="mt-4">
        <CodeBlock lang="tsx" code={`<Menu>\n  <MenuItem leadingIcon={<Icon name="auto_awesome" fill />} active>Assign task</MenuItem>\n  <MenuItem>Mark complete</MenuItem>\n</Menu>`} />
      </div>

      <GroupLabel>Question number pill</GroupLabel>
      <Demo>
        <Pill>1</Pill>
        <Pill intent="muted">2</Pill>
        <Pill intent="success" icon={<Icon name="check" fill size={16} />} />
        <Pill intent="danger">12</Pill>
        <Pill intent="outline">Q4</Pill>
        <Pill icon={<Icon name="local_fire_department" fill size={16} />}>3</Pill>
      </Demo>
      <div className="mt-4">
        <CodeBlock lang="tsx" code={`<Pill>1</Pill>\n<Pill intent="success" icon={<Icon name="check" fill size={16} />} />`} />
      </div>

      {/* ============================ EXTRAS ============================ */}
      <GroupLabel tone="extra">Badge</GroupLabel>
      <p className="mt-3 max-w-2xl text-sm text-ms-text-muted">
        <strong className="text-ms-text">Badges are passive.</strong> They label, count or flag a parent element — the
        user never interacts with them. Not part of the Mathspace DS.
      </p>
      <div className="mt-3">
        <Demo>
          <Badge intent="neutral">Neutral</Badge>
          <Badge intent="brand">New</Badge>
          <Badge intent="success" solid>Active</Badge>
          <Badge intent="warning">Pending</Badge>
          <Badge intent="danger" solid>Overdue</Badge>
          <Badge intent="info">Beta</Badge>
          <span className="inline-flex items-center gap-1.5 text-sm text-ms-text">
            Messages <Badge intent="danger" dot />
          </span>
        </Demo>
      </div>
      <div className="mt-4">
        <CodeBlock lang="tsx" code={`<Badge intent="success" solid>Active</Badge>\n<Badge intent="danger" dot />  // notification dot`} />
      </div>

      <GroupLabel tone="extra">Card</GroupLabel>
      <div className="grid gap-4 sm:grid-cols-2">
        <Card elevation={1}>
          <CardHeader>
            <div className="flex items-center justify-between">
              <span className="font-ms-heading font-extrabold text-ms-text">Linear equations</span>
              <Badge intent="success">Mastered</Badge>
            </div>
          </CardHeader>
          <CardBody>
            <p className="text-sm text-ms-text-muted">Solve for x across single and multi-step equations.</p>
          </CardBody>
          <CardFooter>
            <Button variant="primary" size="sm" trailingIcon={<Icon name="auto_awesome" fill size={18} />}>Continue</Button>
          </CardFooter>
        </Card>
        <Card interactive elevation={2}>
          <CardBody>
            <div className="font-ms-heading font-extrabold text-ms-text">Interactive card</div>
            <p className="mt-1 text-sm text-ms-text-muted">Hover to feel the elevation lift.</p>
          </CardBody>
        </Card>
      </div>
      <div className="mt-4">
        <CodeBlock lang="tsx" code={`<Card elevation={1}>\n  <CardHeader>…</CardHeader>\n  <CardBody>…</CardBody>\n  <CardFooter>…</CardFooter>\n</Card>`} />
      </div>

      <GroupLabel tone="extra">Toast</GroupLabel>
      <Demo>
        <div className="flex flex-col gap-3">
          <Toast intent="success" title="Saved" description="Your changes are live." icon={<Icon name="check_circle" fill />} />
          <Toast intent="warning" title="Heads up" description="Two questions still need review." icon={<Icon name="warning" fill />} />
          {showToast && (
            <Toast intent="info" title="Dismissable" description="Click the × to close." onClose={() => setShowToast(false)} />
          )}
          {!showToast && (
            <Button variant="ghost" size="sm" onClick={() => setShowToast(true)}>Reset toast</Button>
          )}
        </div>
      </Demo>
      <div className="mt-4">
        <CodeBlock lang="tsx" code={`<Toast intent="success" title="Saved" description="…" onClose={close} />`} />
      </div>
    </DocsLayout>
  );
}
