import type { Meta, StoryObj } from '@storybook/react-vite';

const radiusTokens = [
  '--radius-none',
  '--radius-sm',
  '--radius-base',
  '--radius-md',
  '--radius-lg',
  '--radius-xl',
  '--radius-2xl',
  '--radius-3xl',
  '--radius-full',
];

function RadiiPage() {
  return (
    <div className="space-y-6 p-6">
      <h2 className="text-2xl font-semibold text-surface-900">Round Corners</h2>
      <p className="text-sm text-surface-700">
        Radius tokens keep corner styles consistent from sharp utility surfaces to softer cards and
        pills.
      </p>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5">
        {radiusTokens.map((token) => (
          <div key={token} className="rounded-md border border-border bg-white p-3">
            <div
              className="mb-2 h-12 w-full border border-border bg-surface-100"
              style={{ borderRadius: `var(${token})` }}
            />
            <p className="font-mono text-xs text-surface-800">{token}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

const meta = {
  title: 'Foundations/Radii',
  component: RadiiPage,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: 'Radius tokens for consistent corner treatment across components and layouts.',
      },
    },
  },
} satisfies Meta<typeof RadiiPage>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Radii: Story = {};
