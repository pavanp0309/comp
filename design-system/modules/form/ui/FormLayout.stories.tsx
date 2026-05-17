import type { Meta, StoryObj } from '@storybook/react-vite';

function FormLayoutDocsPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-8 p-6">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold text-default">Form Layout API</h1>
        <p className="text-sm text-subtle">
          Two orthogonal axes: <code>formDirection</code> controls label placement (vertical = top,
          horizontal = inline left); <code>columns</code> controls the outer grid. Configure from
          schema using <code>layout</code>, <code>sections</code>, and field-level{' '}
          <code>ui.colSpan</code>.
        </p>
      </header>

      <section className="rounded-lg border border-border bg-card p-5">
        <h2 className="mb-3 text-lg font-semibold text-default">Form-Level Options</h2>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border text-subtle">
                <th className="py-2 pr-4 font-medium">Key</th>
                <th className="py-2 pr-4 font-medium">Type</th>
                <th className="py-2 font-medium">Purpose</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-border/60">
                <td className="py-2 pr-4 font-mono">layout.formDirection</td>
                <td className="py-2 pr-4 font-mono">'vertical' | 'horizontal'</td>
                <td className="py-2">
                  Label placement within each field. <code>vertical</code> = label above input;{' '}
                  <code>horizontal</code> = label inline left (fixed 160px column).
                </td>
              </tr>
              <tr className="border-b border-border/60">
                <td className="py-2 pr-4 font-mono">layout.columns</td>
                <td className="py-2 pr-4 font-mono">number | responsive object</td>
                <td className="py-2">
                  Grid column count by breakpoint. Orthogonal to <code>formDirection</code>.
                </td>
              </tr>
              <tr className="border-b border-border/60">
                <td className="py-2 pr-4 font-mono">layout.density</td>
                <td className="py-2 pr-4 font-mono">'comfortable' | 'compact'</td>
                <td className="py-2">
                  Vertical spacing between label and input (vertical mode only).
                </td>
              </tr>
              <tr>
                <td className="py-2 pr-4 font-mono">layout.rowGap / colGap</td>
                <td className="py-2 pr-4 font-mono">'sm' | 'md' | 'lg'</td>
                <td className="py-2">Grid row/column gaps between fields.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="rounded-lg border border-border bg-card p-5">
        <h2 className="mb-3 text-lg font-semibold text-default">Section Options</h2>
        <p className="mb-3 text-sm text-subtle">
          Use `sections[]` to group fields and optionally override columns/gaps/density per group.
        </p>
        <pre className="overflow-x-auto rounded-md bg-muted p-3 text-xs text-default">
          <code>{`sections: [
  { id: 'profile', title: 'Profile', columns: { base: 1, md: 2 } },
  { id: 'security', title: 'Security', columns: { base: 1, md: 3 }, density: 'compact' },
]

fields: [
  { name: 'firstName', type: 'text', section: 'profile' },
  { name: 'twoFactor', type: 'switch', section: 'security' },
]`}</code>
        </pre>
      </section>

      <section className="rounded-lg border border-border bg-card p-5">
        <h2 className="mb-3 text-lg font-semibold text-default">Field Options</h2>
        <p className="mb-3 text-sm text-subtle">
          Use `ui.colSpan` for responsive width inside the current section/form grid.
        </p>
        <pre className="overflow-x-auto rounded-md bg-muted p-3 text-xs text-default">
          <code>{`{
  name: 'description',
  type: 'textarea',
  ui: {
    colSpan: { base: 1, md: 2, lg: 3 },
    width: 'full',
    helperText: 'Visible in listings.'
  }
}`}</code>
        </pre>
      </section>
    </div>
  );
}

const meta = {
  title: 'Form/Layout',
  component: FormLayoutDocsPage,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'Reference for schema-driven form layout options: direction, columns, sections, and field colSpan.',
      },
    },
  },
} satisfies Meta<typeof FormLayoutDocsPage>;

export default meta;
type Story = StoryObj<typeof meta>;

export const LayoutReference: Story = {};
