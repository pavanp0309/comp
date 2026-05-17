import type { Meta, StoryObj } from '@storybook/react-vite';

const spacingTokens = [
  '--spacing-0',
  '--spacing-1',
  '--spacing-2',
  '--spacing-3',
  '--spacing-4',
  '--spacing-6',
  '--spacing-8',
  '--spacing-10',
  '--spacing-12',
  '--spacing-16',
  '--spacing-20',
  '--spacing-24',
];

function SpacingPage() {
  return (
    <div className="space-y-6 p-6">
      <h2 className="text-2xl font-semibold text-surface-900">Spacing</h2>
      <p className="text-sm text-surface-700">
        Spacing tokens provide consistent rhythm for padding, margin, and layout gaps.
      </p>
      <div className="space-y-3 rounded-lg border border-border bg-card p-4">
        {spacingTokens.map((token) => (
          <div key={token} className="flex items-center gap-3">
            <span className="w-28 font-mono text-xs text-surface-800">{token}</span>
            <div
              className="h-3 rounded bg-primary"
              style={{ width: `var(${token})`, minWidth: '1px' }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

const meta = {
  title: 'Foundations/Spacing',
  component: SpacingPage,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: 'Spacing token scale used to keep layout and component rhythm predictable.',
      },
    },
  },
} satisfies Meta<typeof SpacingPage>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Spacing: Story = {};
