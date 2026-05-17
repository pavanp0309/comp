import type { Meta, StoryObj } from '@storybook/react-vite';
import { RadioGroup } from './RadioGroup';

const meta = {
  title: 'Form/Primitives/RadioGroup',
  component: RadioGroup,
  tags: ['autodocs'],
  args: {
    label: 'Select plan',
    options: [
      { label: 'Starter', value: 'starter', description: 'Basic usage' },
      { label: 'Pro', value: 'pro', description: 'For teams' },
      { label: 'Enterprise', value: 'enterprise', description: 'Advanced controls' },
    ],
    defaultValue: 'pro',
  },
} satisfies Meta<typeof RadioGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Basic: Story = {};
