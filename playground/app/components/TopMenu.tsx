import { Button } from '@d4ai/x1compoenents/core';
import { NavLink } from 'react-router';

const menuItems = [
  { to: '/datatable', label: 'Data Table' },
  { to: '/multi-table', label: 'Multi-Table' },
  { to: '/simpledatatable', label: 'Simple Data Table' },
  { to: '/components', label: 'Components' },
  { to: '/form', label: 'Form' },
] as const;

export function TopMenu() {
  return (
    <header className="border-b border-border bg-card">
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-6 py-4">
        {menuItems.map((item) => (
          <NavLink key={item.to} to={item.to} className="inline-flex">
            {({ isActive }) => (
              <Button variant={isActive ? 'primary' : 'outline'} size="sm">
                {item.label}
              </Button>
            )}
          </NavLink>
        ))}
      </div>
    </header>
  );
}
