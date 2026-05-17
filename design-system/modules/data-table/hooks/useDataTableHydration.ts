import { useColumnStore } from '@/modules/data-table/features/columns';
import { useFilterStore } from '@/modules/data-table/features/filters';
import { useViewStore } from '@/modules/data-table/features/views';
import { useStoreHydration } from './useStoreHydration';

/**
 * Orchestrates the hydration status of all persistent stores in the DataTable module.
 * Ensures the table only renders once all saved layouts, filters, and views are loaded.
 *
 * @returns boolean indicating if all stores are ready
 */
export function useDataTableHydration(): boolean {
  const columnsHydrated = useStoreHydration(useColumnStore);
  const filtersHydrated = useStoreHydration(useFilterStore);
  const viewsHydrated = useStoreHydration(useViewStore);

  return columnsHydrated && filtersHydrated && viewsHydrated;
}
