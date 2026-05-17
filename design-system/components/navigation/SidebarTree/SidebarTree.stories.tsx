import type { Meta, StoryObj } from '@storybook/react-vite';
import { SidebarTree, type SidebarTreeItem, type SidebarTreeSection } from './index';

const items: SidebarTreeItem[] = [
  {
    id: 'catalog',
    label: 'Catalog',
    icon: 'FolderTree',
    children: [
      {
        id: 'catalog-products',
        label: 'Products',
        icon: 'Package',
        children: [
          { id: 'catalog-products-active', label: 'Active Products', icon: 'CheckCircle2' },
          { id: 'catalog-products-archived', label: 'Archived Products', icon: 'Archive' },
        ],
      },
      { id: 'catalog-categories', label: 'Categories', icon: 'Tags' },
    ],
  },
  {
    id: 'orders',
    label: 'Orders',
    icon: 'ShoppingCart',
    children: [
      { id: 'orders-pending', label: 'Pending', icon: 'Clock3' },
      { id: 'orders-completed', label: 'Completed', icon: 'CircleCheckBig' },
    ],
  },
  { id: 'settings', label: 'Settings', icon: 'Settings' },
];

const meta = {
  title: 'Navigation/SidebarTree',
  component: SidebarTree,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Multi-level sidebar navigation tree with expand/collapse support and right-side chevrons.',
      },
    },
  },
  args: {
    items,
    className: 'w-72',
  },
} satisfies Meta<typeof SidebarTree>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Overview: Story = {
  parameters: {
    docs: {
      source: {
        code: `import { SidebarTree, type SidebarTreeItem } from '@d4ai/x1compoenents/navigation';

const items: SidebarTreeItem[] = [
  {
    id: 'catalog',
    label: 'Catalog',
    icon: 'FolderTree',
    children: [
      {
        id: 'catalog-products',
        label: 'Products',
        icon: 'Package',
        children: [
          { id: 'catalog-products-active', label: 'Active Products', icon: 'CheckCircle2' },
          { id: 'catalog-products-archived', label: 'Archived Products', icon: 'Archive' },
        ],
      },
      { id: 'catalog-categories', label: 'Categories', icon: 'Tags' },
    ],
  },
  {
    id: 'orders',
    label: 'Orders',
    icon: 'ShoppingCart',
    children: [
      { id: 'orders-pending', label: 'Pending', icon: 'Clock3' },
      { id: 'orders-completed', label: 'Completed', icon: 'CircleCheckBig' },
    ],
  },
  { id: 'settings', label: 'Settings', icon: 'Settings' },
];

export function SidebarTreeExample() {
  return <SidebarTree items={items} className="w-72" />;
}`,
      },
    },
  },
};

export const DefaultExpanded: Story = {
  args: {
    defaultExpandedKeys: ['catalog', 'catalog-products'],
  },
};

export const WithDisabledItem: Story = {
  args: {
    items: [
      ...items,
      {
        id: 'admin',
        label: 'Admin',
        isDisabled: true,
        children: [{ id: 'admin-users', label: 'Users' }],
      },
    ],
  },
};

const sectionItems: SidebarTreeSection[] = [
  {
    id: 'main',
    label: 'Main',
    items: [
      {
        id: 'dashboard',
        label: 'Dashboard',
        icon: 'LayoutDashboard',
        children: [
          { id: 'dashboard-overview', label: 'Overview', icon: 'ChartColumnBig' },
          { id: 'dashboard-imports', label: 'Imports', icon: 'Download' },
        ],
      },
    ],
  },
  {
    id: 'admin',
    label: 'Admin',
    items: [
      {
        id: 'app-config',
        label: 'Application Config',
        icon: 'PanelsTopLeft',
        children: [
          { id: 'app-config-flags', label: 'Feature Flags', icon: 'Flag' },
          { id: 'app-config-secrets', label: 'Secrets', icon: 'KeyRound' },
        ],
      },
      {
        id: 'system-config',
        label: 'System Config',
        icon: 'Settings',
        children: [{ id: 'system-config-audit', label: 'Audit Logs', icon: 'FileText' }],
      },
    ],
  },
];

export const WithSections: Story = {
  args: {
    items: undefined,
    sections: sectionItems,
    className: 'w-72',
    defaultExpandedKeys: ['dashboard', 'app-config'],
  },
};
