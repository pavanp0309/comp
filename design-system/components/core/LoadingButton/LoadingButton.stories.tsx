import type { Meta, StoryObj } from '@storybook/react-vite';
import { LoadingButton } from './LoadingButton';

const meta = {
  title: 'Core/LoadingButton',
  component: LoadingButton,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'LoadingButton extends Button with an inline spinner and disabled interaction while an action is in progress. Use it for submit, save, and confirmation actions that need immediate pending feedback.',
      },
    },
  },
  args: {
    isLoading: true,
    children: 'Click me',
    variant: 'primary',
    isDisabled: false,
  },
  argTypes: {
    isLoading: {
      control: 'boolean',
      description: 'Shows a spinner and disables the button while work is in progress.',
    },
    children: {
      control: 'text',
      description: 'Visible button label.',
    },
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'outline', 'ghost', 'destructive'],
      description: 'Button visual variant inherited from Button.',
    },
    isDisabled: {
      control: 'boolean',
      description: 'Disables the button even when it is not loading.',
    },
    onPress: {
      control: false,
      description: 'Callback fired when the button is activated.',
    },
  },
} satisfies Meta<typeof LoadingButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Overview: Story = {
  args: {
    isLoading: true,
    children: 'Saving...',
  },
  parameters: {
    docs: {
      source: {
        code: `import { LoadingButton, type LoadingButtonProps } from '@d4ai/x1compoenents/core';

const props: LoadingButtonProps = {
  variant: 'primary',
  isLoading: true,
  isDisabled: false,
};

export function LoadingButtonExample() {
  return (
    <LoadingButton {...props}>
      Saving...
    </LoadingButton>
  );
}`,
      },
    },
  },
};
