import { fireEvent, render, screen } from '@testing-library/react';
import { Settings, Trash } from 'lucide-react';
import { describe, expect, it, vi } from 'vitest';
import { PopoverButton } from './index';

describe('Popover Button', () => {
  const mockOptions = [
    { id: 'edit', label: 'Edit Profile', icon: Settings, onAction: vi.fn() },
    { id: 'delete', label: 'Delete User', icon: Trash, onAction: vi.fn() },
  ];

  it('renders the trigger button with the correct label', () => {
    render(<PopoverButton label="Actions" options={mockOptions} />);

    const trigger = screen.getByRole('button', { name: /actions/i });
    expect(trigger).toBeInTheDocument();
  });

  it('opens the menu and shows options when clicked', async () => {
    render(<PopoverButton label="Actions" options={mockOptions} />);

    const trigger = screen.getByRole('button', { name: /actions/i });
    expect(screen.queryByText('Edit Profile')).not.toBeInTheDocument();

    fireEvent.click(trigger);
    expect(await screen.findByText('Edit Profile')).toBeInTheDocument();
    expect(screen.getByText('Delete User')).toBeInTheDocument();
  });

  it('calls the correct onAction handler when an option is selected', async () => {
    render(<PopoverButton label="Actions" options={mockOptions} />);

    fireEvent.click(screen.getByRole('button', { name: /actions/i }));

    const editOption = await screen.findByText('Edit Profile');
    fireEvent.click(editOption);

    expect(mockOptions[0].onAction).toHaveBeenCalledTimes(1);
    expect(mockOptions[1].onAction).not.toHaveBeenCalled();
  });

  it('passes button props (like variant) to the trigger button', () => {
    render(<PopoverButton label="Delete" options={mockOptions} variant="destructive" />);

    const trigger = screen.getByRole('button', { name: /delete/i });
    expect(trigger).toHaveClass('bg-destructive');
  });

  it('disables the trigger button when isDisabled is passed', () => {
    render(<PopoverButton label="Actions" options={mockOptions} isDisabled />);

    const trigger = screen.getByRole('button', { name: /actions/i });
    expect(trigger).toBeDisabled();
  });
});
