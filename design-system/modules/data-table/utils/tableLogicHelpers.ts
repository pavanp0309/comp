import type { ColumnDef } from '@tanstack/react-table';
import type { TableDataResponse } from '@/modules/data-table/columns/metadata';
import type {
  InternalDataTableConfig,
  NormalizedTableInput,
  ResolvedFeatureFlags,
} from '@/modules/data-table/types/internal';
import type { DataTableConfig } from '@/modules/data-table/types/table';

const EMPTY_HIDDEN_COLUMN_IDS: string[] = [];

/**
 * Type guard to check if the data input is a full TableDataResponse (with metadata)
 * or just a plain array of data.
 */
function isTableDataResponse<TData>(
  value: TData[] | TableDataResponse<TData>
): value is TableDataResponse<TData> {
  return typeof value === 'object' && value !== null && 'columns' in value && 'data' in value;
}

/**
 * Normalizes the two supported data shapes into a single consistent format.
 * This ensures the table engine always works with the same 'normalizedData'
 * and 'responseColumnSchema' regardless of the source.
 */
export function normalizeTableInput<TData>(
  dataInput: TData[] | TableDataResponse<TData>
): NormalizedTableInput<TData> {
  if (isTableDataResponse(dataInput)) {
    return {
      normalizedData: dataInput.data,
      responseColumnSchema: dataInput.columns,
    };
  }

  return {
    normalizedData: dataInput,
    responseColumnSchema: null,
  };
}

/**
 * Orchestration Helper: Ensures the internal 'filtering' engine is turned ON
 * if the user has enabled the Search bar or Filter Manager UI.
 * This prevents "silent failures" where a search bar appears but does nothing.
 */
export function ensureFilteringFeatureEnabled<TData>(
  mergedConfig: DataTableConfig<TData>
): InternalDataTableConfig<TData> {
  const hasSearch =
    mergedConfig?.features?.search !== false && mergedConfig?.features?.search !== undefined;
  const hasFilterManager = mergedConfig?.features?.filterManager !== undefined;

  // If no filtering UI is present, we don't need the filtering engine.
  if (!mergedConfig?.features || !(hasSearch || hasFilterManager)) {
    return mergedConfig;
  }

  // Immutable patch to enable the internal engine flag.
  return {
    ...mergedConfig,
    features: {
      ...mergedConfig.features,
      filtering: true,
    },
  };
}

/**
 * Converts complex user configuration into a flat set of strict boolean flags.
 * Used by the UI to decide which components (Toolbar, Column Manager, etc.) to render.
 */
export function resolveDataTableFeatureFlags<TData>(
  config: DataTableConfig<TData>
): ResolvedFeatureFlags {
  const features = config?.features;
  const columnManager = features?.columnManager;
  const filterManager = features?.filterManager;
  const viewsFeature = features?.views;

  return {
    isColumnManagerEnabled: columnManager !== undefined && columnManager !== false,
    isFilterManagerEnabled: filterManager !== undefined && filterManager !== false,
    viewsConfig:
      typeof viewsFeature === 'object' ? viewsFeature : viewsFeature === true ? {} : undefined,
  };
}

/**
 * Scans column definitions to find those explicitly marked as hidden in code.
 */
export function getHiddenColumnIds<TData>(columns: ColumnDef<TData, unknown>[]): string[] {
  const hiddenIds = new Set<string>();

  for (const column of columns) {
    const meta = (column.meta ?? {}) as { hidden?: boolean };
    if (!meta.hidden) {
      continue;
    }

    const columnId =
      'accessorKey' in column && column.accessorKey ? String(column.accessorKey) : column.id;
    if (columnId) {
      hiddenIds.add(columnId);
    }
  }

  return hiddenIds.size > 0 ? [...hiddenIds] : EMPTY_HIDDEN_COLUMN_IDS;
}

/**
 * Merges user-driven column visibility with "permanently hidden" columns.
 * Ensures that if a column is hidden in code, it stays hidden regardless of user state.
 */
export function buildEffectiveColumnVisibility(
  columnVisibility: Record<string, boolean>,
  hiddenColumnIds: string[]
): Record<string, boolean> {
  if (hiddenColumnIds.length === 0) return columnVisibility;

  const nextVisibility = { ...columnVisibility };
  for (const columnId of hiddenColumnIds) {
    nextVisibility[columnId] = false;
  }

  return nextVisibility;
}

/**
 * Returns true if the user has hidden any columns that were originally visible.
 * Used to show the "Reset" indicator in the Column Manager.
 */
export function hasUserHiddenColumns(params: {
  isColumnManagerEnabled: boolean;
  columnVisibility: Record<string, boolean>;
  hiddenColumnIdSet: Set<string>;
}): boolean {
  const { isColumnManagerEnabled, columnVisibility, hiddenColumnIdSet } = params;
  if (!isColumnManagerEnabled) return false;

  return Object.entries(columnVisibility).some(
    ([id, visible]) => visible === false && !hiddenColumnIdSet.has(id)
  );
}

/**
 * The "Global Indicator": Returns true if ANY customization (filter, search, sort) is active.
 * Used to show "Clear All" buttons or active state indicators in the Toolbar.
 */
export function hasActiveCustomizations(params: {
  activeFiltersCount: number;
  globalFilter: string;
  sortingCount: number;
  hasUserHiddenColumns: boolean;
  isColumnManagerEnabled: boolean;
  columnOrderLength: number;
}): boolean {
  const {
    activeFiltersCount,
    globalFilter,
    sortingCount,
    hasUserHiddenColumns,
    isColumnManagerEnabled,
    columnOrderLength,
  } = params;

  return (
    activeFiltersCount > 0 ||
    globalFilter.length > 0 ||
    sortingCount > 0 ||
    hasUserHiddenColumns ||
    (isColumnManagerEnabled && columnOrderLength > 0)
  );
}

/**
 * Performance-aware global filter resolver.
 * Handles the relationship between the 'live' search input and the 'deferred' filtering value
 * to ensure the UI stays responsive during heavy filtering operations.
 */
export function resolveTableGlobalFilter(params: {
  globalFilter: string;
  deferredGlobalFilter: string;
  isViewSwitching: boolean;
}): string {
  const { globalFilter, deferredGlobalFilter, isViewSwitching } = params;
  if (globalFilter === '' || isViewSwitching) return globalFilter;
  // Avoid a one-frame "unfiltered" flash when globalFilter was restored from
  // persistence but deferred value is still the initial empty string.
  if (deferredGlobalFilter === '') return globalFilter;
  return deferredGlobalFilter;
}
