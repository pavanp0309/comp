import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useShallow } from 'zustand/react/shallow';
import { useStoreHydration } from '@/modules/data-table/hooks/useStoreHydration';
import { useViewStore } from '../store';
import type { View, ViewCreateData } from '../types';
import { EMPTY_VIEWS, mergeViewsWithInitial } from './useTableViews.helpers';

const EMPTY_VIEW_OPTIONS: UseTableViewsOptions = {};

async function runRemoteMutation<T>(mutation?: () => Promise<T>): Promise<T | undefined> {
  if (!mutation) {
    return undefined;
  }

  try {
    return await mutation();
  } catch {
    // Keep local state authoritative even when remote callback fails.
    return undefined;
  }
}

export interface UseTableViewsOptions {
  initialViews?: View[];
  activeViewId?: string;
  onViewSave?: (view: View, tableId: string) => Promise<View | undefined>;
  onViewUpdate?: (viewId: string, updates: Partial<View>, tableId: string) => Promise<void>;
  onViewDelete?: (viewId: string, tableId: string) => Promise<void>;
  onViewLoad?: (tableId: string) => Promise<View[]>;
}

export interface UseTableViewsResult {
  views: View[];
  currentView: View | null;
  defaultView: View | null;
  hasHydrated: boolean;
  unsavedChanges: boolean;
  saveView: (viewData: ViewCreateData) => Promise<View>;
  updateView: (viewId: string, updates: Partial<View>) => Promise<void>;
  deleteView: (viewId: string) => Promise<void>;
  duplicateView: (viewId: string, newName?: string) => View | undefined;
  loadView: (viewId: string) => void;
  clearCurrentView: () => void;
  setDefaultView: (viewId: string) => void;
  setUnsavedChanges: (hasChanges: boolean) => void;
  updateCurrentView: (updates: Partial<View>) => void;
}

type UseViewStoreSelection = {
  storeViewsData: View[] | undefined;
  currentViewId: string | null | undefined;
  unsavedChangesData: boolean | undefined;
  addViewToStore: ReturnType<typeof useViewStore.getState>['addView'];
  deleteViewFromStore: ReturnType<typeof useViewStore.getState>['deleteView'];
  updateViewInStore: ReturnType<typeof useViewStore.getState>['updateView'];
  duplicateViewInStore: ReturnType<typeof useViewStore.getState>['duplicateView'];
  setCurrentViewId: ReturnType<typeof useViewStore.getState>['setCurrentView'];
  setUnsavedChangesInStore: ReturnType<typeof useViewStore.getState>['setUnsavedChanges'];
  setDefaultViewInStore: ReturnType<typeof useViewStore.getState>['setDefaultView'];
};

function selectViewStoreState(state: ReturnType<typeof useViewStore.getState>, tableId: string) {
  return {
    storeViewsData: state.views[tableId],
    currentViewId: state.currentView[tableId],
    unsavedChangesData: state.unsavedChanges[tableId],
    addViewToStore: state.addView,
    deleteViewFromStore: state.deleteView,
    updateViewInStore: state.updateView,
    duplicateViewInStore: state.duplicateView,
    setCurrentViewId: state.setCurrentView,
    setUnsavedChangesInStore: state.setUnsavedChanges,
    setDefaultViewInStore: state.setDefaultView,
  } satisfies UseViewStoreSelection;
}

