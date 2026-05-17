// Zustand store for managing table column state

import { create } from 'zustand';
import { debouncedPersist } from '@/modules/data-table/infra/persistence/debouncedPersist';
import type { ColumnLayout } from '../types';

interface ColumnState {
  // State
  layouts: Record<string, ColumnLayout>; // tableId -> layout

  // Actions
  saveLayout: (tableId: string, layout: ColumnLayout) => void;
  loadLayout: (tableId: string) => ColumnLayout | undefined;
  clearLayout: (tableId: string) => void;
}

type ColumnStoreStateSlice = Pick<ColumnState, 'layouts'>;

function getLayoutForTable(
  state: ColumnStoreStateSlice,
  tableId: string
): ColumnLayout | undefined {
  return state.layouts[tableId];
}

function omitTableLayout(
  layouts: ColumnStoreStateSlice['layouts'],
  tableId: string
): ColumnStoreStateSlice['layouts'] {
  const { [tableId]: _removedLayout, ...rest } = layouts;
  return rest;
}

//Column Store
export const useColumnStore = create<ColumnState>()(
  debouncedPersist(
    (set, get) => ({
      layouts: {},

      saveLayout: (tableId: string, layout: ColumnLayout) => {
        set((state) => ({
          layouts: {
            ...state.layouts,
            [tableId]: {
              ...getLayoutForTable(state, tableId),
              ...layout,
            },
          },
        }));
      },

      loadLayout: (tableId: string) => {
        return getLayoutForTable(get(), tableId);
      },

      clearLayout: (tableId: string) => {
        set((state) => {
          return { layouts: omitTableLayout(state.layouts, tableId) };
        });
      },
    }),
    {
      name: 'data-table-columns',
      debounceMs: 300,
      partialize: (state) => ({
        layouts: state.layouts,
      }),
    }
  )
);
