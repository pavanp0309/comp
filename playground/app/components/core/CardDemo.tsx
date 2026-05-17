import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@d4ai/x1compoenents/core';
import { CreditCard, Share2 } from 'lucide-react';
import { Section } from '../shared';

const COMPOSITION_CARDS = [
  {
    id: 'sub-plan',
    variant: 'elevated',
    title: 'Subscription Plan',
    description: 'You are currently on the Pro Plan.',
    icon: <CreditCard size={20} />,
    content: (
      <div className="p-4 rounded-lg bg-muted/50 border border-border/50">
        <div className="flex justify-between items-center text-sm">
          <span className="text-subtle">Next billing date</span>
          <span className="font-medium">April 24, 2026</span>
        </div>
      </div>
    ),
    footer: {
      align: 'between',
      divided: true,
      actions: [
        { label: 'View Invoices', variant: 'ghost' },
        { label: 'Manage Plan', variant: 'primary' },
      ],
    },
  },
  {
    id: 'sys-status',
    variant: 'outlined',
    title: 'System Status',
    content: (
      <>
        <div className="flex items-center gap-2 text-sm text-success">
          <div className="h-2 w-2 rounded-full bg-success animate-pulse" />
          All systems operational
        </div>
        <p className="mt-2 text-sm text-subtle">
          Verified across 12 global regions. Latency is within normal parameters.
        </p>
      </>
    ),
    footer: {
      align: 'end',
      actions: [{ label: 'View Logs', variant: 'outline', fullWidth: true }],
    },
  },
] as const;

const CARD_VARIANTS = [
  {
    id: 'v1',
    variant: 'elevated',
    label: 'Elevated',
    sub: 'Floating effect',
    color: 'text-primary',
  },
  { id: 'v2', variant: 'outlined', label: 'Outlined', sub: 'Structural', color: 'text-default' },
  { id: 'v3', variant: 'flat', label: 'Flat', sub: 'Subtle bg', color: 'text-default' },
  { id: 'v4', variant: 'ghost', label: 'Ghost', sub: 'No chrome', color: 'text-default' },
] as const;

const RADIUS_TOKENS = ['none', 'sm', 'md', 'lg', 'xl'] as const;

export function CardDemo() {
  return (
    <div className="space-y-12 p-6">
      {/* ── 1. Composition ── */}
      <Section title="Composition" description="Using Header, Content, and Footer together.">
        <div className="grid gap-6 md:grid-cols-2">
          {COMPOSITION_CARDS.map((cfg) => (
            <Card key={cfg.id} variant={cfg.variant} className="w-full">
              <CardHeader className="flex flex-row items-start justify-between">
                <div className="space-y-1">
                  <CardTitle>{cfg.title}</CardTitle>
                  {cfg.description && <CardDescription>{cfg.description}</CardDescription>}
                </div>
                {cfg.icon && (
                  <div className="p-2 bg-primary/10 rounded-lg text-primary">{cfg.icon}</div>
                )}
              </CardHeader>
              <CardContent>{cfg.content}</CardContent>
              <CardFooter divided={cfg.footer.divided} align={cfg.footer.align}>
                {cfg.footer.actions.map((action, idx) => (
                  <Button
                    key={`${idx}-button-index`}
                    variant={action.variant}
                    size="sm"
                    className={action.fullWidth ? 'w-full' : ''}
                  >
                    {action.label}
                  </Button>
                ))}
              </CardFooter>
            </Card>
          ))}
        </div>
      </Section>

      {/* ── 2. Variant Showcase ── */}
      <Section title="Variants" description="Different surface styles for various contexts.">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {CARD_VARIANTS.map((cfg) => (
            <Card key={cfg.id} variant={cfg.variant}>
              <CardContent className="py-6 text-center">
                <p className={`text-xs font-bold uppercase tracking-widest mb-1 ${cfg.color}`}>
                  {cfg.label}
                </p>
                <p className="text-xs text-subtle">{cfg.sub}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>

      {/* ── 3. Flush Content ── */}
      <Section title="Flush Content" description="Perfect for full-bleed images, maps, or charts.">
        <Card variant="outlined" className="max-w-md overflow-hidden">
          <CardContent flush>
            <div className="aspect-video bg-gradient-to-tr from-slate-800 to-slate-900 flex items-center justify-center relative">
              <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--color-primary)_0%,_transparent_70%)]" />
              <Share2 size={48} className="text-white/20" />
            </div>
          </CardContent>
          <CardHeader className="py-2">
            <CardTitle>Project: Orion</CardTitle>
            <CardDescription>Collaborative space for the architecture team.</CardDescription>
          </CardHeader>
          <CardFooter divided align="end">
            <Button variant="ghost" size="sm">
              Ignore
            </Button>
            <Button size="sm">Join Project</Button>
          </CardFooter>
        </Card>
      </Section>

      {/* ── 4. Radius Tokens ── */}
      <Section title="Radius Tokens" description="Control the corner rounding via the radius prop.">
        <div className="flex flex-wrap gap-4">
          {RADIUS_TOKENS.map((r) => (
            <Card
              key={r}
              radius={r}
              variant="outlined"
              className="w-24 h-24 flex items-center justify-center bg-card shadow-sm"
            >
              <span className="text-xs font-mono font-bold uppercase">{r}</span>
            </Card>
          ))}
        </div>
      </Section>
    </div>
  );
}
