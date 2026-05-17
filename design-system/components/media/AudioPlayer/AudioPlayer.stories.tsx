import type { Meta, StoryObj } from '@storybook/react-vite';
import { AudioPlayer, type AudioSource, type PlayerConfig } from './index';

const mp3Source: AudioSource = {
  url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
  type: 'audio/mpeg',
};

const wavSource: AudioSource = {
  url: 'https://upload.wikimedia.org/wikipedia/commons/1/13/1951-test.wav',
  type: 'audio/wav',
};

const oggSource: AudioSource = {
  url: 'https://upload.wikimedia.org/wikipedia/commons/c/c8/Example.ogg',
  type: 'audio/ogg',
};

const defaultConfig: PlayerConfig = {
  theme: 'light',
  showVolume: true,
  showTimestamp: true,
  autoLoop: false,
  accentColor: '#ef4444',
};

const meta: Meta<typeof AudioPlayer> = {
  title: 'Media/Audio Player',
  component: AudioPlayer,
  tags: ['autodocs'],
  argTypes: {
    title: {
      description: 'Title of the audio track',
      control: 'text',
    },
    poster: {
      description: 'Image poster / thumbnail for the track',
      control: 'text',
    },
    config: {
      description: 'Player configuration options',
      control: 'object',
    },
  },
};

export default meta;
type Story = StoryObj<typeof AudioPlayer>;

export const Default: Story = {
  args: {
    source: mp3Source,
    title: 'Default MP3 Track',
    poster: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format',
    config: defaultConfig,
  },
  parameters: {
    docs: {
      source: {
        code: `import { AudioPlayer, type AudioSource, type PlayerConfig } from '@d4ai/x1compoenents/media';

const source: AudioSource = {
  url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
  type: 'audio/mpeg',
};

const config: PlayerConfig = {
  theme: 'light',
  showVolume: true,
  showTimestamp: true,
  autoLoop: false,
  accentColor: '#ef4444',
};

export function AudioPlayerExample() {
  return (
    <AudioPlayer
      source={source}
      title="My Audio Track"
      poster="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format"
      config={config}
    />
  );
}`,
      },
    },
  },
};

export const WAVTrack: Story = {
  args: {
    source: wavSource,
    title: 'Sample WAV Track',
    poster:
      'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?auto=format&fit=crop&w=800&q=80',
    config: defaultConfig,
  },
};

export const OGGTrackWithAutoLoop: Story = {
  args: {
    source: oggSource,
    title: 'Dark Looping Track',
    poster:
      'https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=800&q=80',
    config: {
      theme: 'dark',
      showVolume: true,
      showTimestamp: true,
      autoLoop: true,
      accentColor: '#22c55e',
    },
  },
};

export const WithOutPoster: Story = {
  args: {
    source: mp3Source,
    title: 'Without Poster',
    config: defaultConfig,
  },
};
