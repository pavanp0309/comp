import type { Row, Table as TanStackTable } from '@tanstack/react-table';
import type { ReactElement } from 'react';
import { memo, useMemo, useRef } from 'react';
import type { EmptyStateConfig } from '@/modules/data-table/types';
import { cn } from '@/utils';
import { TableCell } from './TableCell';

function useReferenceVersion<T>(value: T): number {
  const versionRef = useRef(0);
  const prevRef = useRef<T>(value);
  if (prevRef.current !== value) {
    versionRef.current += 1;
    prevRef.current = value;
  }
  return versionRef.current;
}

import type { DataTableState } from '@/modules/data-table/types';

interface TableBodyProps<TData> extends Partial<DataTableState<TData>> {
  table: TanStackTable<TData>;
}

const PADDING_MAP = {
  compact: 'px-2 py-1.5',
  comfortable: 'px-3 py-3',
  spacious: 'px-6 py-4',
} as const;

const DEFAULT_PADDING = 'px-4 py-3';
const EMPTY_INDEX_LIST: number[] = [];
const DEFAULT_DENSITY = 'comfortable';

type DensityPaddingKey = keyof typeof PADDING_MAP;

function resolvePaddingClass(density: unknown): string {
  if (typeof density === 'string' && density in PADDING_MAP) {
    return PADDING_MAP[density as DensityPaddingKey];
  }
  return DEFAULT_PADDING;
}

type TableRowProps<TData> = {
  row: Row<TData>;
  index: number;
  striped: boolean;
  hoverable: boolean;
  onRowClick?: (row: TData) => void;
  paddingClass: string;
  columnStateHash: string;
  globalFilter?: string;
};

const TableRow = memo(
  function TableRow<TData>({
    row,
    index,
    striped,
    hoverable,
    onRowClick,
    paddingClass,
    columnStateHash: _columnStateHash, // Used for memo breaking
    globalFilter: _globalFilter, // Used for memo breaking
  }: TableRowProps<TData>) {
    const visibleCells = row.getVisibleCells();
    const handleClick = onRowClick ? () => onRowClick(row.original) : undefined;
    const isClickable = handleClick !== undefined;

    return (
      <tr
        className={cn(
          'table-body__row',
          'border-b border-border',
          striped && index % 2 === 0 && 'table-body__row--striped bg-accent',
          hoverable && 'table-body__row--hoverable hover:bg-muted',
          isClickable && 'table-body__row--clickable cursor-pointer',
          'transition-colors'
        )}
        onClick={handleClick}
      >
        {visibleCells.map((cell) => (
          <TableCell key={cell.id} cell={cell} paddingClass={paddingClass} />
        ))}
      </tr>
    );
  },
  (prev, next) => {
    // PERFORMANCE: Re-render only when row identity or visual state changes.
    // (which happens if internalData or filtering changed) or if visual state changed.
    return (
      prev.row === next.row &&
      prev.index === next.index &&
      prev.striped === next.striped &&
      prev.hoverable === next.hoverable &&
      prev.paddingClass === next.paddingClass &&
      prev.columnStateHash === next.columnStateHash &&
      prev.globalFilter === next.globalFilter &&
      prev.onRowClick === next.onRowClick
    );
  }
) as <TData>(props: TableRowProps<TData>) => ReactElement;

export const TableBody = memo(function TableBody<TData>(props: TableBodyProps<TData>) {
  const {
    table,
    config,
    effectiveColumnVisibility: columnVisibility,
    columnOrder,
    tableGlobalFilter: globalFilter,
    data: _data,
    columns,
    sorting: _sorting,
    pagination: _pagination,
  } = props;
  // Increments whenever the columns array reference changes (new defs from
  // generateColumnsFromMetadata after any column option update). Included in
  // columnStateHash so TableRow memo is broken and cells re-render with new options.
  const columnVersion = useReferenceVersion(columns);

  const density = config?.layout?.density ?? DEFAULT_DENSITY;
  const striped = config?.layout?.striped ?? false;
  const hoverable = config?.layout?.hoverable ?? true;
  const loading = config?.behavior?.loading ?? false;
  const loadingRows = config?.behavior?.loadingRows ?? 5;
  const emptyState = config?.behavior?.emptyState;
  const onRowClick = config?.behavior?.onRowClick;

  const paddingClass = resolvePaddingClass(density);
  const visibleColumnsCount = table.getVisibleLeafColumns().length;
  const loadingRowIndexes = useMemo(
    () => (loading ? Array.from({ length: loadingRows }, (_, index) => index) : EMPTY_INDEX_LIST),
    [loading, loadingRows]
  );
  const loadingColumnIndexes = useMemo(
    () =>
      loading ? Array.from({ length: visibleColumnsCount }, (_, index) => index) : EMPTY_INDEX_LIST,
    [loading, visibleColumnsCount]
  );

  // PERFORMANCE: Pre-calculate column fingerprint once per render.
  // Includes hidden columns, current order, and a version counter that
  // increments whenever the column defs array changes (icon/options updates).
  const columnStateHash = useMemo(() => {
    const visibility = columnVisibility ?? {};
    const hiddenStr = Object.keys(visibility)
      .filter((key) => !visibility[key])
      .join(',');
    const orderStr = columnOrder?.join(',') ?? '';
    return `${hiddenStr}|${orderStr}|${columnVersion}`;
  }, [columnVisibility, columnOrder, columnVersion]);

  if (loading) {
    return (
      <tbody className="table-body table-body--loading">
        {loadingRowIndexes.map((index) => (
          <tr
            key={`loading-${index}`}
            className="table-body__row table-body__row--loading border-b border-border"
          >
            {loadingColumnIndexes.map((colIndex) => (
              <td
                key={`loading-${index}-${colIndex}`}
                className={cn('table-body__cell table-body__cell--loading text-sm', paddingClass)}
              >
                <div className="table-body__skeleton h-4 bg-muted rounded animate-pulse" />
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    );
  }

  const rows = table.getRowModel().rows;

  if (rows.length === 0) {
    return (
      <tbody className="table-body table-body--empty">
        <tr className="table-body__row table-body__row--empty">
          <td
            colSpan={visibleColumnsCount}
            className="table-body__cell table-body__cell--empty text-center py-12"
          >
            {emptyState ? (
              <EmptyState config={emptyState} />
            ) : (
              <p className="table-body__empty-message text-subtle">No data available</p>
            )}
          </td>
        </tr>
      </tbody>
    );
  }

  return (
    <tbody className="table-body">
      {rows.map((row, index) => (
        <TableRow
          key={row.id}
          row={row}
          index={index}
          striped={striped}
          hoverable={hoverable}
          onRowClick={onRowClick}
          paddingClass={paddingClass}
          columnStateHash={columnStateHash}
          globalFilter={globalFilter}
        />
      ))}
    </tbody>
  );
}) as <TData>(props: TableBodyProps<TData>) => ReactElement;

function EmptyState({ config }: { config: EmptyStateConfig }) {
  return (
    <div className="table-body__empty-state flex flex-col items-center gap-3">
      {config.icon && <div className="table-body__empty-icon text-dim">{config.icon}</div>}
      {config.title && (
        <h3 className="table-body__empty-title text-lg font-semibold text-default">
          {config.title}
        </h3>
      )}
      {config.description && (
        <p className="table-body__empty-description text-sm text-subtle">{config.description}</p>
      )}
      {config.action && <div className="table-body__empty-action">{config.action}</div>}
    </div>
  );
}
