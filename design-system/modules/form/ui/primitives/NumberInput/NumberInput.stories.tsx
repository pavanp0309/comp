import type { Meta, StoryObj } from '@storybook/react-vite';
import { NumberInput } from './NumberInput';

const meta = {
  title: 'Form/NumberInput',
  component: NumberInput,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  args: {
    'aria-label': 'Number input',
    placeholder: 'Enter amount',
    minValue: 0,
    step: 1,
  },
} satisfies Meta<typeof NumberInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Disabled: Story = {
  args: {
    isDisabled: true,
    defaultValue: 42,
  },
};

export const InvalidState: Story = {
  args: {
    isInvalid: true,
    defaultValue: 0,
    errorMessage: 'Value must be greater than 0.',
  },
};

export const InputBehavior: Story = {
  args: {
    defaultValue: undefined,
  },
};
