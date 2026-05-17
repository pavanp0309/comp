import type { Meta, StoryObj } from '@storybook/react-vite';
import { Container } from './Container';
import { Divider } from './Divider';
import { Col, Grid } from './Grid';
import { Spacer } from './Spacer';
import { HStack, VStack } from './Stack';

/**
 * Composite stories showing all layout primitives working together.
 * These are the real-world patterns you'll reach for day-to-day.
 */
const meta = {
  title: 'Layout/Patterns',
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'Real-world composition patterns using Container, Grid, Col, Stack, HStack, VStack, Spacer, and Divider together.',
      },
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj;

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

const Placeholder = ({
  label,
  height = 'h-full',
  color = 'bg-slate-100',
  textColor = 'text-slate-500',
}: {
  label: string;
  height?: string;
  color?: string;
  textColor?: string;
}) => (
  <div
    className={`${color} ${textColor} ${height} flex items-center justify-center rounded text-sm font-medium border border-slate-200 p-4`}
  >
    {label}
  </div>
);

// ---------------------------------------------------------------------------
// 1. Full page shell
// ---------------------------------------------------------------------------

export const PageShell: Story = {
  name: 'Page Shell',
  parameters: {
    docs: {
      description: {
        story:
          'Complete page skeleton: sticky header, responsive content + sidebar grid, footer. Uses `Container`, `HStack`, `Spacer`, `Grid`, `Col`, `Divider`, and `VStack`.',
      },
    },
  },
  render: () => (
    <VStack className="min-h-screen bg-white">
      {/* Header */}
      <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
        <Container size="xl" px={6}>
          <HStack align="center" gap={6} className="h-14">
            <span className="font-bold text-slate-900 text-lg">Brand</span>
            <Divider orientation="vertical" className="bg-slate-200" />
            <HStack gap={5} align="center">
              <a href="/" className="text-sm text-slate-600 hover:text-slate-900">
                Product
              </a>
              <a href="/" className="text-sm text-slate-600 hover:text-slate-900">
                Pricing
              </a>
              <a href="/" className="text-sm text-slate-600 hover:text-slate-900">
                Docs
              </a>
            </HStack>
            <Spacer />
            <HStack gap={3} align="center">
              <button
                type="button"
                className="text-sm text-slate-600 hover:text-slate-900 px-3 py-1.5"
              >
                Sign in
              </button>
              <button
                type="button"
                className="text-sm bg-slate-900 text-white px-4 py-1.5 rounded-md hover:bg-slate-700"
              >
                Get started
              </button>
            </HStack>
          </HStack>
        </Container>
      </header>

      {/* Main content */}
      <Container size="xl" px={6} py={8} as="main">
        <Grid cols={{ base: 1, lg: 12 }} colGap={8} rowGap={6}>
          {/* Primary content — 8 cols */}
          <Col span={{ base: 1, lg: 8 }} as="article">
            <VStack gap={6}>
              <Placeholder
                label="Hero / Page title"
                height="h-40"
                color="bg-blue-50"
                textColor="text-blue-600"
              />
              <Placeholder label="Content block" height="h-32" />
              <Grid cols={2} gutter={4}>
                <Col span={1}>
                  <Placeholder
                    label="Card A"
                    height="h-28"
                    color="bg-purple-50"
                    textColor="text-purple-600"
                  />
                </Col>
                <Col span={1}>
                  <Placeholder
                    label="Card B"
                    height="h-28"
                    color="bg-purple-50"
                    textColor="text-purple-600"
                  />
                </Col>
              </Grid>
              <Placeholder label="More content" height="h-24" />
            </VStack>
          </Col>

          {/* Sidebar — 4 cols */}
          <Col span={{ base: 1, lg: 4 }} as="aside">
            <VStack gap={4}>
              <Placeholder
                label="Sidebar widget"
                height="h-36"
                color="bg-amber-50"
                textColor="text-amber-700"
              />
              <Divider />
              <Placeholder
                label="Related links"
                height="h-28"
                color="bg-amber-50"
                textColor="text-amber-700"
              />
            </VStack>
          </Col>
        </Grid>
      </Container>

      <Spacer />

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-slate-50">
        <Container size="xl" px={6} py={6}>
          <HStack align="center">
            <span className="text-sm text-slate-500">© 2026 Brand Inc.</span>
            <Spacer />
            <HStack gap={4}>
              <a href="/" className="text-sm text-slate-400 hover:text-slate-600">
                Privacy
              </a>
              <a href="/" className="text-sm text-slate-400 hover:text-slate-600">
                Terms
              </a>
              <a href="/" className="text-sm text-slate-400 hover:text-slate-600">
                Contact
              </a>
            </HStack>
          </HStack>
        </Container>
      </footer>
    </VStack>
  ),
};

