import type { Meta, StoryObj } from '@storybook/react-vite';
import { Flex } from './Flex';

const meta = {
  title: 'Layout/Flex',
  component: Flex,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Low-level flex container with full control over direction, wrap, gap, align, and justify. Use `Stack`/`HStack`/`VStack` for common patterns.',
      },
    },
  },
} satisfies Meta<typeof Flex>;

export default meta;
type Story = StoryObj<typeof Flex>;

const Box = ({
  children,
  color = 'bg-blue-500',
}: {
  children: React.ReactNode;
  color?: string;
}) => (
  <div className={`${color} text-white p-4 rounded min-w-16 text-center text-sm`}>{children}</div>
);

export const Default: Story = {
  render: () => (
    <Flex gap={4} className="p-4">
      <Box>A</Box>
      <Box color="bg-purple-500">B</Box>
      <Box color="bg-pink-500">C</Box>
    </Flex>
  ),
  parameters: {
    docs: {
      source: {
        code: `import { Flex, type FlexProps } from '@d4ai/x1compoenents/layout';

const rowProps: FlexProps = {
  direction: 'row',
  gap: 4,
  align: 'center',
  justify: 'between',
};

export function FlexExample() {
  return (
    <div className="space-y-6">
      {/* Row layout */}
      <Flex {...rowProps}>
        <div className="bg-blue-500 text-white p-4 rounded">Start</div>
        <div className="bg-purple-500 text-white p-4 rounded">Middle</div>
        <div className="bg-pink-500 text-white p-4 rounded">End</div>
      </Flex>

      {/* Wrapping layout */}
      <Flex wrap="wrap" gap={3}>
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} className="bg-indigo-500 text-white p-4 rounded">Item {i + 1}</div>
        ))}
      </Flex>
    </div>
  );
}`,
      },
    },
  },
};

export const RowReverse: Story = {
  render: () => (
    <Flex direction="row-reverse" gap={4} className="p-4">
      <Box>First DOM</Box>
      <Box color="bg-purple-500">Second DOM</Box>
      <Box color="bg-pink-500">Third DOM</Box>
    </Flex>
  ),
};

export const WrapItems: Story = {
  render: () => (
    <Flex wrap="wrap" gap={3} className="p-4 border rounded">
      {Array.from({ length: 12 }, (_, i) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: index is stable for static story data
        <Box key={i} color={i % 2 === 0 ? 'bg-blue-500' : 'bg-indigo-500'}>
          Item {i + 1}
        </Box>
      ))}
    </Flex>
  ),
};

export const AlignAndJustify: Story = {
  render: () => (
    <Flex align="center" justify="between" gap={4} className="p-4 border rounded min-h-24">
      <Box>Start</Box>
      <Box color="bg-purple-500">Middle</Box>
      <Box color="bg-pink-500">End</Box>
    </Flex>
  ),
};

export const ColRowGapSplit: Story = {
  name: 'colGap / rowGap (split)',
  parameters: {
    docs: {
      description: {
        story:
          'Use `colGap` and `rowGap` independently when wrapping — more horizontal space than vertical.',
      },
    },
  },
  render: () => (
    <Flex wrap="wrap" colGap={8} rowGap={2} className="p-4 border rounded">
      {Array.from({ length: 8 }, (_, i) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: index is stable for static story data
        <Box key={i} color={i % 2 === 0 ? 'bg-teal-500' : 'bg-cyan-600'}>
          Item {i + 1}
        </Box>
      ))}
    </Flex>
  ),
};

export const FlexSelf: Story = {
  name: 'flex="1" (grow to fill)',
  parameters: {
    docs: {
      description: {
        story:
          '`flex="1"` makes the Flex container itself grow to fill its parent — useful inside another flex row.',
      },
    },
  },
  render: () => (
    <div className="flex gap-4 p-4 border rounded h-24 bg-slate-50">
      <div className="w-20 bg-slate-300 rounded flex items-center justify-center text-xs">
        Fixed
      </div>
      <Flex flex="1" align="center" justify="center" className="bg-blue-100 rounded">
        <span className="text-sm text-blue-700">flex="1" — fills remaining width</span>
      </Flex>
    </div>
  ),
};

export const ResponsiveDirection: Story = {
  render: () => (
    <Flex direction={{ base: 'column', md: 'row' }} gap={4} className="p-4">
      <Box>Column on mobile</Box>
      <Box color="bg-purple-500">Row on md+</Box>
    </Flex>
  ),
};
