import { useMemo } from 'react';
import type { FilterPreset, SavedFilterPreset } from '@/modules/data-table/features/filters/types';
import type { DataTableConfig, SearchOptions } from '@/modules/data-table/types/table';

const DEFAULT_EXCLUDED_COLUMN_IDS = ['actions'];

export interface UseDataTableFeatureFlagsOptions<TData> {
  config: DataTableConfig<TData> | undefined;
  hiddenColumnIds: string[];
  isColumnManagerEnabled: boolean;
  isFilterManagerEnabled: boolean;
}

export interface ColumnManagerOptions {
  title?: string;
  excludeColumnIds: string[];
  enableReordering: boolean;
  enableVisibilityToggle: boolean;
  enableReset: boolean;
}

export interface UseDataTableFeatureFlagsResult {
  showSearch: boolean | SearchOptions | undefined;
  searchOptions: SearchOptions | undefined;
  isPaginationEnabled: boolean;
  showViews: boolean;
  showColumnManager: boolean;
  showFilterManager: boolean;
  hasToolbarActions: boolean;
  columnManagerOptions: ColumnManagerOptions;
  showToolbar: boolean;
  filterPresets: FilterPreset[] | SavedFilterPreset[] | undefined;
  enableQuickFilters: boolean;
}

export function useDataTableFeatureFlags<TData>({
  config,
  hiddenColumnIds,
  isColumnManagerEnabled,
  isFilterManagerEnabled,
}: UseDataTableFeatureFlagsOptions<TData>): UseDataTableFeatureFlagsResult {
  const columnManagerConfig = config?.features?.columnManager;
  const filterManagerConfig = config?.features?.filterManager;

  const showSearch = config?.features?.search;
  const searchOptions = typeof showSearch === 'object' ? showSearch : undefined;
  const isPaginationEnabled =
    config?.features?.pagination !== false && config?.features?.pagination !== undefined;

  const showViews = !!config?.features?.views;
  const showColumnManager = isColumnManagerEnabled;
  const showFilterManager = isFilterManagerEnabled;

  const hasToolbarActions =
    showViews || showColumnManager || showFilterManager || isPaginationEnabled;

  const resolvedColumnManagerConfig =
    typeof columnManagerConfig === 'object' ? columnManagerConfig : {};
  const resolvedFilterManagerConfig =
    typeof filterManagerConfig === 'object' ? filterManagerConfig : {};

  const columnManagerOptions = useMemo(() => {
    if (!showColumnManager || !resolvedColumnManagerConfig) {
      return {
        title: undefined,
        excludeColumnIds: [...new Set([...DEFAULT_EXCLUDED_COLUMN_IDS, ...hiddenColumnIds])],
        enableReordering: true,
        enableVisibilityToggle: true,
        enableReset: true,
      };
    }
    return {
      title: resolvedColumnManagerConfig.title,
      excludeColumnIds: [
        ...new Set([
          ...(resolvedColumnManagerConfig.excludeColumnIds ?? DEFAULT_EXCLUDED_COLUMN_IDS),
          ...hiddenColumnIds,
        ]),
      ],
      enableReordering: resolvedColumnManagerConfig.enableReordering ?? true,
      enableVisibilityToggle: resolvedColumnManagerConfig.enableVisibilityToggle ?? true,
      enableReset: resolvedColumnManagerConfig.enableReset ?? true,
    };
  }, [showColumnManager, resolvedColumnManagerConfig, hiddenColumnIds]);

  const showToolbar = !!showSearch || hasToolbarActions;

  const filterPresets =
    config?.features?.filterManager && typeof config.features.filterManager === 'object'
      ? config.features.filterManager.filterPresets
      : undefined;
  const enableQuickFilters = resolvedFilterManagerConfig?.enableQuickFilters ?? true;

  return {
    showSearch,
    searchOptions,
    isPaginationEnabled,
    showViews,
    showColumnManager,
    showFilterManager,
    hasToolbarActions,
    columnManagerOptions,
    showToolbar,
    filterPresets,
    enableQuickFilters,
  };
}
