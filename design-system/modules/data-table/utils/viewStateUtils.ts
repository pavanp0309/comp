import type { SortingState } from '@tanstack/react-table';
import {
  EMPTY_COLUMN_FILTERS,
  toColumnFiltersState,
} from '@/modules/data-table/features/filters/utils/columnFilterState';
import type { View } from '@/modules/data-table/features/views/types';
import type { TableStateSetters } from '@/modules/data-table/types/internal';

export const EMPTY_SORTING: SortingState = [];

/**
 * Generates a stable unique key for a view based on its ID and timestamp.
 * Used for React keys and comparison logic.
 */
export function getViewKey(view: { id: string; updatedAt: number }): string {
  return `${view.id}:${view.updatedAt}`;
}

/**
 * Takes a View object and applies all of its settings to the table instance.
 * This is the core logic for "switching" between saved views.
 */
export function applyViewState(
  view: View,
  setters: TableStateSetters,
  isColumnManagerEnabled: boolean
): void {
  const {
    setColumnFilters,
    setColumnVisibility,
    setColumnOrder,
    setColumnSizing,
    setSorting,
    setPagination,
    setGlobalFilter,
  } = setters;

  // 1. Restore Filters: Convert persisted filter rules back to TanStack state
  const targetFilters =
    view.filters && view.filters.length > 0
      ? toColumnFiltersState(view.filters)
      : EMPTY_COLUMN_FILTERS;

  setColumnFilters(targetFilters);

  // 2. Restore Column Layout (Visibility and Order)
  // We only apply these if the Column Manager feature is currently enabled for this table.
  if (view.columnVisibility && isColumnManagerEnabled) {
    setColumnVisibility(view.columnVisibility);
  }

  if (view.columnOrder && view.columnOrder.length > 0 && isColumnManagerEnabled) {
    setColumnOrder(view.columnOrder);
  }

  // 3. Restore Sorting State
  const targetSorting = view.sorting ?? EMPTY_SORTING;
  setSorting(targetSorting);

  // 4. Restore Pagination Settings (Page Size)
  if (view.pageSize) {
    setPagination((prev) =>
      prev.pageSize === view.pageSize ? prev : { ...prev, pageSize: view.pageSize }
    );
  }

  // 5. Restore Global Search Term
  const targetSearch = view.searchTerm ?? '';
  setGlobalFilter(targetSearch);

  // 6. PERFORMANCE OPTIMIZATION: Apply Column Sizing Last
  // This avoids "Layout Thrashing" by ensuring CSS style writes happen in a single
  // batch after other React state re-renders are processed.
  if (view.columnWidths && isColumnManagerEnabled) {
    setColumnSizing(view.columnWidths);
  }
}
