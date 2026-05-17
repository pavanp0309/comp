import type { Meta, StoryObj } from '@storybook/react-vite';
import { SearchInput } from './SearchInput';

const meta = {
  title: 'Form/SearchInput',
  component: SearchInput,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  args: {
    'aria-label': 'Search input',
    placeholder: 'Search products...',
    onChange: () => {},
  },
} satisfies Meta<typeof SearchInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Disabled: Story = {
  args: {
    isDisabled: true,
    value: 'Disabled search',
  },
};

export const InvalidState: Story = {
  args: {
    isInvalid: true,
    value: 'Invalid search',
    errorMessage: 'No results found for this query.',
  },
};

export const TypingBehavior: Story = {
  args: {
    onChange: () => {},
  },
};
