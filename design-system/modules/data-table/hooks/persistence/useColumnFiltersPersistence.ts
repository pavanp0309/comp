import type { ColumnFiltersState, Updater } from '@tanstack/react-table';
import { useEffect, useLayoutEffect, useRef } from 'react';
import type { View } from '@/modules/data-table/features/views/types';
import { getStoredString, setStoredString } from '@/modules/data-table/infra/persistence/storage';

interface UseColumnFiltersPersistenceOptions {
  tableId: string;
  columnFilters: ColumnFiltersState;
  setColumnFilters: (updater: Updater<ColumnFiltersState>) => void;
  currentView: View | null;
}

const COLUMN_FILTERS_KEY_PREFIX = 'data-table-column-filters:';

function getColumnFiltersKey(tableId: string): string {
  return `${COLUMN_FILTERS_KEY_PREFIX}${tableId}`;
}

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

/**
 * Persists the ad-hoc column filters to localStorage so they survive page reloads.
 * If a Saved View is active, the view's filters take priority over persistence.
 */
export function useColumnFiltersPersistence({
  tableId,
  columnFilters,
  setColumnFilters,
  currentView,
}: UseColumnFiltersPersistenceOptions): void {
  const columnFiltersKey = getColumnFiltersKey(tableId);
  const hydratedRef = useRef(false);

  // 1. HYDRATION: Restore from localStorage on mount.
  useIsomorphicLayoutEffect(() => {
    if (hydratedRef.current) return;
    hydratedRef.current = true;

    // A Saved View's filter state is authoritative.
    if (currentView) return;

    // If we already have filters (e.g. from props), don't overwrite them with stale persistence.
    if (columnFilters.length > 0) return;

    const storedValue = getStoredString(columnFiltersKey);
    if (!storedValue) return;

    try {
      const parsedFilters = JSON.parse(storedValue) as ColumnFiltersState;
      if (Array.isArray(parsedFilters) && parsedFilters.length > 0) {
        setColumnFilters(parsedFilters);
      }
    } catch (e) {
      console.error('Failed to parse persisted column filters:', e);
    }
  }, [columnFiltersKey, currentView, columnFilters, setColumnFilters]);

  // 2. PERSISTENCE: Save to localStorage whenever filters change.
  useEffect(() => {
    // We don't persist filters if a view is active, as the view owns its state.
    if (currentView) return;

    if (columnFilters.length === 0) {
      setStoredString(columnFiltersKey, '');
      return;
    }

    setStoredString(columnFiltersKey, JSON.stringify(columnFilters));
  }, [columnFiltersKey, columnFilters, currentView]);
}
