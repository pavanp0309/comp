import { Col, Grid } from '@d4ai/x1compoenents/layout';
import { Smartphone } from 'lucide-react';
import { Section } from '../shared';

const Box = ({
  children,
  className = 'bg-indigo-500',
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <div
    className={`${className} text-white px-2 py-3 rounded shadow-sm text-xs font-mono text-center transition-all`}
  >
    {children}
  </div>
);

export function GridDemo() {
  return (
    <div className="space-y-10">
      <Section
        title="24-Column Foundation"
        description="A precise 24-column grid allowing for granular control over element widths."
      >
        <Grid cols={24} gutter={2}>
          <Col span={6}>
            <Box className="bg-purple-600">span=6</Box>
          </Col>
          <Col span={12}>
            <Box className="bg-indigo-600">span=12</Box>
          </Col>
          <Col span={6}>
            <Box className="bg-pink-600">span=6</Box>
          </Col>

          <Col span={24}>
            <Box className="bg-slate-500">span=24 (Full Width)</Box>
          </Col>
        </Grid>
      </Section>

      <Section
        title="Responsive Breakpoints"
        description="Change column spans dynamically based on screen size (Try resizing your browser)."
      >
        <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
          <div className="flex items-center gap-2 mb-4 text-slate-500">
            <Smartphone className="w-4 h-4" />
            <span className="text-xs font-medium uppercase tracking-wider">
              Mobile First: 1 → 2 → 4 Cols
            </span>
          </div>
          <Grid cols={{ base: 1, sm: 2, md: 4 }} gutter={4}>
            <Col span={1}>
              <Box className="bg-blue-500">Card 1</Box>
            </Col>
            <Col span={1}>
              <Box className="bg-blue-500">Card 2</Box>
            </Col>
            <Col span={1}>
              <Box className="bg-blue-500">Card 3</Box>
            </Col>
            <Col span={1}>
              <Box className="bg-blue-500">Card 4</Box>
            </Col>
          </Grid>
        </div>
      </Section>

      <Section
        title="Offsets & Positioning"
        description="Shift columns using 'offset' to create asymmetric or centered layouts without empty divs."
      >
        <Grid cols={24} gutter={4} className="bg-amber-50/50 p-4 rounded-lg">
          <Col span={8} offset={4}>
            <Box className="bg-amber-500">Span 8 | Offset 4</Box>
          </Col>
          <Col span={8}>
            <Box className="bg-amber-600">Span 8</Box>
          </Col>

          <Col span={12} offset={6}>
            <Box className="bg-orange-500 text-white">Centered: Span 12 | Offset 6</Box>
          </Col>
        </Grid>
      </Section>

      <Section
        title="Visual Order Control"
        description="Reorder elements visually using the 'order' prop, regardless of their position in the DOM."
      >
        <Grid cols={3} gutter={3}>
          <Col span={1} order={{ base: 3, md: 1 }}>
            <Box className="bg-teal-500">1st in DOM (Order 3)</Box>
          </Col>
          <Col span={1} order={{ base: 1, md: 2 }}>
            <Box className="bg-teal-600">2nd in DOM (Order 1)</Box>
          </Col>
          <Col span={1} order={{ base: 2, md: 3 }}>
            <Box className="bg-teal-700">3rd in DOM (Order 2)</Box>
          </Col>
        </Grid>
      </Section>

      <Section
        title="Nesting Grids"
        description="Grids can be nested infinitely to create complex, dashboard-style layouts."
      >
        <Grid
          cols={2}
          gutter={4}
          className="p-4 border-2 border-dashed border-slate-200 rounded-xl"
        >
          <Col span={1}>
            <Box className="bg-teal-500 text-slate-600 h-full flex items-center justify-center">
              Sidebar Area
            </Box>
          </Col>
          <Col span={1}>
            <Grid cols={2} gutter={2}>
              <Col span={1}>
                <Box className="bg-blue-400">Nested A</Box>
              </Col>
              <Col span={1}>
                <Box className="bg-blue-400">Nested B</Box>
              </Col>
              <Col span={2}>
                <Box className="bg-blue-600">Nested Bottom</Box>
              </Col>
            </Grid>
          </Col>
        </Grid>
      </Section>
    </div>
  );
}
