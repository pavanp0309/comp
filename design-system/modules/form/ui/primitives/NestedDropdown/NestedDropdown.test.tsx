import { fireEvent, render, screen, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import '@testing-library/jest-dom';
import { NestedDropdown } from './index';

const mockData = [
  {
    id: '1',
    name: 'Parent Node',
    children: [{ id: '1-1', name: 'Child Node', href: 'https://google.com' }],
  },
  { id: '2', name: 'Standalone Node' },
];

describe('Nested Dropdown Component', () => {
  it('renders all root level nodes', () => {
    render(<NestedDropdown data={mockData} />);
    expect(screen.getByText('Parent Node')).toBeInTheDocument();
    expect(screen.getByText('Standalone Node')).toBeInTheDocument();
  });

  it('expands children when chevron is clicked', () => {
    render(<NestedDropdown data={mockData} />);

    expect(screen.queryByText('Child Node')).not.toBeInTheDocument();

    const chevron = screen.getByRole('button', { name: /parent node/i });
    fireEvent.click(chevron);
    expect(screen.getByText('Child Node')).toBeInTheDocument();
  });

  it('renders links with correct attributes', async () => {
    render(<NestedDropdown data={mockData} />);

    const parentNode = await screen.findByRole('row', { name: /parent node/i });
    const chevron = within(parentNode).getByRole('button');
    fireEvent.click(chevron);

    const childRow = await screen.findByRole('row', { name: /child node/i });
    expect(childRow).toHaveAttribute('data-href', 'https://google.com');
    expect(childRow).toHaveAttribute('data-target', '_blank');
    expect(childRow).toHaveAttribute('data-rel', 'noopener noreferrer');

    const contentContainer = childRow.querySelector('.cursor-pointer');
    expect(contentContainer).toBeInTheDocument();
  });

  it('calls onSelect when an item is clicked in single select mode', () => {
    const onSelect = vi.fn();
    render(<NestedDropdown data={mockData} onSelect={onSelect} selectionMode="single" />);

    fireEvent.click(screen.getByText('Standalone Node'));
    expect(onSelect).toHaveBeenCalledWith(['2']);
  });

  it('handles checkbox selection in multiple mode', () => {
    const onSelect = vi.fn();
    render(
      <NestedDropdown
        data={mockData}
        onSelect={onSelect}
        selectionMode="multiple"
        showCheckbox={true}
      />
    );

    const checkbox = screen.getAllByRole('checkbox')[1];
    fireEvent.click(checkbox);

    expect(onSelect).toHaveBeenCalledWith(['2']);
  });

  it('opens popover when trigger is clicked', () => {
    render(<NestedDropdown data={mockData} showInPopover={true} triggerLabel="Open Tree" />);

    const trigger = screen.getByRole('button', { name: /open tree/i });
    fireEvent.click(trigger);
    const dialog = screen.getByRole('dialog');
    expect(dialog).toBeInTheDocument();
    const tree = within(dialog).getByRole('treegrid', { name: /nested tree/i });
    expect(tree).toBeInTheDocument();

    expect(within(dialog).getByText('Parent Node')).toBeInTheDocument();
  });

  it('stops propagation on checkbox click to prevent link navigation', () => {
    render(<NestedDropdown data={mockData} showCheckbox={true} />);

    fireEvent.click(screen.getByRole('button', { name: /parent node/i }));

    const childRow = screen.getByText('Child Node').closest('div');
    const checkbox = within(childRow as HTMLElement).getByRole('checkbox');
    fireEvent.click(checkbox);
    expect(checkbox).toBeChecked();
  });
});
