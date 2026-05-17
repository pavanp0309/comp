import type { ColumnFiltersState, SortingState, Updater } from '@tanstack/react-table';
import { useEffect, useMemo, useRef } from 'react';
import {
  EMPTY_COLUMN_FILTERS,
  toColumnFiltersState,
} from '@/modules/data-table/features/filters/utils/columnFilterState';
import type { View } from '@/modules/data-table/features/views/types';
import { EMPTY_SORTING, getViewKey } from '@/modules/data-table/utils/viewStateUtils';

export interface UseViewStateSyncOptions {
  currentView: View | null;
  viewsReady: boolean;
  globalFilter: string;
  sorting: SortingState;
  columnFilters: ColumnFiltersState;
  setGlobalFilter: (updater: Updater<string>) => void;
  clearCurrentView: () => void;
}

export interface UseViewStateSyncReturn {
  isViewSwitching: boolean;
}
type FilterValueWithMeta = {
  operator?: unknown;
  dataType?: unknown;
  isEnabled?: unknown;
  value?: unknown;
};

function isObjectRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function shallowEqualValue(leftValue: unknown, rightValue: unknown): boolean {
  if (leftValue === rightValue) return true;
  if (Array.isArray(leftValue) && Array.isArray(rightValue)) {
    if (leftValue.length !== rightValue.length) return false;
    for (let i = 0; i < leftValue.length; i += 1) {
      if (leftValue[i] !== rightValue[i]) return false;
    }
    return true;
  }
  return String(leftValue) === String(rightValue);
}

function areFilterValuesEqual(leftValue: unknown, rightValue: unknown): boolean {
  if (leftValue === rightValue) return true;
  if (!leftValue || !rightValue) return leftValue === rightValue;

  if (!isObjectRecord(leftValue) || !isObjectRecord(rightValue)) return leftValue === rightValue;

  const leftHasOperator = 'operator' in leftValue;
  const rightHasOperator = 'operator' in rightValue;
  if (leftHasOperator || rightHasOperator) {
    const left = leftValue as FilterValueWithMeta;
    const right = rightValue as FilterValueWithMeta;
    if (left.operator !== right.operator) return false;
    if (left.dataType !== right.dataType) return false;
    if ((left.isEnabled ?? true) !== (right.isEnabled ?? true)) return false;
    return shallowEqualValue(left.value, right.value);
  }

  return shallowEqualValue(leftValue, rightValue);
}

function areSortingEqual(left: SortingState, right: SortingState): boolean {
  if (left.length !== right.length) return false;
  for (let i = 0; i < left.length; i += 1) {
    const leftEntry = left[i];
    const rightEntry = right[i];
    if (!leftEntry || !rightEntry) return false;
    if (leftEntry.id !== rightEntry.id || leftEntry.desc !== rightEntry.desc) return false;
  }
  return true;
}

function areColumnFiltersEqual(left: ColumnFiltersState, right: ColumnFiltersState): boolean {
  if (left.length !== right.length) return false;
  for (let i = 0; i < left.length; i += 1) {
    const leftEntry = left[i];
    const rightEntry = right[i];
    if (!leftEntry || !rightEntry) return false;
    if (leftEntry.id !== rightEntry.id) return false;
    if (!areFilterValuesEqual(leftEntry.value, rightEntry.value)) return false;
  }
  return true;
}

function isCurrentViewMatched(params: {
  globalFilter: string;
  viewSearch: string;
  sorting: SortingState;
  viewSorting: SortingState;
  columnFilters: ColumnFiltersState;
  viewFilters: ColumnFiltersState;
}): boolean {
  const { globalFilter, viewSearch, sorting, viewSorting, columnFilters, viewFilters } = params;
  return (
    globalFilter === viewSearch &&
    areSortingEqual(sorting, viewSorting) &&
    areColumnFiltersEqual(columnFilters, viewFilters)
  );
}

export function useViewStateSync({
  currentView,
  viewsReady,
  globalFilter,
  sorting,
  columnFilters,
  setGlobalFilter,
  clearCurrentView,
}: UseViewStateSyncOptions): UseViewStateSyncReturn {
  const lastViewIdRef = useRef(currentView?.id);
  const isViewSwitching = lastViewIdRef.current !== currentView?.id;

  useEffect(() => {
    lastViewIdRef.current = currentView?.id;
  }, [currentView?.id]);

  // Ensure search term from current view is reflected in the search box/state
  // Only sync when the view changes (so user edits aren't overwritten).
  const lastSyncedViewKeyRef = useRef<string | null>(null);
  useEffect(() => {
    if (!currentView || !viewsReady) {
      lastSyncedViewKeyRef.current = null;
      return;
    }
    const viewKey = getViewKey(currentView);
    if (lastSyncedViewKeyRef.current === viewKey) return;
    lastSyncedViewKeyRef.current = viewKey;
    const targetSearch = currentView.searchTerm ?? '';
    if (globalFilter !== targetSearch) {
      setGlobalFilter(targetSearch);
    }
  }, [currentView, viewsReady, globalFilter, setGlobalFilter]);

  // If user changes search/sort/filters away from the active view, clear the view selection
  const hasMatchedCurrentViewRef = useRef(false);
  // biome-ignore lint/correctness/useExhaustiveDependencies: optional chaining deps are valid — reset ref when view identity changes
  useEffect(() => {
    hasMatchedCurrentViewRef.current = false;
  }, [currentView?.id, currentView?.updatedAt]);

  const viewFilters = useMemo(() => {
    if (!currentView?.filters || currentView.filters.length === 0) {
      return EMPTY_COLUMN_FILTERS;
    }
    return toColumnFiltersState(currentView.filters);
  }, [currentView?.filters]);

  useEffect(() => {
    if (!currentView) return;
    if (isViewSwitching) return;

    const viewSearch = currentView.searchTerm ?? '';
    const viewSorting = currentView.sorting ?? EMPTY_SORTING;

    const isMatch = isCurrentViewMatched({
      globalFilter,
      viewSearch,
      sorting,
      viewSorting,
      columnFilters,
      viewFilters,
    });

    if (!hasMatchedCurrentViewRef.current) {
      if (isMatch) {
        hasMatchedCurrentViewRef.current = true;
      }
      return;
    }

    if (!isMatch) {
      clearCurrentView();
    }
  }, [
    currentView,
    isViewSwitching,
    globalFilter,
    sorting,
    columnFilters,
    viewFilters,
    clearCurrentView,
  ]);

  return { isViewSwitching };
}
