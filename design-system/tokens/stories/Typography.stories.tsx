import type { Meta, StoryObj } from '@storybook/react-vite';

const fontSizeTokens = [
  '--font-size-xs',
  '--font-size-sm',
  '--font-size-base',
  '--font-size-lg',
  '--font-size-xl',
  '--font-size-2xl',
  '--font-size-3xl',
  '--font-size-4xl',
  '--font-size-5xl',
];

function TypographyPage() {
  return (
    <div className="space-y-6 p-6">
      <h2 className="text-2xl font-semibold text-surface-900">Typography</h2>
      <p className="text-sm text-surface-700">
        Typography tokens define readable scale, hierarchy, and consistency across product surfaces.
      </p>

      <div className="space-y-3">
        {fontSizeTokens.map((token) => (
          <div key={token} className="rounded-md border border-border bg-white p-3">
            <p style={{ fontSize: `var(${token})`, lineHeight: 'var(--line-height-normal)' }}>
              The quick brown fox jumps over the lazy dog.
            </p>
            <p className="mt-2 font-mono text-xs text-surface-800">{token}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

const meta = {
  title: 'Foundations/Typography',
  component: TypographyPage,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: 'Typography scale tokens for text hierarchy and readability.',
      },
    },
  },
} satisfies Meta<typeof TypographyPage>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Typography: Story = {};
