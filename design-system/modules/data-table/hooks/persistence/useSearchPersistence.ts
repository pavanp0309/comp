import type { Updater } from '@tanstack/react-table';
import { useEffect, useLayoutEffect, useRef } from 'react';
import type { View } from '@/modules/data-table/features/views/types';
import { getStoredString, setStoredString } from '@/modules/data-table/infra/persistence/storage';

interface UseSearchPersistenceOptions {
  tableId: string;
  globalFilter: string;
  setGlobalFilter: (updater: Updater<string>) => void;
  currentView: View | null;
}

const SEARCH_PERSISTENCE_KEY_PREFIX = 'data-table-search:';

function getSearchKey(tableId: string): string {
  return `${SEARCH_PERSISTENCE_KEY_PREFIX}${tableId}`;
}

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

/**
 * Persists and restores the table's search term (global filter) from localStorage.
 */
export function useSearchPersistence({
  tableId,
  globalFilter,
  setGlobalFilter,
  currentView,
}: UseSearchPersistenceOptions): void {
  const searchKey = getSearchKey(tableId);
  const hydratedRef = useRef(false);

  // Hydrate initial search term before paint to avoid a visible "all rows -> filtered rows" flash.
  useIsomorphicLayoutEffect(() => {
    if (hydratedRef.current) return;
    hydratedRef.current = true;

    // Active view searchTerm is authoritative over persisted standalone search.
    if (currentView) return;
    if (globalFilter !== '') return;

    const storedSearch = getStoredString(searchKey);
    if (!storedSearch) return;

    setGlobalFilter(storedSearch);
  }, [searchKey, currentView, globalFilter, setGlobalFilter]);

  // Persist latest search term for reloads.
  useEffect(() => {
    setStoredString(searchKey, globalFilter);
  }, [searchKey, globalFilter]);
}
