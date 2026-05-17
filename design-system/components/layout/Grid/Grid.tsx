/**
 * Grid component — The foundational 24-column grid container.
 *
 * Purpose:
 * Provides a flexible, responsive CSS Grid container.
 * Integrates with the spacing system (gutter/gap) and 24-column layout tokens.
 *
 * Usage:
 * <Grid cols={24} gutter={4}> ... </Grid>
 */

import clsx from 'clsx';
import type { ElementType, ReactNode } from 'react';
import type { AlignItems, GridCols, JustifyContent, ResponsiveValue, SpacingToken } from '../types';
import {
  alignItemsMap,
  gapMap,
  gapXMap,
  gapYMap,
  gridColsMap,
  justifyContentMap,
  resolveResponsiveClasses,
} from '../utils/classMaps';

export interface GridProps {
  cols?: ResponsiveValue<GridCols>;
  gutter?: SpacingToken;
  colGap?: SpacingToken;
  rowGap?: SpacingToken;
  align?: AlignItems;
  justify?: JustifyContent;
  as?: ElementType;
  className?: string;
  children: ReactNode;
}

export function Grid({
  cols = 24,
  gutter,
  colGap,
  rowGap,
  align,
  justify,
  as: Tag = 'div',
  className,
  children,
}: GridProps) {
  // Converts responsive Column count (1-24) into Tailwind grid-cols classes
  const colClasses = resolveResponsiveClasses(gridColsMap, cols, 24);

  // Handle various gap configurations: single gutter vs split row/col gaps
  const gapClasses = [
    gutter !== undefined ? gapMap[gutter] : null,
    colGap !== undefined && gutter === undefined ? gapXMap[colGap] : null,
    rowGap !== undefined && gutter === undefined ? gapYMap[rowGap] : null,
  ];

  return (
    <Tag
      className={clsx(
        'grid',
        colClasses,
        gapClasses,
        align && alignItemsMap[align],
        justify && justifyContentMap[justify],
        className
      )}
    >
      {children}
    </Tag>
  );
}
