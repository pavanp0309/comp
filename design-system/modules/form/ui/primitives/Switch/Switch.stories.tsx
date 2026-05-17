import type { Meta, StoryObj } from '@storybook/react-vite';
import { Switch } from './Switch';

const meta = {
  title: 'Form/Switch',
  component: Switch,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  args: {
    label: 'Enable feature',
    onCheckedChange: () => {},
  },
} satisfies Meta<typeof Switch>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Checked: Story = {
  args: {
    checked: true,
    label: 'Enabled',
  },
};

export const ToggleBehavior: Story = {
  args: {
    label: 'Click to toggle',
    onCheckedChange: () => {},
  },
};

export const DisabledBehavior: Story = {
  args: {
    isDisabled: true,
    label: 'Disabled switch',
    onCheckedChange: () => {},
  },
};
