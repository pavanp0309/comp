import { VideoPlayer } from '@d4ai/x1compoenents/media';
import { Film, Youtube } from 'lucide-react';
import { Section } from '../shared';

export function VideoDemo() {
  // 1. html5-video.json
  const LOCAL_VIDEO_CONFIG = {
    provider: 'html5' as const,
    src: 'https://vjs.zencdn.net/v/oceans.mp4',
    poster: 'https://vjs.zencdn.net/v/oceans.png',
  };

  // 2. youtube-video.json
  const YOUTUBE_VIDEO_CONFIG = {
    provider: 'youtube' as const,
    src: 'https://www.youtube.com/watch?v=aqz-KE-bpKQ',
  };

  // 3. vimeo-video.json
  const VIMEO_VIDEO_CONFIG = {
    provider: 'vimeo' as const,
    src: 'https://vimeo.com/1084537',
  };

  const VIDEO_SECTIONS = [
    { label: 'Local / HTML5', icon: <Film className="w-4 h-4" />, config: LOCAL_VIDEO_CONFIG },
    {
      label: 'YouTube Embed',
      icon: <Youtube className="w-4 h-4 text-red-600" />,
      config: YOUTUBE_VIDEO_CONFIG,
    },
    {
      label: 'Vimeo Embed',
      icon: <Youtube className="w-4 h-4 text-blue-500" />,
      config: VIMEO_VIDEO_CONFIG,
    },
  ];

  return (
    <Section title="Video Player" description="Provider logic isolated into configuration objects.">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {VIDEO_SECTIONS.map((item, idx) => (
          <div key={`${idx}-index`} className="space-y-3">
            <div className="flex items-center gap-2 text-sm font-medium text-slate-600">
              {item.icon} {item.label}
            </div>
            <div className="rounded-xl overflow-hidden shadow-lg border bg-black">
              <VideoPlayer {...item.config} />
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
