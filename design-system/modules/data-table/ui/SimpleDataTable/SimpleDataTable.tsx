import {
  type ColumnDef,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  type PaginationState,
  type Row,
  type SortingState,
  useReactTable,
} from '@tanstack/react-table';
import type { ReactElement, ReactNode } from 'react';
import { useMemo, useState } from 'react';
import type {
  DataTableConfig,
  PaginationOptions,
  SearchOptions,
  SortingOptions,
  TableAction,
} from '@/modules/data-table/types';
import { DataTableTitleArea } from '@/modules/data-table/ui/DataTable/DataTableTitleArea';
import { TableBody, TableFooter, TableHeader } from '@/modules/data-table/ui/TablePrimitives';
import { TableSearch } from '@/modules/data-table/ui/TableSearch';
import { cn } from '@/utils';

const DEFAULT_SEARCH_OPTIONS: SearchOptions = {
  placeholder: 'Search...',
  debounce: 200,
};
const DEFAULT_PAGE_SIZE = 10;

type SimpleLayoutConfig = NonNullable<DataTableConfig<unknown>['layout']>;
type SimpleBehaviorConfig = Pick<
  NonNullable<DataTableConfig<unknown>['behavior']>,
  'loading' | 'loadingRows' | 'emptyState' | 'onRowClick'
>;

const DEFAULT_LAYOUT: SimpleLayoutConfig = {
  density: 'comfortable',
  striped: true,
  bordered: false,
  hoverable: true,
  fullWidth: true,
};

const DEFAULT_BEHAVIOR: SimpleBehaviorConfig = {
  loading: false,
};

export interface SimpleDataTableConfig<TData> {
  // false = disabled entirely; SearchOptions = enabled with custom options
  search?: boolean | SearchOptions;
  sorting?: boolean | SortingOptions;
  // false = disabled (all rows shown); PaginationOptions = enabled with custom options
  pagination?: boolean | PaginationOptions;
  layout?: DataTableConfig<TData>['layout'];
  behavior?: Pick<
    NonNullable<DataTableConfig<TData>['behavior']>,
    'loading' | 'loadingRows' | 'emptyState' | 'onRowClick'
  >;
}

export interface SimpleDataTableProps<TData> {
  data: TData[];
  columns: ColumnDef<TData, unknown>[];
  className?: string;
  title?: string;
  description?: string;
  actions?: TableAction[];
  headerActions?: ReactNode;
  config?: SimpleDataTableConfig<TData>;
  getRowId?: (originalRow: TData, index: number, parent?: Row<TData>) => string;
}

/**
 * SimpleDataTable
 *
 * Lightweight table variant: search, sorting, pagination — no views, filters, column manager.
 * All features are opt-out via config (search/sorting/pagination can each be set to false).
 */
export function SimpleDataTable<TData>({
  data,
  columns,
  className,
  title,
  description,
  actions,
  headerActions,
  config,
  getRowId,
}: SimpleDataTableProps<TData>): ReactElement {
  const rawSearch = config?.search;
  const rawSorting = config?.sorting;
  const rawPagination = config?.pagination;

  const showSearch = rawSearch !== false;
  const showSorting = rawSorting !== false;
  const showPagination = rawPagination !== false;

  const searchOptions = typeof rawSearch === 'object' ? rawSearch : DEFAULT_SEARCH_OPTIONS;
  const sortingOptions = typeof rawSorting === 'object' ? rawSorting : undefined;
  const paginationOptions = typeof rawPagination === 'object' ? rawPagination : undefined;

  const [globalFilter, setGlobalFilter] = useState('');
  const [sorting, setSorting] = useState<SortingState>(() => sortingOptions?.defaultSorting ?? []);
  const [pagination, setPagination] = useState<PaginationState>(() => ({
    pageIndex: 0,
    pageSize: paginationOptions?.pageSize ?? DEFAULT_PAGE_SIZE,
  }));

  const table = useReactTable({
    data,
    columns,
    state: {
      globalFilter: showSearch ? globalFilter : undefined,
      sorting: showSorting ? sorting : undefined,
      pagination: showPagination ? pagination : undefined,
    },
    enableSorting: showSorting,
    onGlobalFilterChange: showSearch ? setGlobalFilter : undefined,
    onSortingChange: showSorting ? setSorting : undefined,
    onPaginationChange: showPagination ? setPagination : undefined,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: showSearch ? getFilteredRowModel() : undefined,
    getSortedRowModel: showSorting ? getSortedRowModel() : undefined,
    getPaginationRowModel: showPagination ? getPaginationRowModel() : undefined,
    globalFilterFn: 'includesString',
    getRowId,
  });

  const resolvedConfig = useMemo<DataTableConfig<TData>>(
    () => ({
      features: {
        sorting: showSorting,
        pagination: paginationOptions ?? showPagination,
        search: showSearch,
      },
      layout: {
        ...DEFAULT_LAYOUT,
        ...config?.layout,
      },
      behavior: {
        ...DEFAULT_BEHAVIOR,
        ...config?.behavior,
      },
    }),
    [config?.layout, config?.behavior, showSorting, showPagination, showSearch, paginationOptions]
  );

  return (
    <div className={cn('data-table flex flex-col gap-4', className)}>
      <DataTableTitleArea
        title={title}
        description={description}
        actions={actions}
        headerActions={headerActions}
      />

      {showSearch && (
        <div className="data-table__toolbar flex items-center gap-4">
          <div className="data-table__toolbar-search flex-1">
            <TableSearch value={globalFilter} onChange={setGlobalFilter} options={searchOptions} />
          </div>
        </div>
      )}

      <div
        className={cn(
          'data-table__container overflow-hidden rounded-lg relative',
          resolvedConfig.layout?.bordered && 'border border-border'
        )}
      >
        <div className="overflow-auto">
          <table
            className={cn(
              'data-table__table border-collapse',
              resolvedConfig.layout?.fullWidth !== false && 'w-full'
            )}
          >
            <TableHeader table={table} config={resolvedConfig} sorting={sorting} />
            <TableBody
              table={table}
              config={resolvedConfig}
              globalFilter={showSearch ? globalFilter : undefined}
              data={data}
              sorting={showSorting ? sorting : undefined}
              pagination={showPagination ? pagination : undefined}
            />
          </table>
        </div>
      </div>

      {showPagination && (
        <TableFooter table={table} pagination={pagination} config={resolvedConfig} />
      )}
    </div>
  );
}
