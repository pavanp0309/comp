import type { Meta, StoryObj } from '@storybook/react-vite';
import { Carousel } from './index';

const meta: Meta<typeof Carousel> = {
  title: 'Media/Carousel',
  component: Carousel,
};

export default meta;
type Story = StoryObj<typeof Carousel>;

const sampleImages = [
  {
    id: 1,
    url: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb',
    alt: 'Yosemite Valley',
    title: 'Yosemite National Park',
    description: 'A beautiful view of the valley with high granite cliffs.',
  },
  {
    id: 2,
    url: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05',
    alt: 'Foggy Forest',
    title: 'Misty Mountains',
    description: 'Deep green forests covered in a thick morning mist.',
  },
  {
    id: 3,
    url: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e',
    alt: 'Sunlight through trees',
    title: 'Golden Hour',
    description: 'Sunbeams filtering through the forest canopy.',
  },
];

export const Default: Story = {
  args: {
    images: sampleImages,
    autoPlay: false,
  },
  parameters: {
    docs: {
      source: {
        code: `import { Carousel } from '@d4ai/x1compoenents/media';

type CarouselImage = {
  id: string | number;
  url: string;
  alt?: string;
  title?: string;
  description?: string;
};

const images: CarouselImage[] = [
  {
    id: 1,
    url: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb',
    alt: 'Yosemite Valley',
    title: 'Yosemite National Park',
    description: 'A beautiful view of the valley with high granite cliffs.',
  },
  {
    id: 2,
    url: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05',
    alt: 'Foggy Forest',
    title: 'Misty Mountains',
    description: 'Deep green forests covered in a thick morning mist.',
  },
];

export function CarouselExample() {
  return <Carousel images={images} autoPlay={false} />;
}`,
      },
    },
  },
};

export const AutoPlaying: Story = {
  args: {
    images: sampleImages,
    autoPlay: true,
    interval: 1500,
  },
};

export const DetailedContent: Story = {
  args: {
    images: [
      {
        id: 'promo-1',
        url: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=1200',
        alt: 'Mountain range at sunrise',
        title: 'Exploring the Swiss Alps',
        description:
          'Join us for an exclusive 10-day hiking tour through the heart of the Alps, featuring breathtaking views of the Matterhorn and local alpine culture.',
      },
      {
        id: 'promo-2',
        url: 'https://images.unsplash.com/photo-1502791451862-7bd8c1df43a7?auto=format&fit=crop&q=80&w=1200',
        alt: 'Coastline view',
        title: 'Coastal Getaways',
        description:
          'Discover hidden beaches and pristine blue waters in our latest summer travel guide for 2026.',
      },
    ],
    autoPlay: true,
    interval: 2000,
  },
};

export const CustomStylesContent: Story = {
  args: {
    images: [
      {
        id: 1,
        url: 'https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?auto=format&fit=crop&q=80&w=1200',
        alt: 'Dark moody mountains',
        title: 'Nightfall in the Valley',
        description: 'Testing light text on a dark, complex background with shadows enabled.',
      },
      {
        id: '2',
        url: 'https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?auto=format&fit=crop&q=80&w=1200',
        alt: 'Starry night sky',
        title: 'Stellar Observations',
        description: 'The subtle gradient should help the text pop against the star field.',
      },
    ],
    autoPlay: true,
    interval: 2000,
    titleColor: 'text-error',
    descriptionColor: 'text-warning',
  },
};

export const GridThreeColumns: Story = {
  decorators: [
    (Story) => (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-4">
        <div className="flex flex-col gap-2">
          <span className="text-sm font-medium text-default-500">Column 1</span>
          <Story />
        </div>
        <div className="flex flex-col gap-2">
          <span className="text-sm font-medium text-default-500">Column 2</span>
          <Story />
        </div>
        <div className="flex flex-col gap-2">
          <span className="text-sm font-medium text-default-500">Column 3</span>
          <Story />
        </div>
      </div>
    ),
  ],
  args: {
    images: sampleImages,
    autoPlay: false,
  },
};

export const MixedLayoutGrid: Story = {
  render: (args) => (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-4">
      <div>
        <h4 className="mb-2 text-sm font-bold text-default-500 uppercase">Left Aligned</h4>
        <Carousel {...args} contentPosition="left" />
      </div>
      <div>
        <h4 className="mb-2 text-sm font-bold text-default-500 uppercase">Center Aligned</h4>
        <Carousel {...args} contentPosition="center" />
      </div>
    </div>
  ),
  args: {
    images: sampleImages,
  },
};
