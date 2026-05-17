declare module 'vlitejs' {
  export interface VliteOptions {
    autoplay?: boolean;
    controls?: boolean;
    provider?: 'html5' | 'youtube' | 'vimeo';
    [key: string]: unknown;
  }

  export default class Vlitejs {
    constructor(selector: string | HTMLElement, options?: VliteOptions);

    static registerProvider(name: string, provider: unknown): void;

    player: {
      play(): void;
      pause(): void;
      destroy(): void;
      [key: string]: unknown;
    };
  }
}

declare module 'vlitejs/providers/youtube' {
  const YoutubeProvider: unknown;
  export default YoutubeProvider;
}

declare module 'vlitejs/providers/vimeo' {
  const VimeoProvider: unknown;
  export default VimeoProvider;
}

declare module 'vlitejs/vlite.css' {
  const css: string;
  export default css;
}
