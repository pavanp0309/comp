import type { Meta, StoryObj } from '@storybook/react-vite';

const shadowTokens = [
  '--shadow-sm',
  '--shadow-base',
  '--shadow-md',
  '--shadow-lg',
  '--shadow-xl',
  '--shadow-2xl',
  '--shadow-inner',
];

function ShadowsPage() {
  return (
    <div className="space-y-6 p-6">
      <h2 className="text-2xl font-semibold text-surface-900">Shadows</h2>
      <p className="text-sm text-surface-700">
        Shadow tokens define elevation hierarchy for cards, popovers, dialogs, and overlays.
      </p>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
        {shadowTokens.map((token) => (
          <div key={token} className="rounded-md border border-border bg-white p-3">
            <div className="mb-2 h-12 rounded-md bg-white" style={{ boxShadow: `var(${token})` }} />
            <p className="font-mono text-xs text-surface-800">{token}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

const meta = {
  title: 'Foundations/Shadows',
  component: ShadowsPage,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: 'Shadow token scale for controlled elevation and depth.',
      },
    },
  },
} satisfies Meta<typeof ShadowsPage>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Shadows: Story = {};
