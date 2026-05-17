import type { Meta, StoryObj } from '@storybook/react-vite';

function ThemeCard({ title, className }: { title: string; className?: string }) {
  return (
    <div className={className}>
      <div className="rounded-xl border border-border bg-card p-5 text-card-foreground shadow-sm">
        <h3 className="mb-2 text-lg font-semibold">{title}</h3>
        <p className="mb-4 text-sm text-muted-foreground">
          Semantic tokens adapt by scope while component classes stay the same.
        </p>
        <div className="mb-4 flex flex-wrap items-center gap-2">
          <span className="rounded-md bg-primary px-3 py-1 text-xs font-medium text-primary-foreground">
            Primary
          </span>
          <span className="rounded-md bg-surface px-3 py-1 text-xs font-medium text-foreground">
            Surface
          </span>
          <span className="rounded-md bg-success px-3 py-1 text-xs font-medium text-success-foreground">
            Success
          </span>
        </div>
        <div className="rounded-md border border-input bg-background p-3">
          <span className="text-sm text-foreground">Input surface preview</span>
        </div>
      </div>
    </div>
  );
}

function ThemingPage() {
  return (
    <div className="space-y-4 bg-background p-6 text-foreground">
      <p className="text-sm text-muted-foreground">
        Tailwind v4 token strategy: keep `@theme static` token definitions and apply dark mode by
        scoped CSS variable overrides.
      </p>
      <div className="grid gap-4 md:grid-cols-2">
        <ThemeCard title="Light Scope (default)" />
        <ThemeCard title="Dark Scope (.theme-dark)" className="theme-dark rounded-xl" />
      </div>
    </div>
  );
}

const meta = {
  title: 'Foundations/Theming',
  component: ThemingPage,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'Theme scopes use semantic token overrides so components keep stable utility classes across light and dark contexts.',
      },
    },
  },
} satisfies Meta<typeof ThemingPage>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Theming: Story = {};
