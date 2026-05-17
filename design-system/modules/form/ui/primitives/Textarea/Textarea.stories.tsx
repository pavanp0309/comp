import type { Meta, StoryObj } from '@storybook/react-vite';
import { Textarea } from './Textarea';

const meta = {
  title: 'Form/Textarea',
  component: Textarea,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  args: {
    placeholder: 'Enter long text',
    rows: 4,
    'aria-label': 'Textarea',
  },
} satisfies Meta<typeof Textarea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Disabled: Story = {
  args: {
    isDisabled: true,
    isReadOnly: true,
    value: 'Textarea is disabled',
  },
};

export const InvalidState: Story = {
  args: {
    isInvalid: true,
    isReadOnly: true,
    value: 'Invalid textarea value',
    errorMessage: 'This field has an error.',
  },
};

export const TypingBehavior: Story = {};
