import '@testing-library/jest-dom/vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { SidebarTree, type SidebarTreeItem, type SidebarTreeSection } from './index';

const items: SidebarTreeItem[] = [
  {
    id: 'products',
    label: 'Products',
    children: [
      {
        id: 'inventory',
        label: 'Inventory',
        children: [{ id: 'stock-alerts', label: 'Stock Alerts' }],
      },
      { id: 'pricing', label: 'Pricing' },
    ],
  },
  { id: 'settings', label: 'Settings' },
];

describe('navigation/SidebarTree', () => {
  it('renders top-level items', () => {
    render(<SidebarTree items={items} />);
    expect(screen.getByText('Products')).toBeInTheDocument();
    expect(screen.getByText('Settings')).toBeInTheDocument();
  });

  it('group buttons have aria-expanded reflecting open state', async () => {
    const user = userEvent.setup();
    render(<SidebarTree items={items} />);

    const productsBtn = screen.getByRole('button', { name: 'Products' });
    expect(productsBtn).toHaveAttribute('aria-expanded', 'false');

    await user.click(productsBtn);
    expect(productsBtn).toHaveAttribute('aria-expanded', 'true');

    const inventoryBtn = screen.getByRole('button', { name: 'Inventory' });
    expect(inventoryBtn).toHaveAttribute('aria-expanded', 'false');

    await user.click(inventoryBtn);
    expect(inventoryBtn).toHaveAttribute('aria-expanded', 'true');

    await user.click(inventoryBtn);
    expect(inventoryBtn).toHaveAttribute('aria-expanded', 'false');
  });

  it('renders grouped sections', () => {
    const sections: SidebarTreeSection[] = [
      {
        id: 'main',
        label: 'Main',
        items: [{ id: 'dashboard', label: 'Dashboard' }],
      },
      {
        id: 'admin',
        label: 'Admin',
        items: [{ id: 'system-config', label: 'System Config' }],
      },
    ];

    render(<SidebarTree sections={sections} />);

    expect(screen.getByText('Main')).toBeInTheDocument();
    expect(screen.getByText('Admin')).toBeInTheDocument();
    expect(screen.getByText('Dashboard')).toBeInTheDocument();
    expect(screen.getByText('System Config')).toBeInTheDocument();
  });

  it('syncs expanded false when item props update', () => {
    const expandedItems: SidebarTreeItem[] = [
      {
        id: 'products',
        label: 'Products',
        expanded: true,
        children: [{ id: 'inventory', label: 'Inventory' }],
      },
    ];
    const collapsedItems: SidebarTreeItem[] = [
      {
        id: 'products',
        label: 'Products',
        expanded: false,
        children: [{ id: 'inventory', label: 'Inventory' }],
      },
    ];

    const { rerender } = render(<SidebarTree items={expandedItems} />);

    expect(screen.getByRole('button', { name: 'Products' })).toHaveAttribute(
      'aria-expanded',
      'true'
    );

    rerender(<SidebarTree items={collapsedItems} />);

    expect(screen.getByRole('button', { name: 'Products' })).toHaveAttribute(
      'aria-expanded',
      'false'
    );
  });

  it('user can collapse a group that starts expanded via navData', async () => {
    const user = userEvent.setup();
    const navData = [
      {
        id: 'main',
        items: [
          {
            id: 'dashboard',
            label: 'Dashboard',
            expanded: true,
            children: [{ id: 'resellers', label: 'Resellers' }],
          },
        ],
      },
    ];

    render(<SidebarTree navData={navData} />);
    const btn = screen.getByRole('button', { name: 'Dashboard' });

    expect(btn).toHaveAttribute('aria-expanded', 'true');
    await user.click(btn);
    expect(btn).toHaveAttribute('aria-expanded', 'false');
    await user.click(btn);
    expect(btn).toHaveAttribute('aria-expanded', 'true');
  });

  it('syncs expanded true when plain items arrive dynamically', () => {
    const collapsedItems: SidebarTreeItem[] = [
      {
        id: 'products',
        label: 'Products',
        expanded: false,
        children: [{ id: 'inventory', label: 'Inventory' }],
      },
    ];
    const expandedItems: SidebarTreeItem[] = [
      {
        id: 'products',
        label: 'Products',
        expanded: true,
        children: [{ id: 'inventory', label: 'Inventory' }],
      },
    ];

    const { rerender } = render(<SidebarTree items={collapsedItems} />);

    expect(screen.getByRole('button', { name: 'Products' })).toHaveAttribute(
      'aria-expanded',
      'false'
    );

    rerender(<SidebarTree items={expandedItems} />);

    expect(screen.getByRole('button', { name: 'Products' })).toHaveAttribute(
      'aria-expanded',
      'true'
    );
  });
});
