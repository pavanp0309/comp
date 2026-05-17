import {
  type ColumnDef,
  type FilterFn,
  type FilterFnOption,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  type Table,
  useReactTable,
} from '@tanstack/react-table';
import { useMemo } from 'react';
import { fuzzyFilter } from '@/modules/data-table/features/filters/filterFns/fuzzyFilter';
import { smartFilterFn } from '@/modules/data-table/features/filters/filterFns/smartFilterFn';
import type { DataTableState } from '@/modules/data-table/types';

type FilterValueWithEnabled = {
  isEnabled?: boolean;
};

function isDisabledFilterValue(value: unknown): boolean {
  if (!value || typeof value !== 'object') {
    return false;
  }

  const filterValue = value as FilterValueWithEnabled;
  return filterValue.isEnabled === false;
}

/**
 * Hook to create and configure the TanStack table instance
 */
export function useTableInstance<TData>(options: DataTableState<TData>): Table<TData> {
  const {
    // Core Data & Config
    data,
    columns,
    config,

    // Table State (Current Values)
    sorting,
    columnFilters,
    pagination,
    tableGlobalFilter: globalFilter,
    effectiveColumnVisibility: columnVisibility,
    columnOrder,
    columnSizing,

    // State Setters (Functions)
    setSorting,
    setColumnFilters,
    setPagination,
    setGlobalFilter,
    setColumnVisibility,
    setColumnOrder,
    setColumnSizing,

    // Metadata & Callbacks
    isColumnManagerEnabled,
    getRowId,
  } = options;

  const coreRowModel = useMemo(() => getCoreRowModel(), []);
  const sortedRowModel = useMemo(
    () => (config?.features?.sorting ? getSortedRowModel() : undefined),
    [config?.features?.sorting]
  );
  const filteredRowModel = useMemo(
    () => (config?.features?.filtering ? getFilteredRowModel() : undefined),
    [config?.features?.filtering]
  );
  const paginationRowModel = useMemo(
    () => (config?.features?.pagination ? getPaginationRowModel() : undefined),
    [config?.features?.pagination]
  );

  const enabledColumnFilters = useMemo(
    () =>
      columnFilters.filter((filter) => {
        return !isDisabledFilterValue(filter.value);
      }),
    [columnFilters]
  );

  const defaultColumn = useMemo<Partial<ColumnDef<TData, unknown>>>(
    () => ({
      filterFn: 'smart' as FilterFnOption<TData>,
    }),
    []
  );
  const filterFns = useMemo<Record<'fuzzy' | 'smart', FilterFn<TData>>>(
    () => ({
      fuzzy: fuzzyFilter as FilterFn<TData>,
      smart: smartFilterFn as FilterFn<TData>,
    }),
    []
  );

  const tableOptions = useMemo(
    () => ({
      // Core Data & Identity
      data,
      columns,
      getRowId,
      defaultColumn,

      // Feature Engines (Row Models)
      getCoreRowModel: coreRowModel,
      getSortedRowModel: sortedRowModel,
      getFilteredRowModel: filteredRowModel,
      getPaginationRowModel: paginationRowModel,
      filterFns,
      globalFilterFn: 'fuzzy' as FilterFnOption<TData>,

      // State Change Handlers
      onSortingChange: setSorting,
      onColumnFiltersChange: setColumnFilters,
      onPaginationChange: setPagination,
      onGlobalFilterChange: setGlobalFilter,
      onColumnVisibilityChange: isColumnManagerEnabled ? setColumnVisibility : undefined,
      onColumnOrderChange: isColumnManagerEnabled ? setColumnOrder : undefined,
      onColumnSizingChange: isColumnManagerEnabled ? setColumnSizing : undefined,

      // The Active State Snapshot
      state: {
        sorting,
        columnFilters: enabledColumnFilters,
        pagination,
        globalFilter,
        columnVisibility,
        ...(isColumnManagerEnabled && {
          columnOrder,
          columnSizing,
        }),
      },

      // Interaction Settings
      enableColumnResizing: isColumnManagerEnabled,
      columnResizeMode: 'onChange' as const,
    }),
    [
      // Data & Columns
      data,
      columns,
      getRowId,
      defaultColumn,
      filterFns,

      // State Models (Engines)
      coreRowModel,
      sortedRowModel,
      filteredRowModel,
      paginationRowModel,

      // State Change Handlers
      setSorting,
      setColumnFilters,
      setPagination,
      setGlobalFilter,
      setColumnVisibility,
      setColumnOrder,
      setColumnSizing,
      isColumnManagerEnabled,

      // Active State Values
      sorting,
      enabledColumnFilters,
      pagination,
      globalFilter,
      columnVisibility,
      columnOrder,
      columnSizing,
    ]
  );

  return useReactTable<TData>(tableOptions);
}
