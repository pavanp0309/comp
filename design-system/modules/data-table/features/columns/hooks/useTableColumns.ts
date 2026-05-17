import type {
  ColumnDef,
  ColumnOrderState,
  ColumnSizingState,
  Updater,
  VisibilityState,
} from '@tanstack/react-table';
import { useCallback, useEffect, useMemo, useRef } from 'react';
import { useShallow } from 'zustand/react/shallow';
import { useStoreHydration } from '@/modules/data-table/hooks/useStoreHydration';
import { useColumnStore } from '../store';
import type { ColumnLayout } from '../types';

const EMPTY_VISIBILITY: VisibilityState = {};
const EMPTY_ORDER: ColumnOrderState = [];
const EMPTY_SIZING: ColumnSizingState = {};
const EMPTY_LAYOUT: ColumnLayout = {
  columnVisibility: EMPTY_VISIBILITY,
  columnOrder: EMPTY_ORDER,
  columnWidths: EMPTY_SIZING,
};

function resolveUpdater<TValue>(updater: Updater<TValue>, currentValue: TValue): TValue {
  return updater instanceof Function ? updater(currentValue) : updater;
}

export interface UseTableColumnsResult {
  columnVisibility: VisibilityState;
  setColumnVisibility: (updater: Updater<VisibilityState>) => void;
  columnOrder: ColumnOrderState;
  setColumnOrder: (updater: Updater<ColumnOrderState>) => void;
  columnSizing: ColumnSizingState;
  setColumnSizing: (updater: Updater<ColumnSizingState>) => void;
  reset: () => void;
}

/**
 * The "Persistence Bridge": Connects the TanStack column state to the persistent Zustand store.
 * Handles the loading, saving, and resetting of column visibility, order, and sizing.
 */
export function useTableColumns<TData>(
  tableId: string,
  _initialColumns: ColumnDef<TData, unknown>[]
): UseTableColumnsResult {
  // Wait for the store to load from disk
  const hasHydrated = useStoreHydration(useColumnStore);

  // 1. GLOBAL STORE ACCESS: Pull layouts and the save action from Zustand
  const { layouts, saveLayout } = useColumnStore(
    useShallow((state) => ({
      layouts: state.layouts,
      saveLayout: state.saveLayout,
    }))
  );

  // 2. LAYOUT RESOLUTION: Find the saved layout for this specific tableId
  const resolvedLayout = useMemo(() => {
    if (!hasHydrated) return null;
    return layouts[tableId] ?? null;
  }, [hasHydrated, layouts, tableId]);

  // 3. PERFORMANCE REFS: We use Refs to store the "Live" state for TanStack.
  // This allows us to handle high-frequency events (like resizing) without
  // triggering heavy React re-renders on every single pixel change.
  const columnVisibilityRef = useRef(resolvedLayout?.columnVisibility ?? EMPTY_VISIBILITY);
  const columnOrderRef = useRef(resolvedLayout?.columnOrder ?? EMPTY_ORDER);
  const columnSizingRef = useRef(resolvedLayout?.columnWidths ?? EMPTY_SIZING);
  const layoutRef = useRef(resolvedLayout ?? EMPTY_LAYOUT);

  // 5. GLOBAL SYNC: Watch for changes in the global store.
  // This ensures that if a "Saved View" is applied (changing the global store),
  // this hook immediately detects it and updates the local table instance.
  const columnVisibility = resolvedLayout?.columnVisibility ?? EMPTY_VISIBILITY;
  const columnOrder = resolvedLayout?.columnOrder ?? EMPTY_ORDER;
  const columnSizing = resolvedLayout?.columnWidths ?? EMPTY_SIZING;

  useEffect(() => {
    columnVisibilityRef.current = columnVisibility;
    columnOrderRef.current = columnOrder;
    columnSizingRef.current = columnSizing;
    layoutRef.current = resolvedLayout ?? EMPTY_LAYOUT;
  }, [columnVisibility, columnOrder, columnSizing, resolvedLayout]);

  // 4. PERSISTENT SETTER FACTORY: A reusable helper to update refs and the global store.
  const createPersistentSetter = useCallback(
    <T>(ref: React.MutableRefObject<T>, key: keyof ColumnLayout) =>
      (updater: Updater<T>) => {
        const newValue = resolveUpdater(updater, ref.current);
        if (newValue === ref.current) return;

        const updatedLayout: ColumnLayout = {
          ...layoutRef.current,
          [key]: newValue,
        };

        ref.current = newValue;
        layoutRef.current = updatedLayout;
        saveLayout(tableId, updatedLayout);
      },
    [saveLayout, tableId]
  );

  const setColumnVisibility = useMemo(
    () => createPersistentSetter(columnVisibilityRef, 'columnVisibility'),
    [createPersistentSetter]
  );

  const setColumnOrder = useMemo(
    () => createPersistentSetter(columnOrderRef, 'columnOrder'),
    [createPersistentSetter]
  );

  const setColumnSizing = useMemo(
    () => createPersistentSetter(columnSizingRef, 'columnWidths'),
    [createPersistentSetter]
  );

  const reset = useCallback(() => {
    const updatedLayout: ColumnLayout = EMPTY_LAYOUT;
    const nextVisibility = updatedLayout.columnVisibility ?? EMPTY_VISIBILITY;
    const nextOrder = updatedLayout.columnOrder ?? EMPTY_ORDER;
    const nextSizing = updatedLayout.columnWidths ?? EMPTY_SIZING;
    columnVisibilityRef.current = nextVisibility;
    columnOrderRef.current = nextOrder;
    columnSizingRef.current = nextSizing;
    layoutRef.current = updatedLayout;
    saveLayout(tableId, updatedLayout);
  }, [saveLayout, tableId]);

  return {
    columnVisibility,
    setColumnVisibility,
    columnOrder,
    setColumnOrder,
    columnSizing,
    setColumnSizing,
    reset,
  };
}
