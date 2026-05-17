/**
 * useDataTableState Hook
 *
 * Manages all state for the DataTable component
 * Includes filters, views, columns, modals, and handlers
 */

import type { ColumnFiltersState } from '@tanstack/react-table';
import { useCallback, useState } from 'react';
import type { ColumnFiltersSetter } from '@/modules/data-table/features/filters';
import { useTableFilters } from '@/modules/data-table/features/filters';
import type { ViewsConfig } from '@/modules/data-table/types/table';
import { useTableViews } from './useTableViews';

interface UseDataTableStateProps {
  tableId: string;
  columnFilters: ColumnFiltersState;
  setColumnFilters: ColumnFiltersSetter;
  viewsConfig?: ViewsConfig;
}

type TableFiltersHookState = ReturnType<typeof useTableFilters>;
type TableViewsHookState = ReturnType<typeof useTableViews>;

export interface UseDataTableStateResult {
  activeFilters: TableFiltersHookState['activeFilters'];
  addFilter: TableFiltersHookState['addFilter'];
  removeFilter: TableFiltersHookState['removeFilter'];
  updateFilter: TableFiltersHookState['updateFilter'];
  clearAllFilters: TableFiltersHookState['clearAllFilters'];
  isFilterPending: TableFiltersHookState['isPending'];
  presets: TableFiltersHookState['presets'];
  currentPreset: TableFiltersHookState['currentPreset'];
  saveAsPreset: TableFiltersHookState['saveAsPreset'];
  loadPreset: TableFiltersHookState['loadPreset'];
  handleRenamePreset: (presetId: string, newName: string) => void;
  handleDeletePreset: (presetId: string) => void;
  clearCurrentPreset: () => void;
  showSavePresetModal: boolean;
  setShowSavePresetModal: (show: boolean) => void;

  views: TableViewsHookState['views'];
  currentView: TableViewsHookState['currentView'];
  viewsHydrated: TableViewsHookState['hasHydrated'];
  saveView: TableViewsHookState['saveView'];
  loadViewFromStore: TableViewsHookState['loadView'];
  clearCurrentView: TableViewsHookState['clearCurrentView'];
  handleRenameView: (viewId: string, newName: string) => void;
  handleDeleteView: (viewId: string) => void;
  showSaveViewModal: boolean;
  setShowSaveViewModal: (show: boolean) => void;
}

export function useDataTableState({
  tableId,
  columnFilters,
  setColumnFilters,
  viewsConfig,
}: UseDataTableStateProps): UseDataTableStateResult {
  // Filter Manager - Advanced filter UI with presets
  const {
    activeFilters,
    addFilter,
    removeFilter,
    updateFilter,
    clearAllFilters,
    isPending: isFilterPending,
    presets,
    currentPreset,
    saveAsPreset,
    loadPreset,
    updatePreset,
    deletePreset,
    clearCurrentPreset,
  } = useTableFilters(tableId, columnFilters, setColumnFilters);

  // State for Save Preset Modal
  const [showSavePresetModal, setShowSavePresetModal] = useState(false);

  // Handlers for filter preset management
  const handleRenamePreset = useCallback(
    (presetId: string, newName: string) => {
      updatePreset(presetId, { name: newName });
    },
    [updatePreset]
  );

  const handleDeletePreset = useCallback(
    (presetId: string) => {
      deletePreset(presetId);
    },
    [deletePreset]
  );

  // Views Manager - Captures complete table state
  const {
    views,
    currentView,
    hasHydrated: viewsHydrated,
    saveView,
    loadView: loadViewFromStore,
    clearCurrentView,
    updateView,
    deleteView,
  } = useTableViews(
    tableId,
    viewsConfig
      ? {
          initialViews: viewsConfig.initialViews,
          activeViewId: viewsConfig.activeViewId,
          onViewSave: viewsConfig.onViewSave,
          onViewUpdate: viewsConfig.onViewUpdate,
          onViewDelete: viewsConfig.onViewDelete,
          onViewLoad: viewsConfig.onViewLoad,
        }
      : undefined
  );

  const [showSaveViewModal, setShowSaveViewModal] = useState(false);

  // Handlers for view management
  const handleRenameView = useCallback(
    (viewId: string, newName: string) => {
      void updateView(viewId, { name: newName });
    },
    [updateView]
  );

  const handleDeleteView = useCallback(
    (viewId: string) => {
      void deleteView(viewId);
    },
    [deleteView]
  );

  return {
    // Filters
    activeFilters,
    addFilter,
    removeFilter,
    updateFilter,
    clearAllFilters,
    isFilterPending,
    presets,
    currentPreset,
    saveAsPreset,
    loadPreset,
    handleRenamePreset,
    handleDeletePreset,
    clearCurrentPreset,
    showSavePresetModal,
    setShowSavePresetModal,

    // Views
    views,
    currentView,
    viewsHydrated,
    saveView,
    loadViewFromStore,
    clearCurrentView,
    handleRenameView,
    handleDeleteView,
    showSaveViewModal,
    setShowSaveViewModal,
  };
}
