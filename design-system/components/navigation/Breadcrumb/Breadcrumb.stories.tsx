import type { Meta, StoryObj } from '@storybook/react-vite';
import { Breadcrumb, type BreadcrumbItem } from './index';

const baseItems: BreadcrumbItem[] = [
  { id: 'dashboard', label: 'Dashboard', href: '#' },
  { id: 'imports', label: 'Imports' },
];

const meta = {
  title: 'Navigation/Breadcrumb',
  component: Breadcrumb,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Accessible breadcrumb navigation built with React Aria primitives.',
      },
    },
  },
  args: {
    items: baseItems,
    className: 'px-1 py-1',
  },
} satisfies Meta<typeof Breadcrumb>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Overview: Story = {
  parameters: {
    docs: {
      source: {
        code: `import { Breadcrumb, type BreadcrumbItem } from '@d4ai/x1compoenents/navigation';

const items: BreadcrumbItem[] = [
  { id: 'dashboard', label: 'Dashboard', href: '#' },
  { id: 'imports', label: 'Imports' },
];

export function BreadcrumbExample() {
  return <Breadcrumb items={items} className="px-1 py-1" />;
}`,
      },
    },
  },
};

export const MultiLevel: Story = {
  args: {
    items: [
      { id: 'home', label: 'Home', href: '#' },
      { id: 'products', label: 'Products', href: '#' },
      { id: 'catalog', label: 'Catalog', href: '#' },
      { id: 'imports', label: 'Imports' },
    ],
  },
};

export const CustomCurrentItem: Story = {
  args: {
    items: [
      { id: 'home', label: 'Home', href: '#' },
      { id: 'reports', label: 'Reports', isCurrent: true },
      { id: 'monthly', label: 'Monthly', href: '#' },
    ],
  },
};
