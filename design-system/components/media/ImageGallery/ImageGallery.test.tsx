import { cleanup, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { type GalleryImage, ImageGallery } from './ImageGallery';
import '@testing-library/jest-dom/vitest';

const mockImages: GalleryImage[] = [
  { id: '1', url: 'https://test.com/1.jpg', alt: 'Image 1' },
  { id: '2', url: 'https://test.com/2.jpg', alt: 'Image 2' },
  { id: '3', url: 'https://test.com/3.jpg', alt: 'Image 3' },
];

vi.mock('@splidejs/react-splide', () => {
  return {
    Splide: ({ children, ...props }: { children?: React.ReactNode; [key: string]: unknown }) => (
      <div data-testid="splide" {...props}>
        {children}
      </div>
    ),
    SplideSlide: ({ children }: { children?: React.ReactNode }) => (
      <div data-testid="splide-slide">{children}</div>
    ),
    SplideTrack: ({ children }: { children?: React.ReactNode }) => (
      <div data-testid="splide-track">{children}</div>
    ),
  };
});

vi.mock('@splidejs/splide-extension-auto-scroll', () => ({
  AutoScroll: vi.fn(() => ({})),
}));

describe('ImageGallery Component', () => {
  beforeEach(() => {
    cleanup();
    vi.clearAllMocks();
  });

  it('renders "No images" when the array is empty', () => {
    render(<ImageGallery images={[]} />);
    expect(screen.getByText(/no images/i)).toBeInTheDocument();
  });

  it('renders a loading skeleton when isLoading is true', () => {
    const { container } = render(<ImageGallery images={mockImages} isLoading={true} />);
    expect(container.querySelector('.animate-pulse')).toBeInTheDocument();
  });

  it('renders the correct number of images', () => {
    render(<ImageGallery images={mockImages} />);
    const images = screen.getAllByRole('img');
    expect(images.length).toBeGreaterThanOrEqual(mockImages.length);
  });

  it('displays the title when provided', () => {
    render(<ImageGallery images={mockImages} title="Travel Gallery" />);
    expect(screen.getByText('Travel Gallery')).toBeInTheDocument();
  });

  it('renders numeric pagination when showNumbers is true', () => {
    render(<ImageGallery images={mockImages} showNumbers={true} />);

    expect(screen.getByText('1')).toBeInTheDocument();
    expect(screen.getByText('2')).toBeInTheDocument();
    expect(screen.getByText('3')).toBeInTheDocument();
  });

  it('renders thumbnails when showNumbers is false and perPage is 1', () => {
    render(<ImageGallery images={mockImages} showNumbers={false} perPage={1} />);
    const thumbnails = screen.getByLabelText(/gallery thumbnails/i);
    expect(thumbnails).toBeInTheDocument();
  });

  it('applies the correct object-fit class based on props', () => {
    const { rerender } = render(<ImageGallery images={mockImages} imageFit="cover" />);
    let img = screen.getAllByRole('img')[0];
    expect(img).toHaveClass('object-cover');

    rerender(<ImageGallery images={mockImages} imageFit="contain" />);
    img = screen.getAllByRole('img')[0];
    expect(img).toHaveClass('object-contain');
  });

  it('shows progress bar only when showProgress is true', () => {
    const { container, rerender } = render(
      <ImageGallery images={mockImages} showProgress={false} />
    );
    expect(container.querySelector('.bg-accent')).not.toBeInTheDocument();

    rerender(<ImageGallery images={mockImages} showProgress={true} />);
    expect(container.querySelector('.bg-accent')).toBeInTheDocument();
  });
});
