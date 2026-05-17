// Central orchestration layer — wires all data-table state hooks and exposes a single
// normalized state payload to the render-prop children.
// Vendor & Core

import type { SortingState, Updater } from '@tanstack/react-table';
import { useCallback, useDeferredValue, useMemo, useTransition } from 'react';
// Config & Infrastructure
import { mergeConfig } from '@/modules/data-table/config/mergeConfig';
import { useColumnFactory } from '@/modules/data-table/features/columns/hooks/useColumnFactory';
// Features & Feature Hooks
import { useColumnManager } from '@/modules/data-table/features/columns/hooks/useColumnManager';
import { useInlineEditingBridge } from '@/modules/data-table/features/editing/hooks/useInlineEditingBridge';
import { useViewCoordinator } from '@/modules/data-table/features/views/hooks/useViewCoordinator';
import { useDataTableFeatureFlags } from '@/modules/data-table/hooks/config/useDataTableFeatureFlags';
import { usePaginationConfig } from '@/modules/data-table/hooks/config/usePaginationConfig';
import { useToolbarConfigInput } from '@/modules/data-table/hooks/toolbar/useToolbarConfigInput';
// Table & Persistence Hooks
import { usePaginationFilterSync } from '@/modules/data-table/table/usePaginationFilterSync';
import { useTableFiltering } from '@/modules/data-table/table/useTableFiltering';
import { useTablePagination } from '@/modules/data-table/table/useTablePagination';
import { useTableSorting } from '@/modules/data-table/table/useTableSorting';
// Types
import type { DataTableProps, DataTableState } from '@/modules/data-table/types';
import type { TableStateSetters } from '@/modules/data-table/types/internal';
// Logic & Helpers
import {
  hasActiveCustomizations as computeHasActiveCustomizations,
  ensureFilteringFeatureEnabled,
  normalizeTableInput,
  resolveDataTableFeatureFlags,
  resolveTableGlobalFilter,
} from '@/modules/data-table/utils';
import { useDataTableStateSlices } from './useDataTableStateSlices';

export type DataTableRuntimeOptions<TData> = Omit<DataTableProps<TData>, 'children'>;

/**
 * THE BRAIN: This is the central orchestration hook for the entire DataTable module.
 * It follows a strict 6-stage pipeline to transform raw inputs into a high-performance
 * table state that is ready for rendering.
 */
