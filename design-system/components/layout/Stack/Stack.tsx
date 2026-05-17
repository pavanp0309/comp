import clsx from 'clsx';
import type { ElementType, ReactNode } from 'react';
import type {
  AlignItems,
  Breakpoint,
  JustifyContent,
  ResponsiveValue,
  SpacingToken,
  StackDirection,
} from '../types';

// ---------------------------------------------------------------------------
// Static gap responsive class maps
// ---------------------------------------------------------------------------

const gapBase: Record<SpacingToken, string> = {
  0: 'gap-0',
  1: 'gap-1',
  2: 'gap-2',
  3: 'gap-3',
  4: 'gap-4',
  5: 'gap-5',
  6: 'gap-6',
  7: 'gap-7',
  8: 'gap-8',
  10: 'gap-10',
  12: 'gap-12',
  14: 'gap-14',
  16: 'gap-16',
  20: 'gap-20',
  24: 'gap-24',
};

const gapSm: Record<SpacingToken, string> = {
  0: 'sm:gap-0',
  1: 'sm:gap-1',
  2: 'sm:gap-2',
  3: 'sm:gap-3',
  4: 'sm:gap-4',
  5: 'sm:gap-5',
  6: 'sm:gap-6',
  7: 'sm:gap-7',
  8: 'sm:gap-8',
  10: 'sm:gap-10',
  12: 'sm:gap-12',
  14: 'sm:gap-14',
  16: 'sm:gap-16',
  20: 'sm:gap-20',
  24: 'sm:gap-24',
};

const gapMd: Record<SpacingToken, string> = {
  0: 'md:gap-0',
  1: 'md:gap-1',
  2: 'md:gap-2',
  3: 'md:gap-3',
  4: 'md:gap-4',
  5: 'md:gap-5',
  6: 'md:gap-6',
  7: 'md:gap-7',
  8: 'md:gap-8',
  10: 'md:gap-10',
  12: 'md:gap-12',
  14: 'md:gap-14',
  16: 'md:gap-16',
  20: 'md:gap-20',
  24: 'md:gap-24',
};

const gapLg: Record<SpacingToken, string> = {
  0: 'lg:gap-0',
  1: 'lg:gap-1',
  2: 'lg:gap-2',
  3: 'lg:gap-3',
  4: 'lg:gap-4',
  5: 'lg:gap-5',
  6: 'lg:gap-6',
  7: 'lg:gap-7',
  8: 'lg:gap-8',
  10: 'lg:gap-10',
  12: 'lg:gap-12',
  14: 'lg:gap-14',
  16: 'lg:gap-16',
  20: 'lg:gap-20',
  24: 'lg:gap-24',
};

const gapXl: Record<SpacingToken, string> = {
  0: 'xl:gap-0',
  1: 'xl:gap-1',
  2: 'xl:gap-2',
  3: 'xl:gap-3',
  4: 'xl:gap-4',
  5: 'xl:gap-5',
  6: 'xl:gap-6',
  7: 'xl:gap-7',
  8: 'xl:gap-8',
  10: 'xl:gap-10',
  12: 'xl:gap-12',
  14: 'xl:gap-14',
  16: 'xl:gap-16',
  20: 'xl:gap-20',
  24: 'xl:gap-24',
};

const gap2xl: Record<SpacingToken, string> = {
  0: '2xl:gap-0',
  1: '2xl:gap-1',
  2: '2xl:gap-2',
  3: '2xl:gap-3',
  4: '2xl:gap-4',
  5: '2xl:gap-5',
  6: '2xl:gap-6',
  7: '2xl:gap-7',
  8: '2xl:gap-8',
  10: '2xl:gap-10',
  12: '2xl:gap-12',
  14: '2xl:gap-14',
  16: '2xl:gap-16',
  20: '2xl:gap-20',
  24: '2xl:gap-24',
};

const responsiveGapMap: Record<Breakpoint, Record<SpacingToken, string>> = {
  base: gapBase,
  sm: gapSm,
  md: gapMd,
  lg: gapLg,
  xl: gapXl,
  '2xl': gap2xl,
};

// ---------------------------------------------------------------------------
// Direction class maps (static — Tailwind v4 scanner can detect all literals)
// ---------------------------------------------------------------------------

const directionBase: Record<StackDirection, string> = {
  vertical: 'flex-col',
  horizontal: 'flex-row',
};

const directionSm: Record<StackDirection, string> = {
  vertical: 'sm:flex-col',
  horizontal: 'sm:flex-row',
};

const directionMd: Record<StackDirection, string> = {
  vertical: 'md:flex-col',
  horizontal: 'md:flex-row',
};

const directionLg: Record<StackDirection, string> = {
  vertical: 'lg:flex-col',
  horizontal: 'lg:flex-row',
};

const directionXl: Record<StackDirection, string> = {
  vertical: 'xl:flex-col',
  horizontal: 'xl:flex-row',
};

const direction2xl: Record<StackDirection, string> = {
  vertical: '2xl:flex-col',
  horizontal: '2xl:flex-row',
};

const responsiveDirectionMap: Record<Breakpoint, Record<StackDirection, string>> = {
  base: directionBase,
  sm: directionSm,
  md: directionMd,
  lg: directionLg,
  xl: directionXl,
  '2xl': direction2xl,
};

// ---------------------------------------------------------------------------
// Responsive align/justify maps
// ---------------------------------------------------------------------------

