import '@testing-library/jest-dom/vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Breadcrumb, type BreadcrumbItem } from './index';

describe('navigation/Breadcrumb', () => {
  it('renders breadcrumb items and marks the last item as current', () => {
    const items: BreadcrumbItem[] = [
      { id: 'dashboard', label: 'Dashboard', href: '#' },
      { id: 'imports', label: 'Imports' },
    ];

    render(<Breadcrumb items={items} />);

    expect(screen.getByRole('link', { name: 'Dashboard' })).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'Imports' })).not.toBeInTheDocument();
    expect(screen.getByText('Imports')).toHaveClass('font-semibold');
  });

  it('renders link crumbs for navigable items', () => {
    const items: BreadcrumbItem[] = [
      { id: 'dashboard', label: 'Dashboard', href: '/dashboard' },
      { id: 'imports', label: 'Imports' },
    ];

    render(<Breadcrumb items={items} />);

    const dashboardLink = screen.getByRole('link', { name: 'Dashboard' });
    expect(dashboardLink).toHaveAttribute('href', '/dashboard');
    expect(screen.queryByRole('link', { name: 'Imports' })).not.toBeInTheDocument();
  });

  it('uses onNavigate for SPA navigation while preserving link semantics', async () => {
    const user = userEvent.setup();
    const onNavigate = vi.fn();
    const items: BreadcrumbItem[] = [
      { id: 'dashboard', label: 'Dashboard', href: '/dashboard' },
      { id: 'imports', label: 'Imports' },
    ];

    render(<Breadcrumb items={items} onNavigate={onNavigate} />);

    const dashboardLink = screen.getByRole('link', { name: 'Dashboard' });
    expect(dashboardLink).toHaveAttribute('href', '/dashboard');

    await user.click(dashboardLink);

    expect(onNavigate).toHaveBeenCalledWith('/dashboard');
  });
});
