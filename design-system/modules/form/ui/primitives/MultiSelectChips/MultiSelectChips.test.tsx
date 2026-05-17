import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { MultiSelectChips } from './index';

describe('MultiSelectChips', () => {
  const mockItems = [
    { id: '1', name: 'React' },
    { id: '2', name: 'Vite' },
  ];

  it('renders with the correct label and placeholder', () => {
    render(<MultiSelectChips label="Technologies" placeholder="Enter tech..." />);

    expect(screen.getByText('Technologies')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Enter tech...')).toBeInTheDocument();
  });

  it('adds a new tag when pressing Enter', async () => {
    const user = userEvent.setup();
    const onUpdate = vi.fn();
    render(<MultiSelectChips onUpdate={onUpdate} />);

    const input = screen.getByRole('textbox');
    await user.type(input, 'Tailwind{Enter}');

    expect(screen.getByText('Tailwind')).toBeInTheDocument();
    expect(onUpdate).toHaveBeenCalledWith(
      expect.arrayContaining([expect.objectContaining({ name: 'Tailwind' })])
    );
    expect(input).toHaveValue('');
  });

  it('does not add duplicate tags (case insensitive)', async () => {
    const user = userEvent.setup();
    render(<MultiSelectChips initialItems={[{ id: '1', name: 'React' }]} />);

    const input = screen.getByRole('textbox');
    await user.type(input, 'react{Enter}');

    const tags = screen.getAllByRole('row');
    expect(tags).toHaveLength(1);
  });

  it('removes a tag when clicking the remove button', async () => {
    const user = userEvent.setup();
    render(<MultiSelectChips initialItems={[{ id: '1', name: 'React' }]} />);

    const removeButton = screen.getByRole('button', { name: /remove/i });
    await user.click(removeButton);

    expect(screen.queryByText('React')).not.toBeInTheDocument();
  });

  describe('Popover Mode', () => {
    it('shows tags in a popover only when items exist and input is clicked', async () => {
      render(<MultiSelectChips displayMode="popover" initialItems={mockItems} />);

      expect(screen.queryByRole('list')).not.toBeInTheDocument();
      const input = screen.getByRole('textbox');
      await userEvent.click(input);

      const tagList = screen.getByRole('grid');
      expect(tagList).toBeInTheDocument();
      expect(screen.getByText('React')).toBeInTheDocument();
    });

    it('closes the popover when clicking outside', async () => {
      render(
        <div>
          <div data-testid="outside">Outside Area</div>
          <MultiSelectChips displayMode="popover" initialItems={mockItems} />
        </div>
      );
      await userEvent.click(screen.getByRole('textbox'));
      expect(screen.getByText('React')).toBeInTheDocument();
      await userEvent.click(screen.getByTestId('outside'));
      expect(screen.queryByText('React')).not.toBeInTheDocument();
    });
  });
});