const alignBase: Record<AlignItems, string> = {
  start: 'items-start',
  end: 'items-end',
  center: 'items-center',
  stretch: 'items-stretch',
  baseline: 'items-baseline',
};
const alignSm: Record<AlignItems, string> = {
  start: 'sm:items-start',
  end: 'sm:items-end',
  center: 'sm:items-center',
  stretch: 'sm:items-stretch',
  baseline: 'sm:items-baseline',
};
const alignMd: Record<AlignItems, string> = {
  start: 'md:items-start',
  end: 'md:items-end',
  center: 'md:items-center',
  stretch: 'md:items-stretch',
  baseline: 'md:items-baseline',
};
const alignLg: Record<AlignItems, string> = {
  start: 'lg:items-start',
  end: 'lg:items-end',
  center: 'lg:items-center',
  stretch: 'lg:items-stretch',
  baseline: 'lg:items-baseline',
};
const alignXl: Record<AlignItems, string> = {
  start: 'xl:items-start',
  end: 'xl:items-end',
  center: 'xl:items-center',
  stretch: 'xl:items-stretch',
  baseline: 'xl:items-baseline',
};
const align2xl: Record<AlignItems, string> = {
  start: '2xl:items-start',
  end: '2xl:items-end',
  center: '2xl:items-center',
  stretch: '2xl:items-stretch',
  baseline: '2xl:items-baseline',
};
const responsiveAlignMap: Record<Breakpoint, Record<AlignItems, string>> = {
  base: alignBase,
  sm: alignSm,
  md: alignMd,
  lg: alignLg,
  xl: alignXl,
  '2xl': align2xl,
};

const justifyBase: Record<JustifyContent, string> = {
  start: 'justify-start',
  end: 'justify-end',
  center: 'justify-center',
  between: 'justify-between',
  around: 'justify-around',
  evenly: 'justify-evenly',
};
const justifySm: Record<JustifyContent, string> = {
  start: 'sm:justify-start',
  end: 'sm:justify-end',
  center: 'sm:justify-center',
  between: 'sm:justify-between',
  around: 'sm:justify-around',
  evenly: 'sm:justify-evenly',
};
const justifyMd: Record<JustifyContent, string> = {
  start: 'md:justify-start',
  end: 'md:justify-end',
  center: 'md:justify-center',
  between: 'md:justify-between',
  around: 'md:justify-around',
  evenly: 'md:justify-evenly',
};
const justifyLg: Record<JustifyContent, string> = {
  start: 'lg:justify-start',
  end: 'lg:justify-end',
  center: 'lg:justify-center',
  between: 'lg:justify-between',
  around: 'lg:justify-around',
  evenly: 'lg:justify-evenly',
};
const justifyXl: Record<JustifyContent, string> = {
  start: 'xl:justify-start',
  end: 'xl:justify-end',
  center: 'xl:justify-center',
  between: 'xl:justify-between',
  around: 'xl:justify-around',
  evenly: 'xl:justify-evenly',
};
const justify2xl: Record<JustifyContent, string> = {
  start: '2xl:justify-start',
  end: '2xl:justify-end',
  center: '2xl:justify-center',
  between: '2xl:justify-between',
  around: '2xl:justify-around',
  evenly: '2xl:justify-evenly',
};
const responsiveJustifyMap: Record<Breakpoint, Record<JustifyContent, string>> = {
  base: justifyBase,
  sm: justifySm,
  md: justifyMd,
  lg: justifyLg,
  xl: justifyXl,
  '2xl': justify2xl,
};

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

const BREAKPOINTS: Breakpoint[] = ['base', 'sm', 'md', 'lg', 'xl', '2xl'];

function resolveResponsiveMap<T extends string>(
  map: Record<Breakpoint, Record<T, string>>,
  value: ResponsiveValue<T> | undefined
): string[] {
  if (!value) return [];
  if (typeof value === 'string') {
    return [map.base[value as T]];
  }
  const classes: string[] = [];
  for (const bp of BREAKPOINTS) {
    const v = (value as Partial<Record<Breakpoint, T>>)[bp];
    if (v !== undefined) classes.push(map[bp][v]);
  }
  return classes;
}

function resolveResponsiveGap(value: ResponsiveValue<SpacingToken> | undefined): string[] {
  if (value === undefined) return [];
  if (typeof value === 'number') {
    return [responsiveGapMap.base[value as SpacingToken]];
  }
  const classes: string[] = [];
  for (const bp of BREAKPOINTS) {
    const v = (value as Partial<Record<Breakpoint, SpacingToken>>)[bp];
    if (v !== undefined) classes.push(responsiveGapMap[bp][v]);
  }
  return classes;
}

// ---------------------------------------------------------------------------
// Stack component
// ---------------------------------------------------------------------------

export interface StackProps {
  direction?: ResponsiveValue<StackDirection>;
  gap?: ResponsiveValue<SpacingToken>;
  align?: ResponsiveValue<AlignItems>;
  justify?: ResponsiveValue<JustifyContent>;
  wrap?: boolean;
  as?: ElementType;
  className?: string;
  children: ReactNode;
}

export function Stack({
  direction = 'vertical',
  gap,
  align,
  justify,
  wrap = false,
  as: Tag = 'div',
  className,
  children,
}: StackProps) {
  return (
    <Tag
      className={clsx(
        'flex',
        resolveResponsiveMap(responsiveDirectionMap, direction),
        resolveResponsiveGap(gap),
        resolveResponsiveMap(responsiveAlignMap, align),
        resolveResponsiveMap(responsiveJustifyMap, justify),
        wrap && 'flex-wrap',
        className
      )}
    >
      {children}
    </Tag>
  );
}

/** Horizontal stack — flex-row */
export function HStack(props: Omit<StackProps, 'direction'>) {
  return <Stack {...props} direction="horizontal" />;
}

/** Vertical stack — flex-col (explicit alias) */
export function VStack(props: Omit<StackProps, 'direction'>) {
  return <Stack {...props} direction="vertical" />;
}
