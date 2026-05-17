import { ScrollArea } from '@d4ai/x1compoenents/layout';
import { Section } from '../shared';

const ContentBox = ({ i }: { i: number }) => (
  <div className="flex items-center gap-3 rounded-lg border bg-card p-3 shadow-sm">
    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
      {i}
    </div>
    <div className="space-y-1">
      <div className="h-2 w-24 rounded bg-muted" />
      <div className="h-2 w-16 rounded bg-muted/60" />
    </div>
  </div>
);

export function ScrollAreaDemo() {
  return (
    <div className="space-y-12">
      <Section
        title="Vertical Scrolling"
        description="The default behavior (axis='y'). Constrains long content within a fixed height."
      >
        <div className="max-w-sm overflow-hidden rounded-xl border bg-background shadow-sm">
          <div className="border-b bg-muted/30 px-4 py-2 text-xs font-semibold uppercase text-subtle">
            Notifications
          </div>
          <ScrollArea axis="y" className="h-[320px] p-4">
            <div className="space-y-3">
              {Array.from({ length: 15 }).map((_, i) => (
                <ContentBox key={`notification-${i + 1}`} i={i + 1} />
              ))}
            </div>
          </ScrollArea>
        </div>
      </Section>

      <Section
        title="Horizontal Overflow"
        description="Use axis='x' for carousels, wide tables, or tab lists that exceed container width."
      >
        <ScrollArea axis="x" className="w-full rounded-xl border bg-slate-50 p-4">
          <div className="flex gap-4 pb-2">
            {Array.from({ length: 10 }).map((_, i) => {
              return <ContentBox key={`notification-${i + 1}`} i={i + 1} />;
            })}
          </div>
        </ScrollArea>
      </Section>
    </div>
  );
}
