import type { ReactElement } from 'react';
import { memo } from 'react';
import { cn } from '@/utils';

export interface DataTableSkeletonConfig {
  rows?: number;
  columns?: number;
  showToolbar?: boolean;
  showPagination?: boolean;
  showHeader?: boolean;
  animation?: 'pulse' | 'shimmer' | 'none';
  density?: 'compact' | 'comfortable' | 'spacious';
}

export interface DataTableSkeletonProps extends DataTableSkeletonConfig {
  className?: string;
  'aria-label'?: string;
}

// CONSTANTS

const DENSITY_ROW_HEIGHTS: Record<NonNullable<DataTableSkeletonConfig['density']>, string> = {
  compact: 'h-8',
  comfortable: 'h-12',
  spacious: 'h-16',
};

const ANIMATION_CLASSES: Record<NonNullable<DataTableSkeletonConfig['animation']>, string> = {
  pulse: 'animate-pulse',
  shimmer: 'animate-shimmer bg-gradient-to-r from-muted via-subtle to-muted bg-[length:200%_100%]',
  none: '',
};

const HEADER_COLUMN_WIDTHS = ['w-8', 'w-32', 'w-48', 'w-24', 'w-36', 'w-28', 'w-20', 'w-16'];
const ROW_CELL_WIDTHS = ['w-4', 'w-24', 'w-36', 'w-16', 'w-28', 'w-20', 'w-12', 'w-8'];

// SKELETON BUILDING BLOCKS

const SkeletonBox = memo(function SkeletonBox({
  className,
  animation = 'pulse',
}: {
  className?: string;
  animation?: DataTableSkeletonConfig['animation'];
}) {
  return (
    <div
      className={cn('bg-muted rounded', ANIMATION_CLASSES[animation], className)}
      aria-hidden="true"
    />
  );
});

const ToolbarSkeleton = memo(function ToolbarSkeleton({
  animation,
}: {
  animation: DataTableSkeletonConfig['animation'];
}) {
  return (
    <div className="flex items-center justify-between gap-4 mb-4">
      <SkeletonBox className="h-9 w-64 rounded-md" animation={animation} />

      <div className="flex items-center gap-2">
        <SkeletonBox className="h-9 w-24 rounded-md" animation={animation} />
        <SkeletonBox className="h-9 w-24 rounded-md" animation={animation} />
        <SkeletonBox className="h-9 w-9 rounded-md" animation={animation} />
      </div>
    </div>
  );
});

const HeaderSkeleton = memo(function HeaderSkeleton({
  columns,
  animation,
}: {
  columns: number;
  animation: DataTableSkeletonConfig['animation'];
}) {
  return (
    <thead className="bg-accent border-b border-border">
      <tr>
        {Array.from({ length: columns }).map((_, index) => (
          <th key={index} className="px-4 py-3 text-left" scope="col">
            <SkeletonBox
              className={cn('h-4', HEADER_COLUMN_WIDTHS[index % HEADER_COLUMN_WIDTHS.length])}
              animation={animation}
            />
          </th>
        ))}
      </tr>
    </thead>
  );
});

const RowSkeleton = memo(function RowSkeleton({
  columns,
  animation,
  density,
  isAlternate,
}: {
  columns: number;
  animation: DataTableSkeletonConfig['animation'];
  density: NonNullable<DataTableSkeletonConfig['density']>;
  isAlternate: boolean;
}) {
  return (
    <tr className={cn('border-b border-border', isAlternate && 'bg-dim')}>
      {Array.from({ length: columns }).map((_, index) => (
        <td key={index} className={cn('px-4', DENSITY_ROW_HEIGHTS[density])}>
          <SkeletonBox
            className={cn('h-4', ROW_CELL_WIDTHS[index % ROW_CELL_WIDTHS.length])}
            animation={animation}
          />
        </td>
      ))}
    </tr>
  );
});

const PaginationSkeleton = memo(function PaginationSkeleton({
  animation,
}: {
  animation: DataTableSkeletonConfig['animation'];
}) {
  return (
    <div className="flex items-center justify-between gap-4 mt-4">
      <SkeletonBox className="h-4 w-48" animation={animation} />

      <div className="flex items-center gap-2">
        <SkeletonBox className="h-4 w-24" animation={animation} />
        <SkeletonBox className="h-8 w-16 rounded-md" animation={animation} />
        <div className="flex items-center gap-1">
          <SkeletonBox className="h-8 w-8 rounded-md" animation={animation} />
          <SkeletonBox className="h-8 w-8 rounded-md" animation={animation} />
          <SkeletonBox className="h-8 w-8 rounded-md" animation={animation} />
          <SkeletonBox className="h-8 w-8 rounded-md" animation={animation} />
        </div>
      </div>
    </div>
  );
});

export const DataTableSkeleton = memo(function DataTableSkeleton({
  rows = 5,
  columns = 5,
  showToolbar = true,
  showPagination = true,
  showHeader = true,
  animation = 'pulse',
  density = 'comfortable',
  className,
  'aria-label': ariaLabel = 'Loading data table',
}: DataTableSkeletonProps): ReactElement {
  return (
    <output
      className={cn('data-table-skeleton', className)}
      aria-label={ariaLabel}
      aria-busy="true"
      aria-live="polite"
    >
      <span className="sr-only">Loading table data, please wait...</span>

      {showToolbar && <ToolbarSkeleton animation={animation} />}

      <div className="overflow-hidden rounded-lg border border-border">
        <table className="w-full border-collapse">
          {showHeader && <HeaderSkeleton columns={columns} animation={animation} />}

          <tbody>
            {Array.from({ length: rows }, (_, index) => index).map((index) => (
              <RowSkeleton
                key={index}
                columns={columns}
                animation={animation}
                density={density}
                isAlternate={index % 2 === 1}
              />
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {showPagination && <PaginationSkeleton animation={animation} />}
    </output>
  );
});

DataTableSkeleton.displayName = 'DataTableSkeleton';

export default DataTableSkeleton;
