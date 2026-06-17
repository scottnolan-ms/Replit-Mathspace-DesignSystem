import { useState } from "react";
import { Plus, Check, AlertTriangle, Sparkles } from "lucide-react";
import { Button, Chip, Badge, Card, CardHeader, CardBody, CardFooter, Toast } from "@/design-system";
import { DocsLayout, PageHeader, SectionTitle } from "@/components/docs/DocsLayout";
import { CodeBlock } from "@/components/docs/CodeBlock";

function Demo({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-center gap-3 rounded-xl border border-ms-line-subtle bg-ms-surface-lower p-6">
      {children}
    </div>
  );
}

export default function Components() {
  const [showToast, setShowToast] = useState(true);
  return (
    <DocsLayout>
      <PageHeader
        eyebrow="Components"
        title="Primitives"
        intro="Each primitive is built purely from design tokens — no Tailwind dependency — so it drops into any project that imports the system. Previews below are live."
      />

      <SectionTitle>Button</SectionTitle>
      <Demo>
        <Button variant="primary">Primary</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="danger">Danger</Button>
        <Button variant="primary" leadingIcon={<Plus className="h-4 w-4" />}>
          With icon
        </Button>
      </Demo>
      <div className="mt-3">
        <Demo>
          <Button variant="primary" size="sm">Small</Button>
          <Button variant="primary" size="md">Medium</Button>
          <Button variant="primary" size="lg">Large</Button>
        </Demo>
      </div>
      <div className="mt-4">
        <CodeBlock lang="tsx" code={`<Button variant="primary" size="md">Primary</Button>\n<Button variant="ghost" leadingIcon={<Plus />}>Add</Button>`} />
      </div>

      <SectionTitle>Chip</SectionTitle>
      <Demo>
        <Chip>Default</Chip>
        <Chip intent="brand">Brand</Chip>
        <Chip intent="success" leadingIcon={<Check className="h-3.5 w-3.5" />}>Mastered</Chip>
        <Chip intent="warning">Review</Chip>
        <Chip intent="danger">Incorrect</Chip>
        <Chip intent="info">Hint</Chip>
        <Chip intent="brand" onDismiss={() => {}}>Dismissable</Chip>
      </Demo>
      <div className="mt-4">
        <CodeBlock lang="tsx" code={`<Chip intent="success" leadingIcon={<Check />}>Mastered</Chip>\n<Chip intent="brand" onDismiss={() => remove()}>Algebra</Chip>`} />
      </div>

      <SectionTitle>Badge</SectionTitle>
      <Demo>
        <Badge intent="neutral">Neutral</Badge>
        <Badge intent="brand">New</Badge>
        <Badge intent="success">Active</Badge>
        <Badge intent="warning">Pending</Badge>
        <Badge intent="danger">Overdue</Badge>
        <Badge intent="info">Beta</Badge>
      </Demo>
      <div className="mt-4">
        <CodeBlock lang="tsx" code={`<Badge intent="success">Active</Badge>`} />
      </div>

      <SectionTitle>Card</SectionTitle>
      <div className="grid gap-4 sm:grid-cols-2">
        <Card elevation={1}>
          <CardHeader>
            <div className="flex items-center justify-between">
              <span className="font-ms-heading font-extrabold text-ms-text">Linear equations</span>
              <Badge intent="success">Mastered</Badge>
            </div>
          </CardHeader>
          <CardBody>
            <p className="text-sm text-ms-text-muted">
              Solve for x across single and multi-step equations with confidence.
            </p>
          </CardBody>
          <CardFooter>
            <Button variant="primary" size="sm" trailingIcon={<Sparkles className="h-4 w-4" />}>
              Continue
            </Button>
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

      <SectionTitle>Toast</SectionTitle>
      <Demo>
        <div className="flex flex-col gap-3">
          <Toast intent="success" title="Saved" description="Your changes are live." icon={<Check className="h-4 w-4" />} />
          <Toast
            intent="warning"
            title="Heads up"
            description="Two questions still need review."
            icon={<AlertTriangle className="h-4 w-4" />}
          />
          {showToast && (
            <Toast intent="info" title="Dismissable" description="Click the × to close." onClose={() => setShowToast(false)} />
          )}
          {!showToast && (
            <Button variant="ghost" size="sm" onClick={() => setShowToast(true)}>
              Reset toast
            </Button>
          )}
        </div>
      </Demo>
      <div className="mt-4">
        <CodeBlock lang="tsx" code={`<Toast intent="success" title="Saved" description="Your changes are live." onClose={close} />`} />
      </div>
    </DocsLayout>
  );
}
