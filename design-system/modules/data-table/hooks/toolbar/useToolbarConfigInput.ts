import type { ColumnDef, Updater } from '@tanstack/react-table';
import { useMemo } from 'react';
import type { FilterPreset, SavedFilterPreset } from '@/modules/data-table/features/filters/types';
import type { DataTableOrchestrationState } from '@/modules/data-table/types/shared';
import type { SearchOptions } from '@/modules/data-table/types/table';
import type {
  ColumnsToolbarState,
  DataTableToolbarConfigInput,
  ViewsToolbarState,
} from '@/modules/data-table/types/toolbar';

type UseToolbarConfigInputParams<TData> = {
  // Search
  showSearch: boolean | SearchOptions | undefined;
  globalFilter: string;
  setGlobalFilter: (updater: Updater<string>) => void;
  searchOptions: SearchOptions | undefined;
  // Views
  showViews: ViewsToolbarState['showViews'];
  views: ViewsToolbarState['views'];
  currentView: ViewsToolbarState['currentView'];
  handleLoadView: ViewsToolbarState['handleLoadView'];
  setShowSaveViewModal: ViewsToolbarState['setShowSaveViewModal'];
  hasActiveCustomizations: boolean;
  handleRenameView: ViewsToolbarState['handleRenameView'];
  handleDeleteView: ViewsToolbarState['handleDeleteView'];
  // Filters
  showFilterManager: boolean;
  tableId: string;
  presets: DataTableOrchestrationState['presets'];
  columns: ColumnDef<TData, unknown>[];
  addFilter: DataTableOrchestrationState['addFilter'];
  currentPresetId: string | undefined;
  loadPreset: DataTableOrchestrationState['loadPreset'];
  filterPresets: FilterPreset[] | SavedFilterPreset[] | undefined;
  enableQuickFilters: boolean;
  handleRenamePreset: DataTableOrchestrationState['handleRenamePreset'];
  handleDeletePreset: DataTableOrchestrationState['handleDeletePreset'];
  // Columns
  showColumnManager: ColumnsToolbarState['showColumnManager'];
  effectiveColumnVisibility: ColumnsToolbarState['effectiveColumnVisibility'];
  columnOrder: ColumnsToolbarState['columnOrder'];
  columnManagerOptions: ColumnsToolbarState['columnManagerOptions'];
  resetColumns: ColumnsToolbarState['resetColumns'];
};

export function useToolbarConfigInput<TData>(
  params: UseToolbarConfigInputParams<TData>
): DataTableToolbarConfigInput<TData> {
  const {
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
    setShowSaveViewModal,
    hasActiveCustomizations,
    handleRenameView,
    handleDeleteView,

    // Filters
    showFilterManager,
    tableId,
    presets,
    columns,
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
  } = params;

  return useMemo(
    () => ({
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
      setShowSaveViewModal,
      hasActiveCustomizations,
      handleRenameView,
      handleDeleteView,

      // Filters
      showFilterManager,
      tableId,
      presets,
      columns,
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
    }),
    [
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
      setShowSaveViewModal,
      hasActiveCustomizations,
      handleRenameView,
      handleDeleteView,

      // Filters
      showFilterManager,
      tableId,
      presets,
      columns,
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
    ]
  );
}
