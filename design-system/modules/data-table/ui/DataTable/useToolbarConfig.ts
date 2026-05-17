import type { Table as TanStackTable } from '@tanstack/react-table';
import type { DataTableState } from '@/modules/data-table/types';

export interface UseToolbarConfigOptions<TData> extends DataTableState<TData> {
  table: TanStackTable<TData>;
}

/**
 * Builds DataTableToolbar props from unified state object.
 */
export function useToolbarConfig<TData>(state: UseToolbarConfigOptions<TData>) {
  const { toolbarConfigInput, table } = state;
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
    handleRenameView,
    handleDeleteView,
    setShowSaveViewModal,
    hasActiveCustomizations,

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
  } = toolbarConfigInput;
  return {
    toolbarSearchProps: {
      show: showSearch ?? false,
      value: globalFilter,
      onChange: setGlobalFilter,
      options: searchOptions,
    },
    toolbarViewsProps: {
      show: showViews,
      views,
      currentView,
      onLoadView: handleLoadView,
      onShowSaveModal: setShowSaveViewModal,
      hasActiveCustomizations,
      onRenameView: handleRenameView,
      onDeleteView: handleDeleteView,
    },
    toolbarFiltersProps: {
      show: showFilterManager,
      tableId,
      presets,
      columns,
      onAddFilter: addFilter,
      currentPresetId,
      onLoadPreset: loadPreset,
      quickPresets: filterPresets,
      enableQuickFilters,
      onRenamePreset: handleRenamePreset,
      onDeletePreset: handleDeletePreset,
    },
    toolbarColumnsProps: {
      show: showColumnManager,
      table,
      columnVisibility: effectiveColumnVisibility,
      columnOrder,
      options: columnManagerOptions,
      onReset: resetColumns,
    },
  };
}
