import type { Meta, StoryObj } from '@storybook/react-vite';

function GettingStartedPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-6 p-8">
      <h1 className="text-4xl font-bold text-surface-900">Getting Started</h1>
      <p className="text-base leading-relaxed text-surface-700">
        Install the package, import tokens, and start building UI with component categories.
      </p>

      <section className="space-y-3 rounded-lg border border-border bg-card p-5">
        <h2 className="text-lg font-semibold text-surface-900">1. Install Package</h2>
        <pre className="overflow-x-auto rounded-md bg-surface-900 p-3 text-sm text-white">
          <code>pnpm add @d4ai/x1compoenents</code>
        </pre>
      </section>

      <section className="space-y-3 rounded-lg border border-border bg-card p-5">
        <h2 className="text-lg font-semibold text-surface-900">2. Import Tokens</h2>
        <pre className="overflow-x-auto rounded-md bg-surface-900 p-3 text-sm text-white">
          <code>import '@d4ai/x1compoenents/tokens';</code>
        </pre>
      </section>

      <section className="space-y-3 rounded-lg border border-border bg-card p-5">
        <h2 className="text-lg font-semibold text-surface-900">3. Use Components</h2>
        <pre className="overflow-x-auto rounded-md bg-surface-900 p-3 text-sm text-white">
          <code>{`import { Button } from '@d4ai/x1compoenents/core';
import { Dialog } from '@d4ai/x1compoenents/overlays';
import { Tabs } from '@d4ai/x1compoenents/navigation';`}</code>
        </pre>
      </section>
    </div>
  );
}

const meta = {
  title: 'Getting Started',
  component: GettingStartedPage,
  tags: ['!autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
} satisfies Meta<typeof GettingStartedPage>;

export default meta;
type Story = StoryObj<typeof meta>;

export const GettingStarted: Story = {};
