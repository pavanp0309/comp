import type { Meta, StoryObj } from '@storybook/react-vite';
import { ScrollArea } from './ScrollArea';

const meta = {
  title: 'Layout/ScrollArea',
  component: ScrollArea,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Reusable scroll container for vertical, horizontal, or bi-directional overflow regions.',
      },
    },
  },
} satisfies Meta<typeof ScrollArea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Vertical: Story = {
  args: {
    axis: 'y',
    className: 'h-52 w-80 rounded-md border border-border bg-card p-3',
    children: (
      <div className="space-y-2 text-sm text-subtle">
        {Array.from({ length: 18 }, (_, i) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: static generated rows with no identity
          <div key={i} className="rounded bg-muted px-2 py-1.5">
            Row {i + 1}
          </div>
        ))}
      </div>
    ),
  },
  parameters: {
    docs: {
      source: {
        code: `import { ScrollArea, type ScrollAreaProps } from '@d4ai/x1compoenents/layout';

const props: ScrollAreaProps = {
  axis: 'y',
  className: 'h-52 w-80 rounded-md border p-3',
};

export function ScrollAreaExample() {
  const items = Array.from({ length: 18 }, (_, i) => \`Row \${i + 1}\`);

  return (
    <ScrollArea {...props}>
      <div className="space-y-2 text-sm">
        {items.map((item) => (
          <div key={item} className="rounded bg-muted px-2 py-1.5">{item}</div>
        ))}
      </div>
    </ScrollArea>
  );
}`,
      },
    },
  },
};

export const Horizontal: Story = {
  args: {
    axis: 'x',
    className: 'w-80 rounded-md border border-border bg-card p-3',
    children: (
      <div className="flex min-w-[900px] gap-2 text-sm text-subtle">
        {Array.from({ length: 12 }, (_, i) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: static generated items with no identity
          <div key={i} className="rounded bg-muted px-3 py-1.5">
            Item {i + 1}
          </div>
        ))}
      </div>
    ),
  },
};
