import type { Meta, StoryObj } from '@storybook/react-vite';
import { HStack, Stack, VStack } from './Stack';

const meta = {
  title: 'Layout/Stack',
  component: Stack,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Flex-based stacking component. `Stack` is responsive. `HStack` is always row. `VStack` is always column.',
      },
    },
  },
} satisfies Meta<typeof Stack>;

export default meta;
type Story = StoryObj<typeof Stack>;

const Box = ({
  children,
  color = 'bg-blue-500',
}: {
  children: React.ReactNode;
  color?: string;
}) => (
  <div className={`${color} text-white p-4 rounded text-sm text-center min-w-16`}>{children}</div>
);

export const Vertical: Story = {
  render: () => (
    <VStack gap={4} className="p-4">
      <Box>Item 1</Box>
      <Box color="bg-purple-500">Item 2</Box>
      <Box color="bg-pink-500">Item 3</Box>
    </VStack>
  ),
  parameters: {
    docs: {
      source: {
        code: `import { HStack, Stack, VStack, type StackProps } from '@d4ai/x1compoenents/layout';

const vProps: StackProps = { gap: 4 };
const hProps: StackProps = { gap: 4, align: 'center', justify: 'between' };

export function StackExample() {
  return (
    <div className="space-y-8">
      {/* Vertical stack */}
      <VStack {...vProps}>
        <div className="bg-blue-500 text-white p-4 rounded">Item 1</div>
        <div className="bg-purple-500 text-white p-4 rounded">Item 2</div>
        <div className="bg-pink-500 text-white p-4 rounded">Item 3</div>
      </VStack>

      {/* Horizontal stack */}
      <HStack {...hProps}>
        <div className="bg-blue-500 text-white p-4 rounded">Left</div>
        <div className="bg-purple-500 text-white p-4 rounded">Right</div>
      </HStack>

      {/* Responsive stack */}
      <Stack direction={{ base: 'vertical', md: 'horizontal' }} gap={4}>
        <div className="bg-teal-500 text-white p-4 rounded">Vertical on mobile</div>
        <div className="bg-cyan-500 text-white p-4 rounded">Horizontal on md+</div>
      </Stack>
    </div>
  );
}`,
      },
    },
  },
};

export const Horizontal: Story = {
  render: () => (
    <HStack gap={4} className="p-4">
      <Box>Item 1</Box>
      <Box color="bg-purple-500">Item 2</Box>
      <Box color="bg-pink-500">Item 3</Box>
    </HStack>
  ),
};

export const ResponsiveDirection: Story = {
  render: () => (
    <Stack direction={{ base: 'vertical', md: 'horizontal' }} gap={4} className="p-4">
      <Box>Vertical on mobile</Box>
      <Box color="bg-purple-500">Horizontal on md+</Box>
      <Box color="bg-pink-500">Item 3</Box>
    </Stack>
  ),
};

export const AlignAndJustify: Story = {
  render: () => (
    <HStack gap={4} align="center" justify="between" className="p-4 border rounded min-h-20">
      <Box>Left</Box>
      <Box color="bg-purple-500">Center</Box>
      <Box color="bg-pink-500">Right</Box>
    </HStack>
  ),
};

export const NavbarPattern: Story = {
  render: () => (
    <HStack align="center" justify="between" className="p-4 bg-slate-900 text-white rounded">
      <span className="font-bold text-lg">Logo</span>
      <HStack gap={6} align="center">
        <a href="/" className="text-sm hover:text-blue-400">
          Home
        </a>
        <a href="/" className="text-sm hover:text-blue-400">
          About
        </a>
        <a href="/" className="text-sm hover:text-blue-400">
          Contact
        </a>
      </HStack>
      <button type="button" className="bg-blue-500 text-white px-4 py-2 rounded text-sm">
        Sign In
      </button>
    </HStack>
  ),
};

export const Wrapped: Story = {
  render: () => (
    <HStack gap={3} wrap className="p-4 border rounded">
      {Array.from({ length: 10 }, (_, i) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: index is stable for static story data
        <Box key={i} color={i % 2 === 0 ? 'bg-blue-500' : 'bg-purple-500'}>
          Tag {i + 1}
        </Box>
      ))}
    </HStack>
  ),
};
