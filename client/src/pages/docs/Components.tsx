import { useState } from "react";
import { Plus, Check, AlertTriangle, Sparkles, Search, Settings, ChevronDown, Star, Flame } from "lucide-react";
import {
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

export default function Components() {
  const [showToast, setShowToast] = useState(true);
  return (
    <DocsLayout>
      <PageHeader
        eyebrow="Components"
        title="Components"
        intro="Built purely from design tokens — no Tailwind dependency — so they drop into any project that imports the system. Previews are live. Design-system components mirror the Figma spec; convenience extras are not in the DS but follow its tokens."
      />

      {/* ============================== DS ============================== */}
      <GroupLabel>Button</GroupLabel>
      <Demo>
        <Button variant="primary">Primary</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="danger">Danger</Button>
        <Button variant="primary" leadingIcon={<Plus />}>With icon</Button>
      </Demo>
      <div className="mt-3">
        <Demo>
          <Button variant="primary" size="sm">Small</Button>
          <Button variant="primary" size="md">Medium</Button>
          <Button variant="primary" size="lg">Large</Button>
        </Demo>
      </div>
      <div className="mt-4">
        <CodeBlock lang="tsx" code={`<Button variant="primary" size="md">Save</Button>\n<Button variant="ghost" leadingIcon={<Plus />}>Add</Button>`} />
      </div>

      <GroupLabel>Icon button</GroupLabel>
      <Demo>
        <IconButton variant="primary" aria-label="Add" icon={<Plus />} />
        <IconButton variant="ghost" aria-label="Settings" icon={<Settings />} />
        <IconButton variant="outline" aria-label="Favourite" icon={<Star />} />
      </Demo>
      <div className="mt-4">
        <CodeBlock lang="tsx" code={`<IconButton variant="ghost" aria-label="Settings" icon={<Settings />} />`} />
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
          <Chip intent="success" leadingIcon={<Check />}>Mastered</Chip>
          <Chip intent="warning">Review</Chip>
          <Chip intent="danger">Incorrect</Chip>
          <Chip intent="info">Hint</Chip>
          <Chip intent="brand" onDismiss={() => {}}>Algebra</Chip>
        </Demo>
      </div>
      <div className="mt-4">
        <CodeBlock lang="tsx" code={`<Chip intent="success" leadingIcon={<Check />}>Mastered</Chip>\n<Chip intent="brand" onDismiss={() => remove()}>Algebra</Chip>`} />
      </div>

      <GroupLabel>Input field</GroupLabel>
      <Demo>
        <div className="flex w-full max-w-md flex-col gap-3">
          <Input label="Search topics" placeholder="Try “quadratics”" leadingIcon={<Search />} />
          <Input label="Class code" placeholder="e.g. 7B-MATH" />
        </div>
      </Demo>
      <div className="mt-4">
        <CodeBlock lang="tsx" code={`<Input label="Search topics" placeholder="…" leadingIcon={<Search />} />`} />
      </div>

      <GroupLabel>Dropdown</GroupLabel>
      <Demo>
        <Menu>
          <MenuItem leadingIcon={<Sparkles />} active>Assign task</MenuItem>
          <MenuItem leadingIcon={<Check />}>Mark complete</MenuItem>
          <MenuItem leadingIcon={<Settings />}>Settings</MenuItem>
        </Menu>
        <Button variant="ghost" trailingIcon={<ChevronDown />}>Actions</Button>
      </Demo>
      <div className="mt-4">
        <CodeBlock lang="tsx" code={`<Menu>\n  <MenuItem leadingIcon={<Sparkles />} active>Assign task</MenuItem>\n  <MenuItem>Mark complete</MenuItem>\n</Menu>`} />
      </div>

      <GroupLabel>Question number pill</GroupLabel>
      <Demo>
        <Pill>1</Pill>
        <Pill intent="muted">2</Pill>
        <Pill intent="success" icon={<Check />} />
        <Pill intent="danger">12</Pill>
        <Pill intent="outline">Q4</Pill>
        <Pill icon={<Flame />}>3</Pill>
      </Demo>
      <div className="mt-4">
        <CodeBlock lang="tsx" code={`<Pill>1</Pill>\n<Pill intent="success" icon={<Check />} />`} />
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
            <Button variant="primary" size="sm" trailingIcon={<Sparkles />}>Continue</Button>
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
          <Toast intent="success" title="Saved" description="Your changes are live." icon={<Check />} />
          <Toast intent="warning" title="Heads up" description="Two questions still need review." icon={<AlertTriangle />} />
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
