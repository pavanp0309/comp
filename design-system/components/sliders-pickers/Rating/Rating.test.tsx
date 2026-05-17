import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { ThumbsDown, ThumbsUp } from 'lucide-react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import '@testing-library/jest-dom/vitest';
import { Rating } from './index';

afterEach(() => {
  cleanup();
});

describe('Rating Component', () => {
  it('renders the correct number of stars based on maxValue', () => {
    render(<Rating maxValue={5} label="Rate Us" />);
    const items = screen.getAllByRole('radio');
    expect(items).toHaveLength(5);
    expect(screen.getByText('Rate Us')).toBeInTheDocument();
  });

  it('updates the value when a radio is clicked', () => {
    const onChange = vi.fn();
    render(<Rating maxValue={5} onChange={onChange} />);

    const radios = screen.getAllByRole('radio');
    fireEvent.click(radios[3]);

    expect(onChange).toHaveBeenCalledWith(4);
  });

  it('shows descriptions correctly when provided', () => {
    const descriptions = ['Bad', 'Good'];
    render(<Rating maxValue={2} descriptions={descriptions} />);

    expect(screen.getByText('Bad')).toBeInTheDocument();
    expect(screen.getByText('Good')).toBeInTheDocument();
  });

  it('applies the correct color class for specific ratings', () => {
    const { container } = render(<Rating value={5} maxValue={5} />);
    const activeIcon = container.querySelector('.text-rating-5');

    expect(activeIcon).toBeInTheDocument();
  });

  it('changes hover state on mouse enter and clears on mouse leave', () => {
    const { container } = render(<Rating value={1} maxValue={5} />);
    const radioGroup = screen.getByRole('radiogroup');

    const radios = screen.getAllByRole('radio');
    fireEvent.mouseEnter(radios[2]);
    const hoveredIcon = container.querySelector('.text-rating-3');
    expect(hoveredIcon).not.toBeNull();
    expect(hoveredIcon).toBeInTheDocument();

    fireEvent.mouseLeave(radioGroup);

    expect(container.querySelector('.text-rating-3')).toBeNull();
    expect(container.querySelector('.text-rating-1')).toBeInTheDocument();
  });

  it('handles custom icons (like Achievement or Thumbs)', () => {
    render(
      <Rating
        maxValue={2}
        icons={[
          <ThumbsDown key="down" data-testid="down" />,
          <ThumbsUp key="up" data-testid="up" />,
        ]}
      />
    );

    expect(screen.getByTestId('down')).toBeInTheDocument();
    expect(screen.getByTestId('up')).toBeInTheDocument();
  });

  it('changes hover state on mouse enter and clears on mouse leave', () => {
    const { container } = render(<Rating value={1} maxValue={5} />);

    const radioGroup = screen.getByRole('radiogroup');

    const radios = screen.getAllByRole('radio');

    fireEvent.mouseEnter(radios[2]);

    const hoveredIcon = container.querySelector('.text-rating-3');
    expect(hoveredIcon).not.toBeNull();
    expect(hoveredIcon).toBeInTheDocument();
    fireEvent.mouseLeave(radioGroup);

    expect(container.querySelector('.text-rating-3')).toBeNull();
    expect(container.querySelector('.text-rating-1')).toBeInTheDocument();
  });
});
