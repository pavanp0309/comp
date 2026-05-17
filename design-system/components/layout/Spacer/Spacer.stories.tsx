import type { Meta, StoryObj } from '@storybook/react-vite';
import { HStack, VStack } from '../Stack';
import { Spacer } from './Spacer';

const meta = {
  title: 'Layout/Spacer',
  component: Spacer,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Fills available flex space (`flex-1`) when no `size` is given, or renders a fixed-size gap when `size` is provided. Always `aria-hidden`.',
      },
    },
  },
} satisfies Meta<typeof Spacer>;

export default meta;
type Story = StoryObj<typeof meta>;

const Box = ({
  children,
  color = 'bg-blue-500',
}: {
  children: React.ReactNode;
  color?: string;
}) => (
  <div className={`${color} text-white px-4 py-3 rounded text-sm text-center whitespace-nowrap`}>
    {children}
  </div>
);

// ---------------------------------------------------------------------------
// flex-1 spacer (no size prop)
// ---------------------------------------------------------------------------

export const PushApart: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'No `size` — renders `flex-1` and pushes siblings to opposite ends of the container.',
      },
      source: {
        code: `import { HStack } from '@d4ai/x1compoenents/layout';
import { Spacer, type SpacerProps } from '@d4ai/x1compoenents/layout';

const spacerProps: SpacerProps = {
  // No size = flex-1, pushes siblings apart
};

export function SpacerExample() {
  return (
    <HStack align="center" className="p-4 border rounded">
      <span>Logo</span>
      <Spacer {...spacerProps} />
      <button type="button">Sign In</button>
    </HStack>
  );
}`,
      },
    },
  },
  render: () => (
    <HStack align="center" className="p-4 border rounded bg-slate-50">
      <Box>Logo</Box>
      <Spacer />
      <Box color="bg-purple-500">Sign In</Box>
    </HStack>
  ),
};

export const NavbarWithSpacer: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'Classic navbar: logo left, nav centre-ish, actions right — using a single `Spacer` between logo and nav.',
      },
    },
  },
  render: () => (
    <HStack align="center" className="px-6 py-3 bg-slate-900 rounded text-white">
      <span className="font-bold text-lg">Brand</span>
      <Spacer />
      <HStack gap={6} align="center">
        <a href="/" className="text-sm text-white/70 hover:text-white">
          Home
        </a>
        <a href="/" className="text-sm text-white/70 hover:text-white">
          Docs
        </a>
        <a href="/" className="text-sm text-white/70 hover:text-white">
          Pricing
        </a>
      </HStack>
      <Spacer />
      <Box color="bg-blue-500">Get started</Box>
    </HStack>
  ),
};

export const TwoSpacers: Story = {
  parameters: {
    docs: {
      description: {
        story: 'Two `Spacer`s split the remaining space equally, centering the middle item.',
      },
    },
  },
  render: () => (
    <HStack align="center" className="p-4 border rounded bg-slate-50">
      <Box>Left</Box>
      <Spacer />
      <Box color="bg-indigo-500">Centre</Box>
      <Spacer />
      <Box color="bg-purple-500">Right</Box>
    </HStack>
  ),
};

// ---------------------------------------------------------------------------
// Fixed-size spacer (size prop)
// ---------------------------------------------------------------------------

export const FixedHorizontal: Story = {
  parameters: {
    docs: {
      description: {
        story: '`size={8}` renders a fixed `w-8` horizontal gap between siblings.',
      },
    },
  },
  render: () => (
    <HStack align="center" className="p-4 border rounded bg-slate-50">
      <Box>Item A</Box>
      <Spacer size={8} axis="horizontal" />
      <Box color="bg-purple-500">Item B</Box>
      <Spacer size={2} axis="horizontal" />
      <Box color="bg-pink-500">Item C</Box>
    </HStack>
  ),
};

export const FixedVertical: Story = {
  parameters: {
    docs: {
      description: {
        story: '`size={6} axis="vertical"` renders a fixed `h-6` vertical gap.',
      },
    },
  },
  render: () => (
    <VStack className="p-4 border rounded bg-slate-50">
      <Box>Section A</Box>
      <Spacer size={6} axis="vertical" />
      <Box color="bg-purple-500">Section B</Box>
      <Spacer size={2} axis="vertical" />
      <Box color="bg-pink-500">Section C</Box>
    </VStack>
  ),
};

export const SizeScale: Story = {
  name: 'Size Scale Reference',
  parameters: {
    docs: {
      description: {
        story: 'Visual reference of all available `size` token values.',
      },
    },
  },
  render: () => (
    <VStack gap={3} className="p-4">
      {([1, 2, 3, 4, 5, 6, 7, 8, 10, 12, 14, 16, 20, 24] as const).map((size) => (
        <HStack key={size} align="center" gap={4}>
          <span className="w-12 text-right text-xs text-slate-500 font-mono">{size}</span>
          <div className="flex items-center bg-slate-100 rounded overflow-hidden h-8">
            <div className="w-2 h-full bg-blue-400" />
            <Spacer size={size} axis="horizontal" />
            <div className="w-2 h-full bg-blue-400" />
          </div>
        </HStack>
      ))}
    </VStack>
  ),
};
