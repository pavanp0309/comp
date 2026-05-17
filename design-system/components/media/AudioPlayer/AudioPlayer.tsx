import { Pause, Play, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import type React from 'react';
import { useEffect, useRef, useState } from 'react';
import { injectStyle } from '../../../utils/dom';
import Vlitejs from '../../../vlite-lib';
import vliteCSS from '../vendor-vlite.css?inline';

export type AudioMimeType = 'audio/mpeg' | 'audio/ogg' | 'audio/wav';

export interface AudioSource {
  url: string;
  type: AudioMimeType;
}

export interface PlayerConfig {
  theme: 'light' | 'dark';
  showVolume: boolean;
  showTimestamp: boolean;
  autoLoop: boolean;
  accentColor: string;
}

export interface AudioPlayerProps {
  source: AudioSource;
  title: string;
  poster?: string;
  config: PlayerConfig;
}

export const AudioPlayer: React.FC<AudioPlayerProps> = ({ source, title, poster, config }) => {
  const audioRef = useRef<HTMLAudioElement>(null);
  const vliteInstance = useRef<Vlitejs | null>(null);

  const [isScrubbing, setIsScrubbing] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(1);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isBuffering, setIsBuffering] = useState(false);

  useEffect(() => {
    injectStyle('__vlitejs_css__', vliteCSS);
  }, []);

  useEffect(() => {
    if (audioRef.current && !vliteInstance.current) {
      vliteInstance.current = new Vlitejs(audioRef.current, {
        options: { controls: false, autoplay: false, loop: config.autoLoop },
      });
    }
    return () => vliteInstance.current?.player.destroy();
  }, [config.autoLoop]);

  // reload the audio if the source changes
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.load();
    }
  }, []);

  useEffect(() => {
    const el = audioRef.current;
    if (!el) return;

    const sync = () => {
      if (!isScrubbing) setCurrentTime(el.currentTime);
      setDuration(el.duration || 0);
      setIsPlaying(!el.paused);
      setIsMuted(el.muted);
      setVolume(el.volume);
    };

    const handleLoadStart = () => setIsBuffering(true);
    const handleCanPlay = () => setIsBuffering(false);
    const handleWaiting = () => setIsBuffering(true);
    const handlePlaying = () => setIsBuffering(false);

    const events = [
      'timeupdate',
      'loadedmetadata',
      'durationchange',
      'play',
      'pause',
      'volumechange',
      'seeked',
    ];

    events.forEach((ev) => {
      el.addEventListener(ev, sync);
    });
    el.addEventListener('waiting', handleWaiting);
    el.addEventListener('playing', handlePlaying);
    el.addEventListener('loadstart', handleLoadStart);
    el.addEventListener('canplay', handleCanPlay);

    return () => {
      events.forEach((ev) => {
        el.removeEventListener(ev, sync);
      });
      el.removeEventListener('waiting', handleWaiting);
      el.removeEventListener('playing', handlePlaying);
      el.removeEventListener('loadstart', handleLoadStart);
      el.removeEventListener('canplay', handleCanPlay);
    };
  }, [isScrubbing]);

  const handleTogglePlay = () => {
    if (!audioRef.current) return;
    isPlaying ? audioRef.current.pause() : audioRef.current.play();
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setCurrentTime(val);
    if (audioRef.current) audioRef.current.currentTime = val;
  };

  const handleReplay = () => {
    if (!audioRef.current) return;
    setIsBuffering(true);
    audioRef.current.currentTime = 0;
    audioRef.current.play();
  };

  const formatTime = (s: number) => {
    if (!s || Number.isNaN(s)) return '0:00';
    const mins = Math.floor(s / 60);
    const secs = Math.floor(s % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div
      className={`w-full max-w-md overflow-hidden rounded-3xl border shadow-xl transition-all ${config.theme === 'dark' ? 'bg-inverse text-card border-soft' : 'bg-card text-inverse border-dim'}`}
    >
      {poster && (
        <div className="relative w-full h-48 overflow-hidden">
          <img
            src={poster}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-default to-transparent" />
        </div>
      )}

      <audio ref={audioRef} className="vlite-js" crossOrigin="anonymous" preload="metadata">
        <source src={source.url} type={source.type} />
        <track kind="captions" />
      </audio>

      <div className="p-6 flex flex-col gap-6">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="font-bold text-xl truncate leading-tight">{title}</h3>
            <p className="text-xs opacity-50 font-medium mt-1">
              Format: <span className="uppercase text-info-500">{source.type.split('/')[1]}</span>
            </p>
          </div>
          <p className="text-xs font-mono opacity-50 tabular-nums">
            {formatTime(currentTime)} / {formatTime(duration)}
          </p>
        </div>

        <input
          type="range"
          min="0"
          max={duration || 100}
          step="0.1"
          value={currentTime}
          onChange={handleSeek}
          onMouseDown={() => setIsScrubbing(true)}
          onMouseUp={() => setIsScrubbing(false)}
          className="w-full h-2 rounded-lg appearance-none bg-dim dark:bg-soft cursor-pointer"
          style={{ accentColor: config.accentColor }}
        />

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={handleTogglePlay}
              disabled={isBuffering}
              aria-label={isPlaying ? 'Pause' : 'Play'}
              className="w-14 h-14 flex items-center justify-center rounded-full shadow-lg transition-all active:scale-95 disabled:opacity-80"
              style={{ backgroundColor: config.accentColor, color: '#fff' }}
            >
              {isBuffering ? (
                <div className="w-6 h-6 border-2 border-dim border-t-card rounded-full animate-spin" />
              ) : isPlaying ? (
                <Pause size={28} fill="white" />
              ) : (
                <Play size={28} fill="white" className="ml-1" />
              )}
            </button>

            <button
              type="button"
              onClick={handleReplay}
              aria-label="Replay"
              className="p-2 opacity-50 hover:opacity-100"
            >
              <RotateCcw size={22} />
            </button>
          </div>

          {config.showVolume && (
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  if (audioRef.current) audioRef.current.muted = !isMuted;
                }}
                aria-label={isMuted ? 'Unmute' : 'Mute'}
              >
                {isMuted || volume === 0 ? (
                  <VolumeX size={20} className="text-error-500" />
                ) : (
                  <Volume2 size={20} />
                )}
              </button>
              <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={isMuted ? 0 : volume}
                onChange={(e) => {
                  if (audioRef.current) audioRef.current.volume = parseFloat(e.target.value);
                }}
                className="w-24 h-1 accent-zinc-500 cursor-pointer"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
