// Zustand store for saved views. A view captures full table state: filters, columns, sorting, pagination, search.
import { create } from 'zustand';
import { debouncedPersist } from '@/modules/data-table/infra/persistence/debouncedPersist';
import { setTableRecordValue } from '@/modules/data-table/infra/storeUtils';
import type { View, ViewCreateData } from '../types';
import { validateView } from '../utils';

interface ViewState {
  // State
  views: Record<string, View[]>; // tableId -> views[]
  currentView: Record<string, string | null>; // tableId -> viewId
  unsavedChanges: Record<string, boolean>; // tableId -> hasChanges

  // Actions
  addView: (tableId: string, viewData: ViewCreateData) => View;
  updateView: (tableId: string, viewId: string, updates: Partial<View>) => void;
  deleteView: (tableId: string, viewId: string) => void;
  duplicateView: (tableId: string, viewId: string, newName?: string) => View | undefined;

  // Getters
  getViews: (tableId: string) => View[];
  getView: (tableId: string, viewId: string) => View | undefined;

  // Current view management
  setCurrentView: (tableId: string, viewId: string | null) => void;
  getCurrentView: (tableId: string) => View | undefined;

  // Unsaved changes tracking
  setUnsavedChanges: (tableId: string, hasChanges: boolean) => void;
  hasUnsavedChanges: (tableId: string) => boolean;

  // Default view management
  setDefaultView: (tableId: string, viewId: string) => void;
  getDefaultView: (tableId: string) => View | undefined;

  // Cleanup
  clearViews: (tableId: string) => void;
}

type ViewStoreStateSlice = Pick<ViewState, 'views' | 'currentView' | 'unsavedChanges'>;
const VIEW_ID_PREFIX = 'view';
const EMPTY_VIEWS: View[] = [];
let viewIdCounter = 0;

function createViewId(): string {
  viewIdCounter += 1;
  return `${VIEW_ID_PREFIX}-${Date.now().toString(36)}-${viewIdCounter.toString(36)}`;
}

function omitTableKey<T>(record: Record<string, T>, tableId: string): Record<string, T> {
  const { [tableId]: _removed, ...next } = record;
  return next;
}

function getViewsForTable(state: ViewStoreStateSlice, tableId: string): View[] {
  return state.views[tableId] ?? EMPTY_VIEWS;
}

function resolveNextCurrentViewId(
  currentViewId: string | null | undefined,
  removedViewId: string
): string | null {
  return currentViewId === removedViewId ? null : (currentViewId ?? null);
}

function replaceViewsForTable(
  state: ViewStoreStateSlice,
  tableId: string,
  views: View[]
): Pick<ViewState, 'views'> {
  if (state.views[tableId] === views) {
    return {
      views: state.views,
    };
  }

  return {
    views: {
      ...state.views,
      [tableId]: views,
    },
  };
}

function appendViewForTable(
  state: ViewStoreStateSlice,
  tableId: string,
  view: View
): Pick<ViewState, 'views'> {
  return replaceViewsForTable(state, tableId, [...getViewsForTable(state, tableId), view]);
}

function updateViewForTable(
  state: ViewStoreStateSlice,
  tableId: string,
  viewId: string,
  update: (view: View) => View
): Pick<ViewState, 'views'> | ViewStoreStateSlice {
  const views = getViewsForTable(state, tableId);
  const viewIndex = views.findIndex((view) => view.id === viewId);
  if (viewIndex === -1) return state;

  const existingView = views[viewIndex];
  if (!existingView) return state;

  const nextViews = [...views];
  nextViews[viewIndex] = update(existingView);
  return replaceViewsForTable(state, tableId, nextViews);
}

