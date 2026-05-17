import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { AudioPlayer, type AudioSource, type PlayerConfig } from './index';
import '@testing-library/jest-dom/vitest';

beforeEach(() => {
  window.HTMLMediaElement.prototype.load = vi.fn();
  window.HTMLMediaElement.prototype.play = vi.fn().mockResolvedValue(undefined);
  window.HTMLMediaElement.prototype.pause = vi.fn();
});

afterEach(() => {
  cleanup();
  vi.clearAllMocks();
});

const mockSource: AudioSource = {
  url: 'https://test.com/audio.wav',
  type: 'audio/wav',
};

const mockConfig: PlayerConfig = {
  theme: 'dark',
  showVolume: true,
  showTimestamp: true,
  autoLoop: false,
  accentColor: '#ff0000',
};

describe('Audio Player Component', () => {
  it('renders the correct title and format', () => {
    render(<AudioPlayer source={mockSource} title="Test Song" config={mockConfig} />);

    expect(screen.getByText('Test Song')).toBeInTheDocument();

    expect(screen.getByText(/wav/i)).toBeInTheDocument();
  });

  it('applies the correct theme class', () => {
    const { container } = render(
      <AudioPlayer source={mockSource} title="Test" config={mockConfig} />
    );

    expect(container.firstChild).toHaveClass('bg-inverse');
  });

  it('toggles play/pause icon when button is clicked', async () => {
    render(<AudioPlayer source={mockSource} title="Test" config={mockConfig} />);

    const playButton = screen.getByRole('button', { name: /^play$/i });

    fireEvent.click(playButton);

    expect(window.HTMLMediaElement.prototype.play).toHaveBeenCalled();
  });

  it('displays the volume slider when showVolume is true', () => {
    render(<AudioPlayer source={mockSource} title="Test" config={mockConfig} />);

    const sliders = screen.getAllByRole('slider');
    expect(sliders.length).toBe(2);
  });

  it('hides the volume slider when showVolume is false', () => {
    const noVolumeConfig = { ...mockConfig, showVolume: false };
    render(<AudioPlayer source={mockSource} title="Test" config={noVolumeConfig} />);

    const sliders = screen.getAllByRole('slider');
    expect(sliders.length).toBe(1);
  });
});