export function useDataTableRuntime<TData>({
  data: dataInput,
  columns: initialColumns,
  config: userConfig,
  className,
  tableId = 'default-table',
  title,
  description,
  actions,
  headerActions,
  getRowId,
  customRenderers,
  editing,
}: DataTableRuntimeOptions<TData>): DataTableState<TData> {
  // STAGE 1: Input Normalization & Configuration
  // We sanitize the data source (Array vs API Response) and merge user settings
  // with the system-wide defaults.
  const { normalizedData, responseColumnSchema } = useMemo(
    () => normalizeTableInput(dataInput),
    [dataInput]
  );

  const config = useMemo(
    () => ensureFilteringFeatureEnabled(mergeConfig(userConfig)),
    [userConfig]
  );

  // STAGE 2: Setup & Layout Initialization
  // We resolve the feature flags (which features are ON?) and prepare the column
  // definitions (merging backend schema with frontend renderers).
  const { isColumnManagerEnabled, isFilterManagerEnabled, viewsConfig } = useMemo(
    () => resolveDataTableFeatureFlags(config),
    [config]
  );

  const baseColumns = useColumnFactory({
    initialColumns,
    columnSchema: responseColumnSchema,
    customRenderers,
  });

  // Persisted column layout state (visibility/order/sizing) keyed by tableId.
  const {
    setColumnVisibility,
    columnOrder,
    setColumnOrder,
    columnSizing,
    setColumnSizing,
    resetColumns,
    hiddenColumnIds,
    effectiveColumnVisibility,
    hasHiddenColumns,
  } = useColumnManager({ tableId, baseColumns, isColumnManagerEnabled });

  // STAGE 3: Core TanStack State Management
  // Here we initialize the three primary table engines: Sorting, Filtering, and Pagination.

  // 1. Sorting Engine
  const { sorting, setSorting } = useTableSorting(config?.features?.sorting);
  const [, startSortTransition] = useTransition();

  const handleSortingChange = useCallback(
    (updater: Updater<SortingState>) => {
      startSortTransition(() => {
        setSorting(updater);
      });
    },
    [setSorting]
  );

  // 2. Filtering Engine (Search + Column Filters)
  const { columnFilters, setColumnFilters, globalFilter, setGlobalFilter } = useTableFiltering(
    config?.features?.filtering
  );

  // 3. Pagination Engine
  const paginationConfig = usePaginationConfig({
    tableId,
    pagination: config?.features?.pagination,
  });
  const { pagination, setPagination } = useTablePagination(paginationConfig);

  // STAGE 4: Synchronization & Side-Effects
  // This is the "Traffic Controller." It ensures that Column state, Filter state,
  // and Pagination are all correctly synced with "Saved Views" and "Presets."
  const setters = useMemo<TableStateSetters>(
    () => ({
      setColumnFilters,
      setColumnVisibility,
      setColumnOrder,
      setColumnSizing,
      setSorting,
      setPagination,
      setGlobalFilter,
    }),
    [
      setColumnFilters,
      setColumnVisibility,
      setColumnOrder,
      setColumnSizing,
      setSorting,
      setPagination,
      setGlobalFilter,
    ]
  );

  const {
    // Filter Orchestration
    activeFilters,
    addFilter,
    removeFilter,
    updateFilter,
    clearAllFilters,
    presets,
    currentPreset,
    saveAsPreset,
    loadPreset,
    handleRenamePreset,
    handleDeletePreset,
    showSavePresetModal,
    setShowSavePresetModal,

    // View Orchestration
    views,
    currentView,
    saveView,
    handleRenameView,
    handleDeleteView,
    showSaveViewModal,
    setShowSaveViewModal,
    handleLoadView,
    isViewSwitching,
  } = useViewCoordinator({
    tableId,
    // Views
    viewsConfig,
    // Columns
    isColumnManagerEnabled,
    resetColumns,
    // State
    globalFilter,
    columnFilters,
    sorting,
    pagination,
    // Setters
    setters,
  });

  // STAGE 5: Performance Optimization (The Safe Zone)
  // We use useDeferredValue and specialized resolvers to ensure that the
  // UI stays responsive even during heavy filtering operations.
  const deferredGlobalFilter = useDeferredValue(globalFilter);

  const tableGlobalFilter = resolveTableGlobalFilter({
    globalFilter,
    deferredGlobalFilter,
    isViewSwitching,
  });

  // Automatically reset to Page 1 whenever a filter or search changes.
  usePaginationFilterSync({ columnFilters, tableGlobalFilter, pagination, setPagination });

  const { deferredData, finalColumns } = useInlineEditingBridge({
    propsData: normalizedData,
    columns: baseColumns,
    editingConfig: editing,
    finalGetRowId: getRowId,
    tableId,
  });

  const hasActiveCustomizations = useMemo(() => {
    return computeHasActiveCustomizations({
      activeFiltersCount: activeFilters.length,
      globalFilter,
      sortingCount: sorting.length,
      hasUserHiddenColumns: hasHiddenColumns,
      isColumnManagerEnabled,
      columnOrderLength: columnOrder.length,
    });
  }, [
    activeFilters.length,
    globalFilter,
    sorting.length,
    hasHiddenColumns,
    isColumnManagerEnabled,
    columnOrder.length,
  ]);

  const {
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
  } = useDataTableFeatureFlags({
    config,
    hiddenColumnIds,
    isColumnManagerEnabled,
    isFilterManagerEnabled,
  });
  const currentPresetId = currentPreset?.id;

  const toolbarConfigInput = useToolbarConfigInput({
    // Search
    showSearch,
    globalFilter,
    setGlobalFilter,
    searchOptions,

    // Views
    showViews,
    views,
    currentView,
    handleLoadView,
    handleRenameView,
    handleDeleteView,
    setShowSaveViewModal,
    hasActiveCustomizations,

    // Filters
    showFilterManager,
    tableId,
    presets,
    columns: baseColumns,
    addFilter,
    currentPresetId,
    loadPreset,
    filterPresets,
    enableQuickFilters,
    handleRenamePreset,
    handleDeletePreset,

    // Columns
    showColumnManager,
    effectiveColumnVisibility,
    columnOrder,
    columnManagerOptions,
    resetColumns,
  });

  const isLoading = config?.behavior?.loading ?? false;

  // STAGE 6: Assembly & State Slicing
  // Organizes all computed values into the three typed slices and memoizes each.
  return useDataTableStateSlices<TData>({
    // Presentation Slice
    className,
    title,
    description,
    actions,
    headerActions,
    showToolbar,
    toolbarConfigInput,

    // Feature Slice
    hasToolbarActions,
    isPaginationEnabled,
    showFilterManager,
    showViews,
    activeFilters,
    addFilter,
    removeFilter,
    updateFilter,
    clearAllFilters,
    filterPresets,
    saveAsPreset,
    showSavePresetModal,
    setShowSavePresetModal,
    saveView,
    showSaveViewModal,
    setShowSaveViewModal,
    isColumnManagerEnabled,
    effectiveColumnVisibility,
    columnOrder,
    resetColumns,

    // Runtime Slice
    config,
    data: deferredData,
    columns: finalColumns,
    pagination,
    sorting,
    columnFilters,
    globalFilter,
    tableGlobalFilter,
    isLoading,
    columnSizing,
    getRowId,
    setters: {
      ...setters,
      setSorting: handleSortingChange,
    },
  });
}
