/**
 * useDataTableStateSlices — Final Assembly Line.
 *
 * Organizes table state into three memoized "Slices" (Presentation, Feature, Runtime)
 * to prevent unnecessary re-renders across the UI. This ensures that changing
 * live data (Runtime) doesn't re-render static elements (Presentation/Features).
 */

import type {
  ColumnDef,
  ColumnFiltersState,
  ColumnOrderState,
  ColumnSizingState,
  PaginationState,
  SortingState,
  VisibilityState,
} from '@tanstack/react-table';
import type { ReactNode } from 'react';
import { useMemo } from 'react';
import type { FilterPreset, SavedFilterPreset } from '@/modules/data-table/features/filters/types';
import type { DataTableState } from '@/modules/data-table/types';
import type {
  InternalDataTableConfig,
  TableStateSetters,
} from '@/modules/data-table/types/internal';
import type { DataTableOrchestrationState } from '@/modules/data-table/types/shared';
import type {
  DataTableFeatureState,
  DataTablePresentationState,
  DataTableRuntimeState,
} from '@/modules/data-table/types/state-slices';
import type { TableAction } from '@/modules/data-table/types/table';
import type { DataTableToolbarConfigInput } from '@/modules/data-table/types/toolbar';

interface UseDataTableStateSlicesInput<TData> {
  // Presentation
  className?: string;
  title?: string;
  description?: string;
  actions?: TableAction[];
  headerActions?: ReactNode;
  showToolbar: boolean;
  toolbarConfigInput: DataTableToolbarConfigInput<TData>;

  // Feature
  hasToolbarActions: boolean;
  isPaginationEnabled: boolean;
  showFilterManager: boolean;
  showViews: boolean;
  activeFilters: DataTableOrchestrationState['activeFilters'];
  addFilter: DataTableOrchestrationState['addFilter'];
  removeFilter: DataTableOrchestrationState['removeFilter'];
  updateFilter: DataTableOrchestrationState['updateFilter'];
  clearAllFilters: DataTableOrchestrationState['clearAllFilters'];
  setShowSavePresetModal: DataTableOrchestrationState['setShowSavePresetModal'];
  filterPresets: FilterPreset[] | SavedFilterPreset[] | undefined;
  effectiveColumnVisibility: VisibilityState;
  columnOrder: ColumnOrderState;
  showSaveViewModal: DataTableOrchestrationState['showSaveViewModal'];
  setShowSaveViewModal: DataTableOrchestrationState['setShowSaveViewModal'];
  saveView: DataTableOrchestrationState['saveView'];
  showSavePresetModal: DataTableOrchestrationState['showSavePresetModal'];
  saveAsPreset: DataTableOrchestrationState['saveAsPreset'];
  resetColumns: () => void;

  // Runtime
  config: InternalDataTableConfig<TData>;
  pagination: PaginationState;
  sorting: SortingState;
  columnFilters: ColumnFiltersState;
  columns: ColumnDef<TData, unknown>[];
  globalFilter: string;
  tableGlobalFilter: string;
  data: TData[];
  isLoading: boolean;
  columnSizing: ColumnSizingState;
  setters: TableStateSetters;
  isColumnManagerEnabled: boolean;
  getRowId?: (row: TData, index: number) => string;
}

export function useDataTableStateSlices<TData>(
  input: UseDataTableStateSlicesInput<TData>
): DataTableState<TData> {
  const {
    // Presentation
    className,
    title,
    description,
    actions,
    headerActions,
    showToolbar,
    toolbarConfigInput,

    // Feature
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

    // Runtime
    config,
    data,
    columns,
    pagination,
    sorting,
    columnFilters,
    globalFilter,
    tableGlobalFilter,
    isLoading,
    columnSizing,
    getRowId,
    setters,
  } = input;

  // SLICE 1: PRESENTATION
  // Contains static UI metadata and configuration flags.
  // Consumers: Table Header, Shell, Toolbar Container.
  const presentation = useMemo<DataTablePresentationState<TData>>(
    () => ({
      className,
      title,
      description,
      actions,
      headerActions,
      showToolbar,
      toolbarConfigInput,
    }),
    [className, title, description, actions, headerActions, showToolbar, toolbarConfigInput]
  );

  // SLICE 2: FEATURE
  // Contains the behavioral tools and feature flags (Views, Filters, Column Actions).
  // Consumers: Toolbar Buttons, Modals, Action Menus.
  const feature = useMemo<DataTableFeatureState>(
    () => ({
      hasToolbarActions,
      isPaginationEnabled,
      showFilterManager,
      showViews,
      activeFilters,
      addFilter,
      removeFilter,
      updateFilter,
      clearAllFilters,
      setShowSavePresetModal,
      filterPresets,
      effectiveColumnVisibility,
      columnOrder,
      columnSizing,
      showSaveViewModal,
      setShowSaveViewModal,
      saveView,
      showSavePresetModal,
      saveAsPreset,
      resetColumns,
    }),
    [
      hasToolbarActions,
      isPaginationEnabled,
      showFilterManager,
      showViews,
      activeFilters,
      addFilter,
      removeFilter,
      updateFilter,
      clearAllFilters,
      setShowSavePresetModal,
      filterPresets,
      effectiveColumnVisibility,
      columnOrder,
      columnSizing,
      showSaveViewModal,
      setShowSaveViewModal,
      saveView,
      showSavePresetModal,
      saveAsPreset,
      resetColumns,
    ]
  );

  // SLICE 3: RUNTIME
  // Contains the "Live" engine state and the actual data rows.
  // Consumers: Table Body, Pagination Footer, Filter Logic.
  const runtime = useMemo<DataTableRuntimeState<TData>>(
    () => ({
      config,
      pagination,
      sorting,
      columnFilters,
      columns,
      globalFilter,
      tableGlobalFilter,
      data,
      isLoading,
      isColumnManagerEnabled,
      getRowId,
      ...setters,
    }),
    [
      config,
      pagination,
      sorting,
      columnFilters,
      columns,
      globalFilter,
      tableGlobalFilter,
      data,
      isLoading,
      isColumnManagerEnabled,
      getRowId,
      setters,
    ]
  );

  return { ...presentation, ...feature, ...runtime };
}
