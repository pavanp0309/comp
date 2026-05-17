import type { Meta, StoryObj } from '@storybook/react-vite';
import { Container } from './Container';

const meta = {
  title: 'Layout/Container',
  component: Container,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'Centers and constrains content width. Replaces `GridContainer`. Supports semantic `as` prop, token-aligned spacing, and responsive sizes.',
      },
    },
  },
} satisfies Meta<typeof Container>;

export default meta;
type Story = StoryObj<typeof Container>;

export const Default: Story = {
  render: () => (
    <Container px={6} py={4}>
      <div className="bg-blue-100 p-4 rounded">Default (xl, centered)</div>
    </Container>
  ),
  parameters: {
    docs: {
      source: {
        code: `import { Container, type ContainerProps } from '@d4ai/x1compoenents/layout';

const props: ContainerProps = {
  size: 'xl',
  px: 6,
  py: 4,
};

export function ContainerExample() {
  return (
    <Container {...props}>
      <div>Page content here</div>
    </Container>
  );
}`,
      },
    },
  },
};

export const Sizes: Story = {
  render: () => (
    <div className="space-y-4 py-4 bg-gray-50">
      {(['sm', 'md', 'lg', 'xl', '2xl', 'full'] as const).map((size) => (
        <Container key={size} size={size} px={4}>
          <div className="bg-blue-200 p-3 rounded text-sm text-center">size="{size}"</div>
        </Container>
      ))}
    </div>
  ),
};

export const Fluid: Story = {
  render: () => (
    <Container fluid px={6} py={4}>
      <div className="bg-green-100 p-4 rounded">Fluid (100% width)</div>
    </Container>
  ),
};

export const NotCentered: Story = {
  parameters: {
    docs: {
      description: {
        story: '`center={false}` removes `mx-auto` — useful inside an already-positioned parent.',
      },
    },
  },
  render: () => (
    <div className="bg-slate-100 p-4">
      <Container size="sm" center={false} px={4} py={3}>
        <div className="bg-yellow-200 p-3 rounded text-sm">
          Left-aligned (center=false, size="sm")
        </div>
      </Container>
    </div>
  ),
};

export const SemanticMain: Story = {
  render: () => (
    <Container as="main" size="xl" px={6} py={8}>
      <h1 className="text-2xl font-bold mb-4">Page Title</h1>
      <p>Rendered as &lt;main&gt; element.</p>
    </Container>
  ),
};
