import { useEffect, useRef } from 'react';
import { injectStyle } from '../../../utils/dom';
import Vlitejs from '../../../vlite-lib';
import vliteCSS from '../vendor-vlite.css?inline';

export interface TrackProps {
  src: string;
  label: string;
  srclang: string;
  default?: boolean;
}

export interface VideoPlayerProps {
  src: string;
  poster?: string;
  provider?: 'html5' | 'youtube' | 'vimeo';
  options?: Record<string, unknown>;
  tracks?: TrackProps[];
  onReady?: (player: Vlitejs) => void;
}

const getMediaId = (url: string, type: string): string => {
  if (type === 'youtube') {
    const match = url.match(
      /(?:youtu\.be\/|youtube\.com(?:\/embed\/|\/v\/|\/watch\?v=))([\w-]{11})/
    );

    return match?.[1] ?? url;
  }

  if (type === 'vimeo') {
    const unlistedMatch = url?.match(/vimeo\.com\/(\d+)\/([\w]+)/);
    if (unlistedMatch) return `${unlistedMatch[1]}?h=${unlistedMatch[2]}`;

    const standardMatch = url?.match(/(?:vimeo\.com\/|player\.vimeo\.com\/video\/)(\d+)/);

    return standardMatch?.[1] ?? url;
  }

  return url;
};

export const VideoPlayer = ({
  src,
  poster,
  provider = 'html5',
  options = {},
  tracks = [],
  onReady,
}: VideoPlayerProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<Vlitejs | null>(null);

  useEffect(() => {
    injectStyle('__vlitejs_css__', vliteCSS);
  }, []);

  useEffect(() => {
    if (!containerRef.current) return;

    // Cleanup old instance
    if (playerRef.current && typeof playerRef.current.player?.destroy === 'function') {
      try {
        playerRef.current.player.destroy();
      } catch (e) {
        console.warn('vLite cleanup prevented crash:', e);
      }
      playerRef.current = null;
    }

    containerRef.current.replaceChildren();

    let element: HTMLElement;
    if (provider === 'html5') {
      const video = document.createElement('video');
      video.className = 'vlite-js';
      video.setAttribute('src', src);
      video.setAttribute('playsinline', 'true');
      video.setAttribute('crossorigin', 'anonymous'); // CORS captions
      if (poster) video.setAttribute('poster', poster);

      // tracks
      if (Array.isArray(tracks)) {
        tracks.forEach((track) => {
          const t = document.createElement('track');
          t.kind = 'captions';
          t.label = track.label;
          t.srclang = track.srclang;
          t.src = track.src;
          if (track.default) t.setAttribute('default', 'true');
          video.appendChild(t);
        });
      }
      element = video;
    } else {
      element = document.createElement('div');
      const mediaId = getMediaId(src, provider || 'html5');
      element.setAttribute(`data-${provider}-id`, mediaId);
      element.id = `vlite-${provider}-${Math.random().toString(36).substring(2, 11)}`;
    }

    containerRef.current.appendChild(element);

    // Initialize vLite
    try {
      playerRef.current = new Vlitejs(element, {
        provider,
        options: {
          controls: true,
          poster,
          ...options,
        },
        onReady: (player: Vlitejs) => onReady?.(player),
      });
    } catch (err) {
      console.error(`vLitejs [${provider}] failed:`, err);
    }

    return () => {
      if (playerRef.current && typeof playerRef.current.player?.destroy === 'function') {
        try {
          playerRef.current.player.destroy();
        } catch (_e) {}
      }
    };
  }, [src, provider, poster, options, onReady, tracks]);

  return (
    <div
      ref={containerRef}
      className="vlite-container"
      style={{
        width: '100%',
        aspectRatio: '16/9',
        background: '#000',
        borderRadius: '8px',
        overflow: 'hidden',
        position: 'relative',
      }}
    />
  );
};
