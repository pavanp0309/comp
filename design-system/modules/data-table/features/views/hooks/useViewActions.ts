import type { SortingState } from '@tanstack/react-table';
import { useCallback, useEffect, useMemo, useRef, useTransition } from 'react';
import type { View } from '@/modules/data-table/features/views/types';
import type { TableStateSetters } from '@/modules/data-table/types/internal';
import { applyViewState } from '@/modules/data-table/utils/viewStateUtils';

const VIEW_LOAD_DELAY_MS = 10;
const DEFAULT_VIEW_ID = 'default';
const EMPTY_SORTING: SortingState = [];

type ClearCurrentPreset = () => void;

export interface ViewActionsOptions {
  views: View[];
  loadViewFromStore: (viewId: string) => void;
  clearCurrentPreset: ClearCurrentPreset;
  clearAllFilters: () => void;
  resetColumns?: () => void;
  isColumnManagerEnabled: boolean;
  setters: TableStateSetters;
}

export interface ViewActionsReturn {
  handleLoadView: (viewId: string) => void;
  handleResetAll: () => void;
  isPending: boolean;
}

/**
 * Hook for view-related actions (load, reset)
 */
export function useViewActions({
  views,
  loadViewFromStore,
  clearCurrentPreset,
  clearAllFilters,
  resetColumns,
  isColumnManagerEnabled,
  setters,
}: ViewActionsOptions): ViewActionsReturn {
  const [isPending, startTransition] = useTransition();
  const viewLoadTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (viewLoadTimeoutRef.current) {
        clearTimeout(viewLoadTimeoutRef.current);
        viewLoadTimeoutRef.current = null;
      }
    };
  }, []);

  const viewById = useMemo(() => {
    return new Map(views.map((view) => [view.id, view]));
  }, [views]);

  const resetTableToDefaultState = useCallback(() => {
    clearAllFilters();
    setters.setGlobalFilter('');
    if (isColumnManagerEnabled && resetColumns) {
      resetColumns();
    }
    setters.setSorting(EMPTY_SORTING);
  }, [clearAllFilters, setters, isColumnManagerEnabled, resetColumns]);

  /**
   * Load a view and apply all its settings to the table
   */
  const handleLoadView = useCallback(
    (viewId: string) => {
      // 1. Immediately switch the 'currentView' metadata so UI knows what's active
      // This part should be FAST (Zustand update)
      loadViewFromStore(viewId);

      // 2. Schedule the heavy table updates in a transition
      // We add a tiny 10ms timeout to allow the Popover to close smoothly
      // and the browser to finish any click-related layout work.
      if (viewLoadTimeoutRef.current) {
        clearTimeout(viewLoadTimeoutRef.current);
      }

      viewLoadTimeoutRef.current = setTimeout(() => {
        startTransition(() => {
          // Handle "default" view - reset everything
          if (viewId === DEFAULT_VIEW_ID) {
            resetTableToDefaultState();
            return;
          }

          // Find the view to apply
          const viewToApply = viewById.get(viewId);
          if (!viewToApply) {
            return;
          }

          // Clear current preset since view takes priority
          clearCurrentPreset();

          // Apply all view state using centralized utility
          applyViewState(viewToApply, setters, isColumnManagerEnabled);
        });
        viewLoadTimeoutRef.current = null;
      }, VIEW_LOAD_DELAY_MS);
    },
    [
      loadViewFromStore,
      clearCurrentPreset,
      resetTableToDefaultState,
      isColumnManagerEnabled,
      viewById,
      setters,
    ]
  );

  /**
   * Reset everything to default state
   */
  const handleResetAll = useCallback(() => {
    resetTableToDefaultState();
    loadViewFromStore(DEFAULT_VIEW_ID);
  }, [resetTableToDefaultState, loadViewFromStore]);

  return {
    handleLoadView,
    handleResetAll,
    isPending,
  };
}