// ---------------------------------------------------------------------------
// 2. Dashboard layout
// ---------------------------------------------------------------------------

export const DashboardLayout: Story = {
  name: 'Dashboard Layout',
  parameters: {
    docs: {
      description: {
        story:
          'Fixed sidebar + scrollable main area. Uses `HStack` for the outer shell and `VStack` for each column.',
      },
    },
  },
  render: () => (
    <HStack className="h-[540px] bg-slate-100 rounded overflow-hidden">
      {/* Sidebar */}
      <VStack gap={1} className="w-56 shrink-0 bg-slate-900 p-4 h-full">
        <span className="font-bold text-white text-base mb-4">Dashboard</span>
        {['Overview', 'Analytics', 'Reports', 'Users', 'Settings'].map((item) => (
          <button
            key={item}
            type="button"
            className="text-left text-sm text-slate-400 hover:text-white hover:bg-slate-800 px-3 py-2 rounded w-full"
          >
            {item}
          </button>
        ))}
        <Spacer />
        <Divider className="bg-slate-700" />
        <button
          type="button"
          className="text-left text-sm text-slate-500 hover:text-white px-3 py-2 rounded w-full"
        >
          Sign out
        </button>
      </VStack>

      {/* Main */}
      <VStack gap={6} className="flex-1 p-6 overflow-y-auto bg-white">
        <HStack align="center">
          <h1 className="text-xl font-bold text-slate-900">Overview</h1>
          <Spacer />
          <button type="button" className="text-sm bg-slate-900 text-white px-4 py-2 rounded-md">
            Export
          </button>
        </HStack>

        <Grid cols={{ base: 1, sm: 2, lg: 4 }} gutter={4}>
          {['Revenue', 'Users', 'Conversion', 'Avg. Order'].map((metric, i) => (
            <Col key={metric} span={1}>
              <Placeholder
                label={metric}
                height="h-24"
                color={['bg-blue-50', 'bg-purple-50', 'bg-green-50', 'bg-amber-50'][i]}
                textColor={
                  ['text-blue-600', 'text-purple-600', 'text-green-600', 'text-amber-600'][i]
                }
              />
            </Col>
          ))}
        </Grid>

        <Grid cols={{ base: 1, lg: 3 }} gutter={4}>
          <Col span={{ base: 1, lg: 2 }}>
            <Placeholder label="Chart" height="h-48" />
          </Col>
          <Col span={{ base: 1, lg: 1 }}>
            <Placeholder label="Recent Activity" height="h-48" color="bg-slate-50" />
          </Col>
        </Grid>
      </VStack>
    </HStack>
  ),
};

// ---------------------------------------------------------------------------
// 3. Settings page layout
// ---------------------------------------------------------------------------

