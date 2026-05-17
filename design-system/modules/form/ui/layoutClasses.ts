// Form grid class resolver for layout + spacing helpers.

import type { GridCols } from '@/components/layout/types';
import { colSpanMap, gridColsMap } from '@/components/layout/utils/classMaps';
import type { FormDensity, FormGap, FormResponsiveColumns } from '../model/types';

// Semantic row gaps used by form grids.
const rowGapClasses: Record<FormGap, string> = {
  sm: 'gap-y-3',
  md: 'gap-y-4',
  lg: 'gap-y-6',
};

// Semantic column gaps used by form grids.
const colGapClasses: Record<FormGap, string> = {
  sm: 'gap-x-3',
  md: 'gap-x-4',
  lg: 'gap-x-6',
};

// Vertical spacing between label/input content inside each field.
const fieldSpacingByDensity: Record<FormDensity, string> = {
  comfortable: 'space-y-2',
  compact: 'space-y-1',
};

// Clamp any numeric grid input to the supported form range (1-12).
function clampGridValue(value: number | undefined, fallback = 1) {
  if (!value || Number.isNaN(value)) {
    return fallback;
  }
  return Math.max(1, Math.min(12, Math.floor(value))) as
    | GridCols
    | 2
    | 3
    | 4
    | 5
    | 6
    | 7
    | 8
    | 9
    | 10
    | 11
    | 12;
}

// Normalize responsive column config into concrete breakpoint values.
function resolveResponsive(
  value: FormResponsiveColumns | undefined,
  fallback: number
): { base: number; sm?: number; md?: number; lg?: number; xl?: number } {
  if (typeof value === 'number') {
    return { base: clampGridValue(value, fallback) };
  }

  const responsive = value as Partial<Record<string, number>> | undefined;
  return {
    base: clampGridValue(responsive?.initial ?? responsive?.base, fallback),
    sm: responsive?.sm ? clampGridValue(responsive.sm, fallback) : undefined,
    md: responsive?.md ? clampGridValue(responsive.md, fallback) : undefined,
    lg: responsive?.lg ? clampGridValue(responsive.lg, fallback) : undefined,
    xl: responsive?.xl ? clampGridValue(responsive.xl, fallback) : undefined,
  };
}

// Build classes for the form grid container.
export function getFormGridClasses({
  columns,
  rowGap,
  colGap,
}: {
  columns?: FormResponsiveColumns;
  rowGap: FormGap;
  colGap: FormGap;
}) {
  const resolved = resolveResponsive(columns, 1);

  const classes = [
    'grid',
    gridColsMap.base[resolved.base as GridCols],
    resolved.sm ? gridColsMap.sm[resolved.sm as GridCols] : null,
    resolved.md ? gridColsMap.md[resolved.md as GridCols] : null,
    resolved.lg ? gridColsMap.lg[resolved.lg as GridCols] : null,
    resolved.xl ? gridColsMap.xl[resolved.xl as GridCols] : null,
    rowGapClasses[rowGap],
    colGapClasses[colGap],
  ];

  return classes.filter(Boolean).join(' ');
}

// Build classes for a single field col-span.
export function getFieldColSpanClasses(colSpan?: FormResponsiveColumns) {
  const resolved = resolveResponsive(colSpan, 1);
  const classes = [
    colSpanMap.base[resolved.base as GridCols],
    resolved.sm ? colSpanMap.sm[resolved.sm as GridCols] : null,
    resolved.md ? colSpanMap.md[resolved.md as GridCols] : null,
    resolved.lg ? colSpanMap.lg[resolved.lg as GridCols] : null,
    resolved.xl ? colSpanMap.xl[resolved.xl as GridCols] : null,
  ];
  return classes.filter(Boolean).join(' ');
}

// Resolve field internal spacing class by density.
export function getFieldSpacingClass(density: FormDensity) {
  return fieldSpacingByDensity[density];
}

// Resolve field wrapper width class from the schema's width token.
export function resolveWidthClass(width: 'full' | 'auto' | 'content' | undefined) {
  if (width === 'content') return 'w-fit';
  if (width === 'auto') return 'w-auto';
  return 'w-full';
}
