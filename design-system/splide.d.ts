declare module '@splidejs/react-splide' {
  import { Component, type ReactNode, type RefObject } from 'react';
  import type { Options, Splide as SplideInstance } from '@splidejs/splide';

  export class Splide extends Component<{
    options?: Options;
    hasTrack?: boolean;
    onMove?: (splide: SplideInstance) => void;
    ref?: RefObject<SplideInstance>;
    children?: ReactNode;
    [key: string]: unknown;
  }> {
    go(index: number | string): void;
    index: number;
  }

  export class SplideSlide extends Component<{ children?: ReactNode }> {}
  export class SplideTrack extends Component<{ className?: string; children?: ReactNode }> {}
}

declare module '@splidejs/react-splide/css' {
  const css: string;
  export default css;
}

declare module '@splidejs/react-splide/css/core' {
  const css: string;
  export default css;
}