export const SettingsPage: Story = {
  name: 'Settings Page',
  parameters: {
    docs: {
      description: {
        story:
          'Two-column settings layout: nav list left, form content right. Uses `Divider` as a visual separator between sections.',
      },
    },
  },
  render: () => (
    <Container size="lg" px={6} py={8}>
      <VStack gap={2} className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Settings</h1>
        <p className="text-sm text-slate-500">Manage your account preferences.</p>
      </VStack>

      <Divider className="mb-6" />

      <Grid cols={{ base: 1, md: 4 }} gutter={8}>
        {/* Nav */}
        <Col span={{ base: 1, md: 1 }}>
          <VStack gap={1}>
            {['Profile', 'Security', 'Notifications', 'Billing', 'Integrations'].map((item, i) => (
              <button
                key={item}
                type="button"
                className={`text-left text-sm px-3 py-2 rounded w-full ${
                  i === 0
                    ? 'bg-slate-100 text-slate-900 font-medium'
                    : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                {item}
              </button>
            ))}
          </VStack>
        </Col>

        {/* Content */}
        <Col span={{ base: 1, md: 3 }}>
          <VStack gap={6}>
            <Placeholder label="Profile fields" height="h-40" color="bg-slate-50" />
            <Divider />
            <Placeholder
              label="Danger zone"
              height="h-24"
              color="bg-red-50"
              textColor="text-red-500"
            />
            <HStack justify="end" gap={3}>
              <button
                type="button"
                className="text-sm px-4 py-2 border border-slate-200 rounded hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="button"
                className="text-sm px-4 py-2 bg-slate-900 text-white rounded hover:bg-slate-700"
              >
                Save changes
              </button>
            </HStack>
          </VStack>
        </Col>
      </Grid>
    </Container>
  ),
};

// ---------------------------------------------------------------------------
// 4. Card grid
// ---------------------------------------------------------------------------

export const CardGrid: Story = {
  name: 'Card Grid',
  parameters: {
    docs: {
      description: {
        story:
          'Responsive card grid using `Grid` + `Col`. Cards use `VStack` internally. A `Stack` with `wrap` handles tag badges.',
      },
    },
  },
  render: () => {
    const cards = [
      { title: 'Getting Started', tags: ['Guide', 'Beginner'], color: 'bg-blue-500' },
      { title: 'API Reference', tags: ['API', 'Advanced'], color: 'bg-purple-500' },
      { title: 'Component Library', tags: ['UI', 'React'], color: 'bg-pink-500' },
      { title: 'Design Tokens', tags: ['CSS', 'Tailwind'], color: 'bg-amber-500' },
      { title: 'Form Module', tags: ['Forms', 'Validation'], color: 'bg-green-500' },
      { title: 'Data Table', tags: ['Table', 'Sorting'], color: 'bg-teal-500' },
    ];

    return (
      <Container size="xl" px={6} py={8}>
        <HStack align="center" className="mb-6">
          <VStack gap={1}>
            <h2 className="text-xl font-bold text-slate-900">Documentation</h2>
            <p className="text-sm text-slate-500">6 articles</p>
          </VStack>
          <Spacer />
          <button type="button" className="text-sm px-4 py-2 bg-slate-900 text-white rounded">
            New article
          </button>
        </HStack>

        <Grid cols={{ base: 1, sm: 2, lg: 3 }} gutter={5}>
          {cards.map((card) => (
            <Col key={card.title} span={1}>
              <VStack
                gap={3}
                className="border border-slate-200 rounded-lg p-5 h-full hover:shadow-md transition-shadow"
              >
                <div className={`w-8 h-8 rounded ${card.color}`} />
                <VStack gap={1}>
                  <h3 className="font-semibold text-slate-900 text-sm">{card.title}</h3>
                  <p className="text-xs text-slate-500">Lorem ipsum dolor sit amet consectetur.</p>
                </VStack>
                <Spacer />
                <HStack gap={2} wrap>
                  {card.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </HStack>
              </VStack>
            </Col>
          ))}
        </Grid>
      </Container>
    );
  },
};

// ---------------------------------------------------------------------------
// 5. Primitive showcase — all in one
// ---------------------------------------------------------------------------

export const PrimitiveShowcase: Story = {
  name: 'Primitive Showcase',
  parameters: {
    docs: {
      description: {
        story:
          'Every layout primitive on one canvas: Container, Grid, Col, Stack, HStack, VStack, Spacer, Divider.',
      },
    },
  },
  render: () => (
    <Container size="xl" px={6} py={8}>
      <VStack gap={8}>
        {/* Container + Stack */}
        <section>
          <p className="text-xs font-mono text-slate-400 mb-2">Container + VStack</p>
          <VStack gap={3} className="p-4 border rounded bg-slate-50">
            <div className="h-8 bg-blue-200 rounded" />
            <div className="h-8 bg-blue-200 rounded" />
            <div className="h-8 bg-blue-200 rounded" />
          </VStack>
        </section>

        <Divider />

        {/* HStack + Spacer */}
        <section>
          <p className="text-xs font-mono text-slate-400 mb-2">HStack + Spacer</p>
          <HStack align="center" className="p-4 border rounded bg-slate-50">
            <div className="px-4 py-2 bg-purple-200 rounded text-xs">Start</div>
            <Spacer />
            <div className="px-4 py-2 bg-purple-200 rounded text-xs">End</div>
          </HStack>
        </section>

        <Divider />

        {/* Grid + Col */}
        <section>
          <p className="text-xs font-mono text-slate-400 mb-2">Grid cols=12 + Col spans</p>
          <Grid cols={12} gutter={3}>
            {[12, 8, 4, 6, 6, 4, 4, 4, 3, 3, 3, 3].map((span, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: index is stable for static story data
              <Col key={i} span={span as 1}>
                <div className="bg-pink-200 p-2 rounded text-xs text-center">{span}</div>
              </Col>
            ))}
          </Grid>
        </section>

        <Divider />

        {/* Divider orientations */}
        <section>
          <p className="text-xs font-mono text-slate-400 mb-2">Dividers</p>
          <VStack gap={3}>
            <Divider />
            <HStack align="center" className="h-8">
              <span className="text-xs text-slate-500">Left</span>
              <Divider orientation="vertical" className="mx-4" />
              <span className="text-xs text-slate-500">Right</span>
            </HStack>
            <Divider />
          </VStack>
        </section>
      </VStack>
    </Container>
  ),
};
