import type { Meta, StoryObj } from '@storybook/react-vite';
import { VideoPlayer } from './VideoPlayer';

const meta: Meta<typeof VideoPlayer> = {
  title: 'Media/Video Player',
  component: VideoPlayer,
  tags: ['autodocs'],
  argTypes: {
    provider: {
      control: 'select',
      options: ['html5', 'youtube', 'vimeo'],
    },
  },
  decorators: [
    (Story) => (
      <div className="grid lg:grid-cols-2 justify-center">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof VideoPlayer>;

export const HTML5: Story = {
  args: {
    provider: 'html5',
    src: 'https://vjs.zencdn.net/v/oceans.mp4',
    poster: 'https://vjs.zencdn.net/v/oceans.png',
    options: {
      controls: true,
      autoplay: false,
    },
  },
  parameters: {
    docs: {
      source: {
        code: `import { VideoPlayer, type VideoPlayerProps, type TrackProps } from '@d4ai/x1compoenents/media';

const captions: TrackProps[] = [
  { src: 'https://vjs.zencdn.net/v/oceans.vtt', label: 'English', srclang: 'en', default: true },
];

const props: VideoPlayerProps = {
  provider: 'html5',
  src: 'https://vjs.zencdn.net/v/oceans.mp4',
  poster: 'https://vjs.zencdn.net/v/oceans.png',
  tracks: captions,
  options: { controls: true, autoplay: false },
};

export function VideoPlayerExample() {
  return <VideoPlayer {...props} />;
}`,
      },
    },
  },
};

export const HTML5WithCaptions: Story = {
  args: {
    provider: 'html5',
    src: 'https://vjs.zencdn.net/v/oceans.mp4',
    tracks: [
      {
        src: 'https://vjs.zencdn.net/v/oceans.vtt',
        label: 'English',
        srclang: 'en',
        default: true,
      },
    ],
  },
};

export const YouTube: Story = {
  args: {
    provider: 'youtube',
    src: 'https://www.youtube.com/watch?v=aqz-KE-bpKQ',
    poster: 'https://img.youtube.com/vi/aqz-KE-bpKQ/maxresdefault.jpg',
  },
};

export const Vimeo: Story = {
  args: {
    provider: 'vimeo',
    src: 'https://vimeo.com/1084537',
    options: {
      controls: true,
    },
  },
};

export const AutoplayMuted: Story = {
  args: {
    provider: 'html5',
    src: 'https://vjs.zencdn.net/v/oceans.mp4',
    options: {
      autoplay: true,
      muted: true,
      loop: true,
    },
  },
};
