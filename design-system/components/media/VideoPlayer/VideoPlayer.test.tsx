import { render } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import Vlitejs from '../../../vlite-lib';
import { VideoPlayer } from './VideoPlayer';
import '@testing-library/jest-dom';

vi.mock('../../../vlite-lib', () => {
  return {
    // biome-ignore lint/complexity/useArrowFunction: regular function required so vi mock can be called with `new`
    default: vi.fn().mockImplementation(function (_element, config) {
      return {
        destroy: vi.fn(),
        player: { destroy: vi.fn() },
        ...config,
      };
    }),
  };
});

describe('VideoPlayer Component', () => {
  const defaultProps = {
    src: 'https://vjs.zencdn.net/v/oceans.mp4',
    provider: 'html5' as const,
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders an HTML5 video element when provider is html5', () => {
    const { container } = render(<VideoPlayer {...defaultProps} />);

    const videoElement = container.querySelector('video');
    expect(videoElement).toBeInTheDocument();
    expect(videoElement).toHaveAttribute('src', defaultProps.src);
    expect(videoElement).toHaveClass('vlite-js');
  });

  it('renders track elements when captions are provided', () => {
    const tracks = [{ src: 'test.vtt', label: 'English', srclang: 'en', default: true }];

    const { container } = render(<VideoPlayer {...defaultProps} tracks={tracks} />);

    const trackElement = container.querySelector('track');
    expect(trackElement).toBeInTheDocument();
    expect(trackElement).toHaveAttribute('label', 'English');
    expect(trackElement).toHaveAttribute('kind', 'captions');
  });

  it('renders a div with data-youtube-id for YouTube provider', () => {
    const youtubeUrl = 'https://www.youtube.com/watch?v=aqz-KE-bpKQ';
    const { container } = render(<VideoPlayer src={youtubeUrl} provider="youtube" />);

    const divElement = container.querySelector('div[data-youtube-id]');
    expect(divElement).toBeInTheDocument();

    expect(divElement).toHaveAttribute('data-youtube-id', 'aqz-KE-bpKQ');
  });

  it('initializes Vlitejs with the correct options', () => {
    render(<VideoPlayer {...defaultProps} options={{ autoplay: true }} />);

    expect(Vlitejs).toHaveBeenCalled();

    const constructorCalls = vi.mocked(Vlitejs).mock.calls[0];
    expect(constructorCalls[1].options.autoplay).toBe(true);
  });
});
