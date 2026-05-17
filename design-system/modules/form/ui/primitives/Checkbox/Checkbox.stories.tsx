import type { Meta, StoryObj } from '@storybook/react-vite';
import { Checkbox } from './Checkbox';

const meta = {
  title: 'Form/Checkbox',
  component: Checkbox,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  args: {
    label: 'Receive updates',
    onCheckedChange: () => {},
  },
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Checked: Story = {
  args: {
    checked: true,
    label: 'Subscribed',
  },
};

export const Disabled: Story = {
  args: {
    isDisabled: true,
    label: 'Disabled checkbox',
  },
};

export const ToggleBehavior: Story = {
  args: {
    label: 'Click to toggle',
    onCheckedChange: () => {},
  },
};