// @param tableId - Unique identifier for the table instance (e.g. 'vehicles-table')
// @param options - Optional server integration config
export function useTableViews(
  tableId: string,
  options?: UseTableViewsOptions
): UseTableViewsResult {
  const resolvedOptions = options ?? EMPTY_VIEW_OPTIONS;
  const { initialViews, activeViewId, onViewSave, onViewUpdate, onViewDelete, onViewLoad } =
    resolvedOptions;
  const [loadedViews, setLoadedViews] = useState<View[] | undefined>(undefined);
  const hasHydrated = useStoreHydration(useViewStore);
  const shouldUsePersistedState = hasHydrated;
  const selectStoreState = useCallback(
    (state: ReturnType<typeof useViewStore.getState>) => selectViewStoreState(state, tableId),
    [tableId]
  );

  const {
    storeViewsData,
    currentViewId,
    unsavedChangesData,
    addViewToStore,
    deleteViewFromStore,
    updateViewInStore,
    duplicateViewInStore,
    setCurrentViewId,
    setUnsavedChangesInStore,
    setDefaultViewInStore,
  } = useViewStore(useShallow(selectStoreState));

  const persistedViews = shouldUsePersistedState ? storeViewsData : undefined;
  const persistedCurrentViewId = shouldUsePersistedState ? currentViewId : null;
  const persistedUnsavedChanges = shouldUsePersistedState ? unsavedChangesData : false;
  const baseInitialViews = loadedViews ?? initialViews;

  useEffect(() => {
    if (!onViewLoad) {
      setLoadedViews(undefined);
      return;
    }

    let isMounted = true;
    void onViewLoad(tableId)
      .then((remoteViews) => {
        if (isMounted) {
          setLoadedViews(remoteViews);
        }
      })
      .catch(() => {
        if (isMounted) {
          setLoadedViews(undefined);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [onViewLoad, tableId]);

  const views = useMemo(() => {
    const mergedViews = mergeViewsWithInitial(persistedViews, baseInitialViews);
    return mergedViews.length > 0 ? mergedViews : EMPTY_VIEWS;
  }, [persistedViews, baseInitialViews]);
  const viewById = useMemo(() => {
    return new Map(views.map((view) => [view.id, view]));
  }, [views]);
  const unsavedChanges = persistedUnsavedChanges ?? false;
  const hasActiveView = activeViewId ? viewById.has(activeViewId) : false;
  const currentView = persistedCurrentViewId
    ? (viewById.get(persistedCurrentViewId) ?? null)
    : null;
  const defaultView = useMemo(() => views.find((v) => v.isDefault) ?? null, [views]);

  const hasAutoAppliedRef = useRef(false);
  const lastActiveViewIdRef = useRef(activeViewId);

  // PRIORITY: activeViewId prop > persisted currentView
  useEffect(() => {
    if (!shouldUsePersistedState) {
      return;
    }

    if (!activeViewId) {
      lastActiveViewIdRef.current = activeViewId;
      hasAutoAppliedRef.current = false;
      return;
    }

    if (!hasActiveView) {
      return;
    }

    const hasChanged = lastActiveViewIdRef.current !== activeViewId;
    const shouldApply = !hasAutoAppliedRef.current || hasChanged;
    if (!shouldApply) {
      return;
    }

    setCurrentViewId(tableId, activeViewId);
    hasAutoAppliedRef.current = true;
    lastActiveViewIdRef.current = activeViewId;
  }, [activeViewId, hasActiveView, tableId, setCurrentViewId, shouldUsePersistedState]);

  const clearUnsavedChanges = useCallback(() => {
    setUnsavedChangesInStore(tableId, false);
  }, [tableId, setUnsavedChangesInStore]);

  const saveView = useCallback(
    async (viewData: ViewCreateData): Promise<View> => {
      const view = addViewToStore(tableId, viewData);
      clearUnsavedChanges();

      const serverView = await runRemoteMutation(
        onViewSave ? () => onViewSave(view, tableId) : undefined
      );

      if (serverView && serverView.id !== view.id) {
        deleteViewFromStore(tableId, view.id);
        addViewToStore(tableId, serverView);
        return serverView;
      }

      return view;
    },
    [tableId, addViewToStore, clearUnsavedChanges, deleteViewFromStore, onViewSave]
  );

  const updateView = useCallback(
    async (viewId: string, updates: Partial<View>) => {
      updateViewInStore(tableId, viewId, updates);

      if (viewId === currentViewId) {
        clearUnsavedChanges();
      }

      await runRemoteMutation(
        onViewUpdate ? () => onViewUpdate(viewId, updates, tableId) : undefined
      );
    },
    [tableId, currentViewId, updateViewInStore, clearUnsavedChanges, onViewUpdate]
  );

  const deleteView = useCallback(
    async (viewId: string) => {
      deleteViewFromStore(tableId, viewId);
      await runRemoteMutation(onViewDelete ? () => onViewDelete(viewId, tableId) : undefined);
    },
    [tableId, deleteViewFromStore, onViewDelete]
  );

  const duplicateView = useCallback(
    (viewId: string, newName?: string) => {
      return duplicateViewInStore(tableId, viewId, newName);
    },
    [tableId, duplicateViewInStore]
  );

  const loadView = useCallback(
    (viewId: string) => {
      setCurrentViewId(tableId, viewId);
      clearUnsavedChanges();
    },
    [tableId, setCurrentViewId, clearUnsavedChanges]
  );

  const clearCurrentView = useCallback(() => {
    setCurrentViewId(tableId, null);
    clearUnsavedChanges();
  }, [tableId, setCurrentViewId, clearUnsavedChanges]);

  const setDefaultView = useCallback(
    (viewId: string) => {
      setDefaultViewInStore(tableId, viewId);
    },
    [tableId, setDefaultViewInStore]
  );

  const setUnsavedChanges = useCallback(
    (hasChanges: boolean) => {
      setUnsavedChangesInStore(tableId, hasChanges);
    },
    [tableId, setUnsavedChangesInStore]
  );

  const updateCurrentView = useCallback(
    (updates: Partial<View>) => {
      if (!currentViewId) {
        return;
      }

      void updateView(currentViewId, updates);
    },
    [currentViewId, updateView]
  );

  return {
    views,
    currentView,
    defaultView,
    hasHydrated: shouldUsePersistedState,
    unsavedChanges,
    saveView,
    updateView,
    deleteView,
    duplicateView,
    loadView,
    clearCurrentView,
    setDefaultView,
    setUnsavedChanges,
    updateCurrentView,
  };
}
