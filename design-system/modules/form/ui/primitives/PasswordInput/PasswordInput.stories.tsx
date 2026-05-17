import type { Meta, StoryObj } from '@storybook/react-vite';
import { PasswordInput } from './PasswordInput';

const meta = {
  title: 'Form/PasswordInput',
  component: PasswordInput,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  args: {
    placeholder: 'Enter your password',
    'aria-label': 'Password',
  },
} satisfies Meta<typeof PasswordInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Disabled: Story = {
  args: {
    isDisabled: true,
    value: 'secretpassword',
  },
};

export const InvalidState: Story = {
  args: {
    isInvalid: true,
    value: 'short',
    errorMessage: 'Password must be at least 8 characters.',
  },
};