export const useViewStore = create<ViewState>()(
  debouncedPersist(
    (set, get) => ({
      views: {},
      currentView: {},
      unsavedChanges: {},

      addView: (tableId: string, viewData: ViewCreateData) => {
        const validation = validateView(viewData);
        if (!validation.valid) {
          throw new Error(validation.error ?? 'Invalid view');
        }

        const now = Date.now();
        const view: View = {
          id: createViewId(),
          ...viewData,
          createdAt: now,
          updatedAt: now,
        };

        if (view.isDefault) {
          set((state) => {
            const views = getViewsForTable(state, tableId);
            const updatedViews = views.map((v) => ({ ...v, isDefault: false }));
            return replaceViewsForTable(state, tableId, [...updatedViews, view]);
          });
        } else {
          set((state) => appendViewForTable(state, tableId, view));
        }

        return view;
      },

      updateView: (tableId: string, viewId: string, updates: Partial<View>) => {
        set((state) => {
          const now = Date.now();
          if (updates.isDefault) {
            const views = getViewsForTable(state, tableId);
            const hasTargetView = views.some((view) => view.id === viewId);
            if (!hasTargetView) return state;

            return replaceViewsForTable(
              state,
              tableId,
              views.map((view) =>
                view.id === viewId
                  ? {
                      ...view,
                      ...updates,
                      updatedAt: now,
                    }
                  : {
                      ...view,
                      isDefault: false,
                    }
              )
            );
          }

          return updateViewForTable(state, tableId, viewId, (view) => ({
            ...view,
            ...updates,
            updatedAt: now,
          }));
        });
      },

      deleteView: (tableId: string, viewId: string) => {
        set((state) => {
          const views = getViewsForTable(state, tableId);
          const newViews = views.filter((view) => view.id !== viewId);
          if (newViews.length === views.length) {
            return state;
          }

          const newCurrentViewId = resolveNextCurrentViewId(state.currentView[tableId], viewId);
          const nextCurrentView = setTableRecordValue(state.currentView, tableId, newCurrentViewId);
          const nextViews = replaceViewsForTable(state, tableId, newViews);

          return {
            ...nextViews,
            currentView: nextCurrentView,
          };
        });
      },

      duplicateView: (tableId: string, viewId: string, newName?: string) => {
        const view = get().getView(tableId, viewId);
        if (!view) return undefined;

        const now = Date.now();
        const duplicatedView: View = {
          ...view,
          id: createViewId(),
          name: newName || `${view.name} (Copy)`,
          isDefault: false, // Duplicates are never default
          createdAt: now,
          updatedAt: now,
        };

        set((state) => appendViewForTable(state, tableId, duplicatedView));

        return duplicatedView;
      },

      getViews: (tableId: string) => {
        return getViewsForTable(get(), tableId);
      },

      getView: (tableId: string, viewId: string) => {
        const state = get();
        const views = getViewsForTable(state, tableId);
        return views.find((v) => v.id === viewId);
      },

      setCurrentView: (tableId: string, viewId: string | null) => {
        set((state) => {
          const nextCurrentView = setTableRecordValue(state.currentView, tableId, viewId);
          if (nextCurrentView === state.currentView) {
            return state;
          }

          return {
            currentView: nextCurrentView,
          };
        });
      },

      getCurrentView: (tableId: string) => {
        const state = get();
        const currentViewId = state.currentView[tableId];
        if (!currentViewId) return undefined;
        return getViewsForTable(state, tableId).find((v) => v.id === currentViewId);
      },

      setUnsavedChanges: (tableId: string, hasChanges: boolean) => {
        set((state) => {
          const nextUnsavedChanges = setTableRecordValue(state.unsavedChanges, tableId, hasChanges);
          if (nextUnsavedChanges === state.unsavedChanges) {
            return state;
          }

          return {
            unsavedChanges: nextUnsavedChanges,
          };
        });
      },

      hasUnsavedChanges: (tableId: string) => {
        const state = get();
        return state.unsavedChanges[tableId] ?? false;
      },

      setDefaultView: (tableId: string, viewId: string) => {
        set((state) => {
          const views = getViewsForTable(state, tableId);
          const hasTargetView = views.some((view) => view.id === viewId);
          if (!hasTargetView) {
            return state;
          }

          const currentDefault = views.find((view) => view.isDefault);
          if (currentDefault?.id === viewId) {
            return state;
          }

          const updatedViews = views.map((v) => ({
            ...v,
            isDefault: v.id === viewId,
          }));

          return replaceViewsForTable(state, tableId, updatedViews);
        });
      },

      getDefaultView: (tableId: string) => {
        const state = get();
        const views = getViewsForTable(state, tableId);
        return views.find((v) => v.isDefault);
      },

      clearViews: (tableId: string) => {
        set((state) => {
          const hasViews = tableId in state.views;
          const hasCurrentView = tableId in state.currentView;
          const hasUnsavedChanges = tableId in state.unsavedChanges;
          if (!hasViews && !hasCurrentView && !hasUnsavedChanges) {
            return state;
          }

          return {
            views: omitTableKey(state.views, tableId),
            currentView: omitTableKey(state.currentView, tableId),
            unsavedChanges: omitTableKey(state.unsavedChanges, tableId),
          };
        });
      },
    }),
    {
      name: 'data-table-views',
      debounceMs: 300, // Wait 300ms after last change before writing to storage
      partialize: (state) => ({
        views: state.views,
        currentView: state.currentView,
      }),
    }
  )
);
