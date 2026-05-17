import type { Meta, StoryObj } from '@storybook/react-vite';
import { Divider } from './Divider';

const meta = {
  title: 'Layout/Divider',
  component: Divider,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Accessible separator with `role="separator"`. Supports horizontal (default) and vertical orientations.',
      },
    },
  },
} satisfies Meta<typeof Divider>;

export default meta;
type Story = StoryObj<typeof Divider>;

export const Horizontal: Story = {
  render: () => (
    <div className="p-8 space-y-4">
      <p>Above the divider</p>
      <Divider />
      <p>Below the divider</p>
    </div>
  ),
  parameters: {
    docs: {
      source: {
        code: `import { Divider, type DividerProps } from '@d4ai/x1compoenents/layout';

const horizontalDivider: DividerProps = { orientation: 'horizontal' };
const verticalDivider: DividerProps = { orientation: 'vertical' };

export function DividerExample() {
  return (
    <div className="space-y-8 p-8">
      {/* Horizontal */}
      <div className="space-y-4">
        <p>Section A</p>
        <Divider {...horizontalDivider} />
        <p>Section B</p>
      </div>

      {/* Vertical */}
      <div className="flex items-center gap-4 h-10">
        <span>Left</span>
        <Divider {...verticalDivider} />
        <span>Right</span>
      </div>
    </div>
  );
}`,
      },
    },
  },
};

export const Vertical: Story = {
  render: () => (
    <div className="p-8 flex items-center gap-4 h-16">
      <span>Left</span>
      <Divider orientation="vertical" />
      <span>Right</span>
    </div>
  ),
};

export const InNavbar: Story = {
  render: () => (
    <div className="flex items-center gap-4 bg-slate-900 px-6 py-3 rounded">
      <span className="text-white font-bold">Logo</span>
      <Divider orientation="vertical" className="bg-white/20" />
      <nav className="flex gap-4">
        <a href="/" className="text-white/70 text-sm hover:text-white">
          Home
        </a>
        <a href="/" className="text-white/70 text-sm hover:text-white">
          About
        </a>
      </nav>
    </div>
  ),
};
