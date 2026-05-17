import type { Meta, StoryObj } from '@storybook/react-vite';
import { Col } from './Col';
import { Grid } from './Grid';

const meta = {
  title: 'Layout/Grid',
  component: Grid,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          '24-column responsive layout grid. Uses static class maps — production-safe with Tailwind v4. Supports `base`, `sm`, `md`, `lg`, `xl`, `2xl` breakpoints.',
      },
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj;

export const Default: Story = {
  render: () => (
    <Grid cols={24} gutter={4}>
      <Col span={12}>
        <div className="bg-purple-500 p-6 text-white text-center">12</div>
      </Col>
      <Col span={12}>
        <div className="bg-pink-500 p-6 text-white text-center">12</div>
      </Col>
    </Grid>
  ),
  parameters: {
    docs: {
      source: {
        code: `import { Col, Grid, type GridProps } from '@d4ai/x1compoenents/layout';

const gridProps: GridProps = {
  cols: 24,
  gutter: 4,
};

export function GridExample() {
  return (
    <Grid {...gridProps}>
      {/* Two equal columns */}
      <Col span={12}>
        <div className="bg-purple-500 p-6 text-white text-center">Left (12 cols)</div>
      </Col>
      <Col span={12}>
        <div className="bg-pink-500 p-6 text-white text-center">Right (12 cols)</div>
      </Col>
    </Grid>
  );
}

// Responsive example
export function ResponsiveGridExample() {
  return (
    <Grid cols={{ base: 1, sm: 2, md: 4, lg: 12 }} gutter={4}>
      {Array.from({ length: 12 }, (_, i) => (
        <Col key={i} span={1}>
          <div className="bg-blue-500 p-4 text-white text-center">{i + 1}</div>
        </Col>
      ))}
    </Grid>
  );
}`,
      },
    },
  },
};

export const ResponsiveBreakpoints: Story = {
  render: () => (
    <Grid cols={{ base: 1, sm: 2, md: 4, lg: 8, xl: 12 }} gutter={4} className="p-4">
      {Array.from({ length: 12 }, (_, i) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: index is stable for static story data
        <Col key={i} span={1}>
          <div className="bg-blue-500 p-4 text-white text-center text-sm">{i + 1}</div>
        </Col>
      ))}
    </Grid>
  ),
};

export const FullWidth24Cols: Story = {
  render: () => (
    <Grid cols={24} gutter={2} className="p-4">
      {[1, 2, 3, 4, 6, 8, 12, 24].map((span) => (
        <Col key={span} span={span as 1}>
          <div className="bg-indigo-500 p-2 text-white text-center text-xs">{span}</div>
        </Col>
      ))}
    </Grid>
  ),
};

export const Nested: Story = {
  render: () => (
    <div className="space-y-4 p-4">
      <Grid cols={24} gutter={4}>
        <Col span={24}>
          <div className="bg-blue-500 p-4 text-white text-center">24 (Full Width)</div>

          <Grid cols={24} gutter={4} className="mt-2">
            <Col span={{ base: 24, md: 12 }}>
              <div className="bg-purple-500 p-4 text-white text-center">12 (Left)</div>

              <Grid cols={12} gutter={2} className="mt-2">
                <Col span={{ base: 6, md: 6 }}>
                  <div className="bg-red-500 p-4 text-white text-center">6 (Nested)</div>
                </Col>
                <Col span={{ base: 6, md: 6 }}>
                  <div className="bg-indigo-500 p-4 text-white text-center">6 (Nested)</div>
                </Col>
              </Grid>
            </Col>

            <Col span={{ base: 24, md: 12 }}>
              <div className="bg-pink-500 p-4 text-white text-center">12 (Right)</div>
            </Col>
          </Grid>
        </Col>
      </Grid>
    </div>
  ),
};

export const Offset: Story = {
  render: () => (
    <div className="space-y-4">
      <Grid cols={24} gutter={4} className="bg-gray-100 p-4">
        <Col span={12} offset={3}>
          <div className="bg-blue-400 p-4 text-white">span=12 offset=3 → col-start-4</div>
        </Col>
      </Grid>
      <Grid cols={24} gutter={4} className="bg-gray-100 p-4">
        <Col span={4} offset={20}>
          <div className="bg-yellow-400 p-4">span=4 offset=20 → col-start-21</div>
        </Col>
      </Grid>
    </div>
  ),
};

export const Order: Story = {
  render: () => (
    <div className="p-4 space-y-4">
      <Grid cols={24} gutter={4}>
        <Col span={{ base: 24, md: 6 }} order={3}>
          <div className="bg-purple-500 p-4 text-white text-center">DOM 1 (order 3)</div>
        </Col>

        <Col span={{ base: 24, md: 6 }} order={1}>
          <div className="bg-pink-500 p-4 text-white text-center">DOM 2 (order 1)</div>
        </Col>

        <Col span={{ base: 24, md: 6 }} order={4}>
          <div className="bg-teal-500 p-4 text-white text-center">DOM 3 (order 4)</div>
        </Col>

        <Col span={{ base: 24, md: 6 }} order={2}>
          <div className="bg-green-500 p-4 text-white text-center">DOM 4 (order 2)</div>
        </Col>
      </Grid>
    </div>
  ),
};

export const AlignAndJustify: Story = {
  parameters: {
    docs: {
      description: {
        story:
          '`align` controls `align-items` and `justify` controls `justify-content` on the grid container itself.',
      },
    },
  },
  render: () => (
    <div className="space-y-4 p-4">
      <p className="text-sm font-semibold text-slate-600">align="center" justify="end"</p>
      <Grid cols={3} gutter={4} align="center" justify="end" className="bg-slate-100 p-4 min-h-24">
        <Col span={1}>
          <div className="bg-blue-500 p-2 text-white text-center text-sm h-8">Short</div>
        </Col>
        <Col span={1}>
          <div className="bg-purple-500 p-2 text-white text-center text-sm h-16">Taller</div>
        </Col>
        <Col span={1}>
          <div className="bg-pink-500 p-2 text-white text-center text-sm h-10">Mid</div>
        </Col>
      </Grid>
    </div>
  ),
};

export const ColRowGapSplit: Story = {
  name: 'colGap / rowGap (split)',
  parameters: {
    docs: {
      description: {
        story:
          'Use `colGap` and `rowGap` independently when horizontal and vertical spacing should differ.',
      },
    },
  },
  render: () => (
    <Grid cols={3} colGap={2} rowGap={8} className="p-4 bg-slate-50">
      {Array.from({ length: 9 }, (_, i) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: index is stable for static story data
        <Col key={i} span={1}>
          <div className="bg-indigo-400 p-4 text-white text-center text-sm rounded">{i + 1}</div>
        </Col>
      ))}
    </Grid>
  ),
};

export const SemanticHTML: Story = {
  render: () => (
    <Grid cols={12} gutter={6} as="section">
      <Col span={{ base: 12, md: 8 }} as="article">
        <div className="bg-slate-100 p-6 rounded">
          <h2 className="font-bold mb-2">Main Article</h2>
          <p>Rendered as &lt;article&gt; inside &lt;section&gt; grid.</p>
        </div>
      </Col>
      <Col span={{ base: 12, md: 4 }} as="aside">
        <div className="bg-slate-50 p-6 rounded">
          <h3 className="font-semibold mb-2">Sidebar</h3>
          <p>Rendered as &lt;aside&gt;.</p>
        </div>
      </Col>
    </Grid>
  ),
};
