import type { Meta, StoryObj } from '@storybook/react-vite';

function WelcomePage() {
  return (
    <div className="mx-auto max-w-4xl space-y-6 p-8">
      <h1 className="text-4xl font-bold text-surface-900">Welcome</h1>
      <p className="text-base leading-relaxed text-surface-700">
        X1 Design System is the shared UI foundation for building consistent, accessible, and
        scalable product interfaces.
      </p>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-lg border border-border bg-card p-5">
          <h2 className="mb-2 text-lg font-semibold text-surface-900">Start Here</h2>
          <ul className="list-disc space-y-1 pl-5 text-sm text-surface-700">
            <li>Read Getting Started</li>
            <li>Review Foundations</li>
            <li>Explore components by category</li>
          </ul>
        </div>
        <div className="rounded-lg border border-border bg-card p-5">
          <h2 className="mb-2 text-lg font-semibold text-surface-900">Documentation Model</h2>
          <p className="text-sm text-surface-700">
            Stories are the source of truth for component usage, behavior, and API examples.
          </p>
        </div>
      </div>
    </div>
  );
}

const meta = {
  title: 'Welcome',
  component: WelcomePage,
  tags: ['!autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
} satisfies Meta<typeof WelcomePage>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Welcome: Story = {};
