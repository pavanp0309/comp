import type { Meta, StoryObj } from '@storybook/react-vite';
import { Select } from './Select';

const overviewCode = `import { Select } from '@d4ai/x1compoenents/form/primitives';

const options = [
  { label: 'Electronics', value: 'electronics' },
  { label: 'Furniture', value: 'furniture' },
  { label: 'Sports', value: 'sports' },
];

export function SelectExample() {
  return (
    <Select
      aria-label="Category select"
      options={options}
      defaultValue="electronics"
      onValueChange={(value) => console.log(value)}
    />
  );
}`;

const meta = {
  title: 'Form/Select',
  component: Select,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  args: {
    'aria-label': 'Category select',
    options: [
      { label: 'Electronics', value: 'electronics' },
      { label: 'Furniture', value: 'furniture' },
      { label: 'Sports', value: 'sports' },
    ],
    defaultValue: 'electronics',
    onValueChange: () => {},
  },
} satisfies Meta<typeof Select>;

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
  },
};

export const InvalidState: Story = {
  args: {
    isInvalid: true,
    errorMessage: 'Please select a valid option.',
  },
};

export const SelectionBehavior: Story = {
  args: {
    onValueChange: () => {},
  },
};
