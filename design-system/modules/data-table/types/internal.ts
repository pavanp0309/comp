import type {
  ColumnFiltersState,
  ColumnOrderState,
  ColumnSizingState,
  PaginationState,
  SortingState,
  Updater,
  VisibilityState,
} from '@tanstack/react-table';
import type { TableDataResponse } from '@/modules/data-table/columns/metadata';
import type { DataTableConfig, ViewsConfig } from '@/modules/data-table/types/table';

/**
 * The raw user config with forced internal flags (like ensuring filtering is defined).
 * Used exclusively between hooks in the orchestration layer.
 */
export type InternalDataTableConfig<TData = unknown> = Omit<DataTableConfig<TData>, 'features'> & {
  features?: NonNullable<DataTableConfig<TData>['features']> & {
    filtering?: boolean;
  };
};

/**
 * The result of sanitizing and standardizing the raw API data/columns.
 */
export type NormalizedTableInput<TData> = {
  normalizedData: TData[];
  responseColumnSchema: TableDataResponse<TData>['columns'] | null;
};

/**
 * Computed booleans deciding if certain features (like Column Manager) are active.
 */
export type ResolvedFeatureFlags = {
  isColumnManagerEnabled: boolean;
  isFilterManagerEnabled: boolean;
  viewsConfig: ViewsConfig | undefined;
};

/**
 * Raw TanStack state setter functions passed down to features that need direct control.
 */
export interface TableStateSetters {
  setColumnFilters: (updater: Updater<ColumnFiltersState>) => void;
  setColumnVisibility: (updater: Updater<VisibilityState>) => void;
  setColumnOrder: (updater: Updater<ColumnOrderState>) => void;
  setColumnSizing: (updater: Updater<ColumnSizingState>) => void;
  setSorting: (updater: Updater<SortingState>) => void;
  setPagination: (updater: Updater<PaginationState>) => void;
  setGlobalFilter: (updater: Updater<string>) => void;
}
