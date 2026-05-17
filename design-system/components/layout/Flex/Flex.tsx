import clsx from 'clsx';
import type { ElementType, ReactNode } from 'react';
import type {
  AlignItems,
  Breakpoint,
  FlexDirection,
  FlexWrap,
  JustifyContent,
  ResponsiveValue,
  SpacingToken,
} from '../types';

// ---------------------------------------------------------------------------
// Static class maps — production-safe (Tailwind v4 scanner detects all literals)
// ---------------------------------------------------------------------------

const directionBase: Record<FlexDirection, string> = {
  row: 'flex-row',
  column: 'flex-col',
  'row-reverse': 'flex-row-reverse',
  'column-reverse': 'flex-col-reverse',
};
const directionSm: Record<FlexDirection, string> = {
  row: 'sm:flex-row',
  column: 'sm:flex-col',
  'row-reverse': 'sm:flex-row-reverse',
  'column-reverse': 'sm:flex-col-reverse',
};
const directionMd: Record<FlexDirection, string> = {
  row: 'md:flex-row',
  column: 'md:flex-col',
  'row-reverse': 'md:flex-row-reverse',
  'column-reverse': 'md:flex-col-reverse',
};
const directionLg: Record<FlexDirection, string> = {
  row: 'lg:flex-row',
  column: 'lg:flex-col',
  'row-reverse': 'lg:flex-row-reverse',
  'column-reverse': 'lg:flex-col-reverse',
};
const directionXl: Record<FlexDirection, string> = {
  row: 'xl:flex-row',
  column: 'xl:flex-col',
  'row-reverse': 'xl:flex-row-reverse',
  'column-reverse': 'xl:flex-col-reverse',
};
const direction2xl: Record<FlexDirection, string> = {
  row: '2xl:flex-row',
  column: '2xl:flex-col',
  'row-reverse': '2xl:flex-row-reverse',
  'column-reverse': '2xl:flex-col-reverse',
};
const responsiveDirectionMap: Record<Breakpoint, Record<FlexDirection, string>> = {
  base: directionBase,
  sm: directionSm,
  md: directionMd,
  lg: directionLg,
  xl: directionXl,
  '2xl': direction2xl,
};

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

const gapXMap: Record<SpacingToken, string> = {
  0: 'gap-x-0',
  1: 'gap-x-1',
  2: 'gap-x-2',
  3: 'gap-x-3',
  4: 'gap-x-4',
  5: 'gap-x-5',
  6: 'gap-x-6',
  7: 'gap-x-7',
  8: 'gap-x-8',
  10: 'gap-x-10',
  12: 'gap-x-12',
  14: 'gap-x-14',
  16: 'gap-x-16',
  20: 'gap-x-20',
  24: 'gap-x-24',
};
const gapYMap: Record<SpacingToken, string> = {
  0: 'gap-y-0',
  1: 'gap-y-1',
  2: 'gap-y-2',
  3: 'gap-y-3',
  4: 'gap-y-4',
  5: 'gap-y-5',
  6: 'gap-y-6',
  7: 'gap-y-7',
  8: 'gap-y-8',
  10: 'gap-y-10',
  12: 'gap-y-12',
  14: 'gap-y-14',
  16: 'gap-y-16',
  20: 'gap-y-20',
  24: 'gap-y-24',
};

const flexSelfMap = {
  '1': 'flex-1',
  auto: 'flex-auto',
  none: 'flex-none',
} as const;

const wrapMap: Record<FlexWrap, string> = {
  wrap: 'flex-wrap',
  nowrap: 'flex-nowrap',
  'wrap-reverse': 'flex-wrap-reverse',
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
  if (typeof value === 'string') return [map.base[value as T]];
  const classes: string[] = [];
  for (const bp of BREAKPOINTS) {
    const v = (value as Partial<Record<Breakpoint, T>>)[bp];
    if (v !== undefined) classes.push(map[bp][v]);
  }
  return classes;
}

function resolveResponsiveGap(value: ResponsiveValue<SpacingToken> | undefined): string[] {
  if (value === undefined) return [];
  if (typeof value === 'number') return [responsiveGapMap.base[value as SpacingToken]];
  const classes: string[] = [];
  for (const bp of BREAKPOINTS) {
    const v = (value as Partial<Record<Breakpoint, SpacingToken>>)[bp];
    if (v !== undefined) classes.push(responsiveGapMap[bp][v]);
  }
  return classes;
}

// ---------------------------------------------------------------------------
// Flex component
// ---------------------------------------------------------------------------

export interface FlexProps {
  direction?: ResponsiveValue<FlexDirection>;
  wrap?: FlexWrap;
  gap?: ResponsiveValue<SpacingToken>;
  rowGap?: SpacingToken;
  colGap?: SpacingToken;
  align?: ResponsiveValue<AlignItems>;
  justify?: ResponsiveValue<JustifyContent>;
  flex?: '1' | 'auto' | 'none';
  as?: ElementType;
  className?: string;
  children: ReactNode;
}

export function Flex({
  direction,
  wrap,
  gap,
  rowGap,
  colGap,
  align,
  justify,
  flex,
  as: Tag = 'div',
  className,
  children,
}: FlexProps) {
  return (
    <Tag
      className={clsx(
        'flex',
        resolveResponsiveMap(responsiveDirectionMap, direction),
        wrap && wrapMap[wrap],
        resolveResponsiveGap(gap),
        rowGap !== undefined && gap === undefined && gapYMap[rowGap],
        colGap !== undefined && gap === undefined && gapXMap[colGap],
        resolveResponsiveMap(responsiveAlignMap, align),
        resolveResponsiveMap(responsiveJustifyMap, justify),
        flex && flexSelfMap[flex],
        className
      )}
    >
      {children}
    </Tag>
  );
}
