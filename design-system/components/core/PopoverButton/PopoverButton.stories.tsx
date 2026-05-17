import type { Meta, StoryObj } from '@storybook/react-vite';
import { BookTemplateIcon, Copy, FileText, Settings, Table, Trash2 } from 'lucide-react';
import { PopoverButton } from './PopoverButton';

const meta: Meta<typeof PopoverButton> = {
  title: 'Core/PopoverButton',
  component: PopoverButton,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'PopoverButton opens an action menu from a Button trigger. Use it for compact groups of related actions where each option can include an icon and callback.',
      },
    },
  },
  args: {
    label: 'Menu Options',
    variant: 'outline',
    options: [
      { id: 'copy', label: 'Copy Link', icon: Copy, onAction: () => {} },
      { id: 'settings', label: 'Settings', icon: Settings, onAction: () => {} },
    ],
  },
  argTypes: {
    label: {
      control: 'text',
      description: 'Button label that opens the menu.',
    },
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'outline', 'ghost', 'destructive'],
      description: 'Button visual variant inherited from Button.',
    },
    options: {
      control: false,
      description: 'Menu options with id, label, optional lucide icon, and onAction callback.',
    },
  },
} satisfies Meta<typeof PopoverButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Overview: Story = {
  parameters: {
    docs: {
      source: {
        code: `import { Copy, Settings } from 'lucide-react';
import { PopoverButton, type PopoverButtonProps } from '@d4ai/x1compoenents/core';

const props: PopoverButtonProps = {
  label: 'Menu Options',
  variant: 'outline',
  options: [
    { id: 'copy', label: 'Copy Link', icon: Copy, onAction: () => console.log('copy') },
    { id: 'settings', label: 'Settings', icon: Settings, onAction: () => console.log('settings') },
  ],
};

export function PopoverButtonExample() {
  return <PopoverButton {...props} />;
}`,
      },
    },
  },
};

export const WithManyOptions: Story = {
  args: {
    label: 'Export Data',
    variant: 'secondary',
    options: [
      { id: 'pdf', label: 'Save as PDF', icon: FileText, onAction: () => {} },
      { id: 'csv', label: 'Save as CSV', icon: Table, onAction: () => {} },
      { id: 'delete', label: 'Delete All', icon: Trash2, onAction: () => {} },
    ],
  },
  parameters: {
    docs: {
      source: {
        code: `import { FileText, Table, Trash2 } from 'lucide-react';
import { PopoverButton, type PopoverButtonProps } from '@d4ai/x1compoenents/core';

const props: PopoverButtonProps = {
  label: 'Export Data',
  variant: 'secondary',
  options: [
    { id: 'pdf', label: 'Save as PDF', icon: FileText, onAction: () => console.log('pdf') },
    { id: 'csv', label: 'Save as CSV', icon: Table, onAction: () => console.log('csv') },
    { id: 'delete', label: 'Delete All', icon: Trash2, onAction: () => console.log('delete') },
  ],
};

export function PopoverButtonWithManyOptionsExample() {
  return <PopoverButton {...props} />;
}`,
      },
    },
  },
};

export const Destructive: Story = {
  args: {
    label: 'Delete Options',
    variant: 'destructive',
    options: [
      { id: 'delete', label: 'Delete Forever', icon: Trash2, onAction: () => {} },
      { id: 'temp', label: 'Delete Temporarily', icon: BookTemplateIcon, onAction: () => {} },
    ],
  },
  parameters: {
    docs: {
      source: {
        code: `import { BookTemplateIcon, Trash2 } from 'lucide-react';
import { PopoverButton, type PopoverButtonProps } from '@d4ai/x1compoenents/core';

const props: PopoverButtonProps = {
  label: 'Delete Options',
  variant: 'destructive',
  options: [
    { id: 'delete', label: 'Delete Forever', icon: Trash2, onAction: () => console.log('delete') },
    { id: 'temp', label: 'Delete Temporarily', icon: BookTemplateIcon, onAction: () => console.log('temp') },
  ],
};

export function DestructivePopoverButtonExample() {
  return <PopoverButton {...props} />;
}`,
      },
    },
  },
};
