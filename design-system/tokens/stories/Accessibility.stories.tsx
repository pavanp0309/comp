import type { Meta, StoryObj } from '@storybook/react-vite';

function AccessibilityPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-6 p-8">
      <h1 className="text-4xl font-bold text-surface-900">Accessibility</h1>
      <p className="text-base leading-relaxed text-surface-700">
        Accessibility is a baseline requirement, not an enhancement. Components in this system are
        built with keyboard support, semantic roles, and focus visibility in mind.
      </p>

      <section className="rounded-lg border border-border bg-card p-5">
        <h2 className="mb-3 text-lg font-semibold text-surface-900">Component Checklist</h2>
        <ul className="list-disc space-y-1 pl-5 text-sm text-surface-700">
          <li>Interactive controls are keyboard operable.</li>
          <li>Focus state is clearly visible.</li>
          <li>Disabled state is both visual and semantic.</li>
          <li>ARIA labels/descriptions are provided where needed.</li>
          <li>Color is not the only signal for state or status.</li>
        </ul>
      </section>

      <section className="rounded-lg border border-border bg-card p-5">
        <h2 className="mb-3 text-lg font-semibold text-surface-900">Testing Guidance</h2>
        <ul className="list-disc space-y-1 pl-5 text-sm text-surface-700">
          <li>Use Storybook a11y addon checks during development.</li>
          <li>Include keyboard behavior stories for interactive components.</li>
          <li>Prefer behavior tests over implementation-detail tests.</li>
        </ul>
      </section>
    </div>
  );
}

const meta = {
  title: 'Foundations/Accessibility',
  component: AccessibilityPage,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'Accessibility principles and implementation checklist for all design-system components.',
      },
    },
  },
} satisfies Meta<typeof AccessibilityPage>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Accessibility: Story = {};
