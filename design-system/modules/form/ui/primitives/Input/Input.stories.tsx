import type { Meta, StoryObj } from '@storybook/react-vite';
import { Input } from './Input';

const overviewCode = `import { Input } from '@d4ai/x1compoenents/form/primitives';

export function InputExample() {
  return <Input aria-label="Email" placeholder="Enter email" />;
}`;

const meta = {
  title: 'Form/Input',
  component: Input,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  args: {
    placeholder: 'Enter text',
    'aria-label': 'Input',
  },
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Overview: Story = {
  parameters: {
    docs: {
      source: {
        code: overviewCode,
      },
    },
  },
};

export const Disabled: Story = {
  args: {
    isDisabled: true,
    isReadOnly: true,
    value: 'Disabled value',
  },
};

export const InvalidState: Story = {
  args: {
    isInvalid: true,
    isReadOnly: true,
    value: 'Invalid value',
    errorMessage: 'This field has an error.',
  },
};

export const TypingBehavior: Story = {};
