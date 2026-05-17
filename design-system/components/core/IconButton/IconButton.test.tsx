import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { IconButton } from './index';

describe('Icon Button', () => {
  it('renders the correct icon based on iconName string', () => {
    render(<IconButton iconName="Search" aria-label="Search" />);

    const button = screen.getByRole('button', { name: /search/i });
    expect(button).toBeInTheDocument();

    const svg = button.querySelector('svg');
    expect(svg).toHaveClass('lucide-search');
  });

  it('applies the correct size classes', () => {
    render(<IconButton iconName="Plus" aria-label="Add" size="sm" />);
    const button = screen.getByRole('button');

    expect(button).toHaveClass('size-8');
  });

  it('is disabled when isDisabled is true', () => {
    render(<IconButton iconName="Trash" aria-label="Delete" isDisabled />);
    const button = screen.getByRole('button');

    expect(button).toBeDisabled();
    expect(button).toHaveClass('disabled:opacity-50');
  });

  it('renders nothing if an invalid iconName is passed (safety check)', () => {
    render(<IconButton iconName="NonExistentIcon" aria-label="Error" />);
    const button = screen.getByRole('button');

    expect(button.querySelector('svg')).not.toBeInTheDocument();
  });
});
