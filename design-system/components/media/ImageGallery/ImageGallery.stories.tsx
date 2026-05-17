import type { Meta, StoryObj } from '@storybook/react-vite';
import { type GalleryImage, ImageGallery } from './ImageGallery';

const SAMPLE_IMAGES: GalleryImage[] = [
  { id: '1', url: 'https://picsum.photos/id/1018/600/400', title: 'Mountain View' },
  { id: '2', url: 'https://picsum.photos/id/1015/600/400', title: 'Forest Path' },
  { id: '3', url: 'https://picsum.photos/id/1019/600/400', title: 'Lake Reflection' },
  { id: '4', url: 'https://picsum.photos/id/1020/600/400', title: 'Desert Dunes' },
];

const meta: Meta<typeof ImageGallery> = {
  title: 'Media/Image Gallery',
  component: ImageGallery,
  args: {
    images: SAMPLE_IMAGES,
    isLoading: false,
    perPage: 1,
    gap: '1rem',
    padding: '0',
    imageFit: 'contain',
    showNumbers: false,
    showProgress: false,
    progressColor: '#4ade80',
    autoScroll: false,
    scrollSpeed: 1,
    title: 'Image Gallery',
  },
};

export default meta;
type Story = StoryObj<typeof ImageGallery>;

// Default gallery
export const Default: Story = {
  decorators: [
    (Story) => (
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <Story />
      </div>
    ),
  ],
  parameters: {
    docs: {
      source: {
        code: `import { ImageGallery, type GalleryImage } from '@d4ai/x1compoenents/media';

const SAMPLE_IMAGES: GalleryImage[] = [
  { id: '1', url: 'https://picsum.photos/id/1018/600/400', title: 'Mountain View' },
  { id: '2', url: 'https://picsum.photos/id/1015/600/400', title: 'Forest Path' },
  { id: '3', url: 'https://picsum.photos/id/1019/600/400', title: 'Lake Reflection' },
  { id: '4', url: 'https://picsum.photos/id/1020/600/400', title: 'Desert Dunes' },
];

export function ImageGalleryExample() {
  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <ImageGallery images={SAMPLE_IMAGES} />
    </div>
  );
}`,
      },
    },
  },
};

// Loading state
export const Loading: Story = {
  args: {
    isLoading: true,
    showNumbers: false,
  },
};

// With progress bar
export const WithProgress: Story = {
  args: {
    showProgress: true,
    progressColor: '#10b981',
  },
};

// With numbered pagination
export const WithNumbers: Story = {
  args: {
    showNumbers: true,
  },
};

// AutoScroll enabled
export const AutoScroll: Story = {
  args: {
    autoScroll: true,
    scrollSpeed: 0.5,
    perPage: 1,
    padding: '10%',
    showProgress: true,
    showNumbers: true,
    imageFit: 'cover',
    title: 'AutoScroll Gallery',
  },
};

// Multiple slides per page
export const MultiplePerPage: Story = {
  args: {
    perPage: 3,
    gap: '0.5rem',
  },
};

// Cover fit images
export const CoverFit: Story = {
  args: {
    imageFit: 'cover',
  },
};
