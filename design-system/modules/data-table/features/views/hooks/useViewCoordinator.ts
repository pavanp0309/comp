import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table';
import { useColumnFiltersPersistence } from '@/modules/data-table/hooks/persistence/useColumnFiltersPersistence';
import { usePaginationPersistence } from '@/modules/data-table/hooks/persistence/usePaginationPersistence';
import { useSearchPersistence } from '@/modules/data-table/hooks/persistence/useSearchPersistence';
import type { TableStateSetters } from '@/modules/data-table/types/internal';
import type { ViewsConfig } from '@/modules/data-table/types/table';
import { useDataTableEffects } from './useDataTableEffects';
import type { UseDataTableStateResult } from './useDataTableState';
import { useDataTableState } from './useDataTableState';
import { useViewActions } from './useViewActions';
import { useViewStateSync } from './useViewStateSync';

/**
 * This hook is the master coordinator for the Views and Filtering features.
 * It aggregates multiple specialized hooks into a single unified API that the
 * runtime uses to keep the table in sync with the backend.
 */

export interface UseViewCoordinatorOptions {
  // 1. Core Identity
  tableId: string;

  // 2. Views Configuration
  viewsConfig?: ViewsConfig;

  // 3. Column Management
  isColumnManagerEnabled: boolean;
  resetColumns: () => void;

  // 4. Active Table State (TanStack)
  globalFilter: string;
  columnFilters: ColumnFiltersState;
  sorting: SortingState;
  pagination: PaginationState;

  // 5. State Setters
  setters: TableStateSetters;
}

export interface UseViewCoordinatorResult extends UseDataTableStateResult {
  handleLoadView: (viewId: string) => void;
  isViewLoading: boolean;
  isViewSwitching: boolean;
}

export function useViewCoordinator({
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
}: UseViewCoordinatorOptions): UseViewCoordinatorResult {
  const { setColumnFilters, setGlobalFilter, setPagination } = setters;

  // 1. THE STATE LAYER (Librarian)
  // Manages the internal list of views and presets fetched from the server.
  // It tracks which view is currently "active" in the UI.
  const state = useDataTableState({
    tableId,
    columnFilters,
    setColumnFilters,
    viewsConfig,
  });

  const viewsReady = state.viewsHydrated || Boolean(viewsConfig?.initialViews?.length);

  // 2. THE ACTIONS LAYER (Editor)
  // Provides the logic for Loading, Saving, Renaming, and Deleting views.
  // This is the primary API used by the Toolbar buttons.
  const { handleLoadView, isPending: isViewLoading } = useViewActions({
    views: state.views,
    loadViewFromStore: state.loadViewFromStore,
    clearCurrentPreset: state.clearCurrentPreset,
    clearAllFilters: state.clearAllFilters,
    resetColumns,
    isColumnManagerEnabled,
    setters,
  });

  // 3. THE EFFECTS LAYER (Data Loader)
  // Orchestrates the initial data fetching and side-effects when the table mounts.
  useDataTableEffects({
    currentPreset: state.currentPreset,
    currentView: state.currentView,
    viewsReady,
    setters,
    isColumnManagerEnabled,
  });

  // 4. THE SYNC ENGINE
  // Handles the high-performance logic of applying a saved View's state
  // to the live TanStack engine and managing transitions.
  const { isViewSwitching } = useViewStateSync({
    currentView: state.currentView,
    viewsReady,
    globalFilter,
    sorting,
    columnFilters,
    setGlobalFilter,
    clearCurrentView: state.clearCurrentView,
  });

  // 5. LOCAL PERSISTENCE
  // Syncs simple states (Search/Pagination/Filters) with local storage for "Sticky" sessions.
  // This ensures your pagination state, filters, and search are remembered even without a saved view.
  useSearchPersistence({
    tableId,
    globalFilter,
    setGlobalFilter,
    currentView: state.currentView,
  });

  useColumnFiltersPersistence({
    tableId,
    columnFilters,
    setColumnFilters,
    currentView: state.currentView,
  });

  usePaginationPersistence({
    tableId,
    pagination,
    setPagination,
    currentView: state.currentView,
    globalFilter,
    columnFiltersLength: columnFilters.length,
  });

  return {
    ...state,
    handleLoadView,
    isViewLoading,
    isViewSwitching,
  };
}
