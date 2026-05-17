import { AudioPlayer } from '@d4ai/x1compoenents/media';
import { Music } from 'lucide-react';
import { Section } from '../shared';

export function AudioDemo() {
  // synthwave-mix.json
  const AUDIO_TRACK_CONFIG = {
    title: 'Midnight City - Synthwave Mix',
    source: {
      url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
      type: 'audio/mpeg',
    },
    poster:
      'https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?auto=format&fit=crop&q=80&w=400',
    config: {
      theme: 'light' as const,
      accentColor: '#6366f1',
      showVolume: true,
      showTimestamp: true,
    },
  };

  return (
    <Section
      title="Audio Player"
      description="Track metadata and theme settings encapsulated in a single object."
    >
      <div className="max-w-xl p-6 rounded-2xl bg-gradient-to-br from-slate-50 to-slate-100 shadow-inner">
        <div className="flex items-center gap-2 mb-4 text-slate-500">
          <Music className="w-4 h-4" />
          <span className="text-xs font-bold uppercase tracking-wider">Now Playing</span>
        </div>

        <AudioPlayer {...AUDIO_TRACK_CONFIG} />
      </div>
    </Section>
  );
}
