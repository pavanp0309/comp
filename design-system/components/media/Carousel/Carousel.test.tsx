import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { Carousel } from './index';

const mockImages = [
  { id: '1', url: 'test1.jpg', alt: 'Image 1', title: 'Title 1' },
  { id: '2', url: 'test2.jpg', alt: 'Image 2', title: 'Title 2' },
  { id: '3', url: 'test3.jpg', alt: 'Image 3', title: 'Title 3' },
];

describe('Carousel Component', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('renders the first image and title on load', () => {
    render(<Carousel images={mockImages} />);

    expect(screen.getByText('Title 1')).toBeInTheDocument();
    expect(screen.getByAltText('Image 1')).toBeInTheDocument();
  });

  it('navigates to the next slide when the next button is clicked', () => {
    render(<Carousel images={mockImages} />);
    const buttons = screen.getAllByRole('button');
    const nextButton = buttons[1];
    fireEvent.click(nextButton);

    expect(screen.getByText('Title 2')).toBeInTheDocument();
  });

  it('loops back to the first slide after the last slide', () => {
    render(<Carousel images={mockImages} />);

    const nextButton = screen.getAllByRole('button')[1];

    fireEvent.click(nextButton);
    fireEvent.click(nextButton);
    fireEvent.click(nextButton);

    expect(screen.getByText(/Title 1/i)).toBeInTheDocument();
  });

  it('automatically advances slides when autoPlay is true', () => {
    render(<Carousel images={mockImages} autoPlay={true} interval={3000} />);

    expect(screen.getByText('Title 1')).toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(3000);
    });

    expect(screen.getByText('Title 2')).toBeInTheDocument();
  });

  it('pauses auto-play on mouse enter and resumes on mouse leave', () => {
    render(<Carousel images={mockImages} autoPlay={true} interval={3000} />);

    const gallery = screen.getByLabelText('Image Gallery');
    const container = gallery.closest('.group');

    // Ensure container exists for the test to proceed
    expect(container).toBeDefined();

    if (container) {
      fireEvent.mouseEnter(container);

      act(() => {
        vi.advanceTimersByTime(3000);
      });

      expect(screen.getByText('Title 1')).toBeInTheDocument();

      fireEvent.mouseLeave(container);
    }

    act(() => {
      vi.advanceTimersByTime(3000);
    });

    expect(screen.getByText('Title 2')).toBeInTheDocument();
  });
});
