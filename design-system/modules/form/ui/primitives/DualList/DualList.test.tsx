import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { DualList } from './DualList';

const ITEMS = [
  { id: '1', label: 'Engineering' },
  { id: '2', label: 'Design' },
  { id: '3', label: 'Product' },
  { id: '4', label: 'Marketing' },
];

describe('form/DualList', () => {
  it('renders all items in the left column initially', () => {
    render(<DualList items={ITEMS} aria-label="departments" onChange={() => {}} />);

    const left = screen.getByRole('listbox', { name: 'Available' });
    expect(left).toBeInTheDocument();
    ITEMS.forEach(({ label }) => {
      expect(screen.getByRole('option', { name: label })).toBeInTheDocument();
    });
  });

  it('renders defaultValue items in the right column', () => {
    render(<DualList items={ITEMS} defaultValue={['2', '4']} onChange={() => {}} />);

    const right = screen.getByRole('listbox', { name: 'Selected' });
    const left = screen.getByRole('listbox', { name: 'Available' });

    expect(right).toHaveTextContent('Design');
    expect(right).toHaveTextContent('Marketing');
    expect(left).not.toHaveTextContent('Design');
    expect(left).not.toHaveTextContent('Marketing');
  });

  it('moves highlighted item to right on button press when autoMove is disabled', async () => {
    const onChange = vi.fn();
    const user = userEvent.setup();

    render(<DualList items={ITEMS} autoMove={false} onChange={onChange} />);

    await user.click(screen.getByRole('option', { name: 'Engineering' }));
    await user.click(screen.getByRole('button', { name: /Move to Selected/i }));

    expect(onChange).toHaveBeenCalledWith(['1']);
    expect(screen.getByRole('listbox', { name: 'Selected' })).toHaveTextContent('Engineering');
  });

  it('moves highlighted item back to left on button press when autoMove is disabled', async () => {
    const onChange = vi.fn();
    const user = userEvent.setup();

    render(<DualList items={ITEMS} autoMove={false} defaultValue={['1']} onChange={onChange} />);

    await user.click(screen.getByRole('option', { name: 'Engineering' }));
    await user.click(screen.getByRole('button', { name: /Move to Available/i }));

    expect(onChange).toHaveBeenCalledWith([]);
    expect(screen.getByRole('listbox', { name: 'Available' })).toHaveTextContent('Engineering');
  });

  it('does not move when no item is highlighted', async () => {
    const onChange = vi.fn();
    const user = userEvent.setup();

    render(<DualList items={ITEMS} autoMove={false} onChange={onChange} />);

    const btn = screen.getByRole('button', { name: /Move to Selected/i });
    expect(btn).toBeDisabled();
    await user.click(btn);

    expect(onChange).not.toHaveBeenCalled();
  });

  it('moves item immediately by default', async () => {
    const onChange = vi.fn();
    const user = userEvent.setup();

    render(<DualList items={ITEMS} onChange={onChange} />);

    await user.click(screen.getByRole('option', { name: 'Product' }));

    expect(onChange).toHaveBeenCalledWith(['3']);
    expect(screen.getByRole('listbox', { name: 'Selected' })).toHaveTextContent('Product');
  });

  it('renders error message below the list boxes', () => {
    render(
      <DualList
        items={ITEMS}
        aria-invalid
        errorMessage="Select at least one department"
        onChange={() => {}}
      />
    );

    expect(screen.getByText('Select at least one department')).toHaveClass('text-destructive');
  });

  it('shows item counts below each column', () => {
    render(<DualList items={ITEMS} defaultValue={['1', '2']} onChange={() => {}} />);

    const counts = screen.getAllByText('2 items');
    expect(counts).toHaveLength(2); // left: 2 remaining, right: 2 selected
  });
});
