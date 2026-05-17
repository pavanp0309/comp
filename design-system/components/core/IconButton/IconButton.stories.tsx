import type { Meta, StoryObj } from '@storybook/react-vite';
import { EllipsisVertical } from 'lucide-react';
import { IconButton } from './IconButton';

const meta = {
  title: 'Core/IconButton',
  component: IconButton,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    iconName: {
      control: 'select',
      description: 'The name of the Lucide icon',
    },
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'outline', 'ghost', 'destructive'],
    },
    size: {
      control: 'inline-radio',
      options: ['sm', 'md', 'lg'],
    },
  },
} satisfies Meta<typeof IconButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Overview: Story = {
  args: {
    iconName: 'Search',
    'aria-label': 'Search',
    variant: 'ghost',
    size: 'md',
  },
  parameters: {
    docs: {
      source: {
        code: `import { IconButton, type IconButtonProps } from '@d4ai/x1compoenents/core';

const searchButton: IconButtonProps = {
  iconName: 'Search',
  'aria-label': 'Search',
  variant: 'ghost',
  size: 'md',
};

export function IconButtonExample() {
  return <IconButton {...searchButton} />;
}`,
      },
    },
  },
};

export const Variants: Story = {
  args: {
    iconName: 'Plus',
    'aria-label': 'Icon Button Variants',
  },
  render: (args) => (
    <div className="flex items-center gap-4">
      <IconButton {...args} variant="primary" iconName="Plus" aria-label="Add" />
      <IconButton {...args} variant="outline" iconName="Edit" aria-label="Edit" />
      <IconButton {...args} variant="destructive" iconName="Trash" aria-label="Delete" />
      <IconButton {...args} variant="ghost" iconName="Settings" aria-label="Settings" />
    </div>
  ),
  parameters: {
    docs: {
      source: {
        code: `import { IconButton } from '@d4ai/x1compoenents/core';

export function IconButtonVariantsExample() {
  return (
    <div className="flex items-center gap-4">
      <IconButton variant="primary" iconName="Plus" aria-label="Add" />
      <IconButton variant="outline" iconName="Edit" aria-label="Edit" />
      <IconButton variant="destructive" iconName="Trash" aria-label="Delete" />
      <IconButton variant="ghost" iconName="Settings" aria-label="Settings" />
    </div>
  );
}`,
      },
    },
  },
};

export const Sizes: Story = {
  args: {
    iconName: 'Plus',
    'aria-label': 'Icon Button Variants',
  },
  render: (args) => (
    <div className="flex items-end gap-4">
      <IconButton {...args} size="sm" iconName="Bell" aria-label="Notifications" />
      <IconButton {...args} size="md" iconName="Bell" aria-label="Notifications" />
      <IconButton {...args} size="lg" iconName="Bell" aria-label="Notifications" />
    </div>
  ),
  parameters: {
    docs: {
      source: {
        code: `import { IconButton } from '@d4ai/x1compoenents/core';

export function IconButtonSizesExample() {
  return (
    <div className="flex items-end gap-4">
      <IconButton size="sm" iconName="Bell" aria-label="Notifications" />
      <IconButton size="md" iconName="Bell" aria-label="Notifications" />
      <IconButton size="lg" iconName="Bell" aria-label="Notifications" />
    </div>
  );
}`,
      },
    },
  },
};

export const Disabled: Story = {
  args: {
    iconName: 'Lock',
    'aria-label': 'Locked',
    isDisabled: true,
    variant: 'primary',
  },
};

export const WithLabel: Story = {
  args: {
    iconName: 'Download',
    label: 'Download Files',
    variant: 'primary',
  },
};

export const ButtonPosition: Story = {
  args: {
    iconName: 'Settings',
    'aria-label': 'Positioning example',
  },
  render: (args) => (
    <div className="flex flex-col gap-4">
      <IconButton
        {...args}
        iconPosition="left"
        variant="destructive"
        label="Manage Settings"
        iconName="Settings"
      />
      <IconButton
        {...args}
        iconPosition="right"
        variant="destructive"
        label="Sign Out"
        iconName="LogOut"
      />
    </div>
  ),
  parameters: {
    docs: {
      source: {
        code: `import { IconButton } from '@d4ai/x1compoenents/core';

export function IconButtonPositionExample() {
  return (
    <div className="flex flex-col gap-4">
      <IconButton iconName="Settings" iconPosition="left" label="Manage Settings" />
      <IconButton iconName="LogOut" iconPosition="right" label="Sign Out" />
    </div>
  );
}`,
      },
    },
  },
};

export const CustomJSXIcon: Story = {
  args: {
    'aria-label': 'Custom Icon',
    variant: 'outline',
  },
  render: (args) => (
    <div className="flex flex-col gap-2">
      <IconButton {...args} icon={<EllipsisVertical size={20} />} label="Load More" />

      <IconButton
        {...args}
        variant="primary"
        icon={
          <svg
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="size-4"
          >
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
          </svg>
        }
        label="Choose Format"
      />
    </div>
  ),
  parameters: {
    docs: {
      source: {
        code: `import { EllipsisVertical } from 'lucide-react';
import { IconButton } from '@d4ai/x1compoenents/core';

export function CustomIconButtonExample() {
  return (
    <IconButton
      icon={<EllipsisVertical size={20} />}
      label="Load More"
      variant="outline"
    />
  );
}`,
      },
    },
  },
};
