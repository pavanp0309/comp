import type { ColumnFiltersState } from '@tanstack/react-table';
import { useCallback, useEffect, useMemo, useTransition } from 'react';
import { clearFilterCache } from '../filterFns/smartFilterFn';
import type { ColumnFiltersSetter, FilterRule } from '../types';
import {
  DEFAULT_FILTER_DATATYPE,
  DEFAULT_FILTER_OPERATOR,
  EMPTY_ACTIVE_FILTERS,
  EMPTY_COLUMN_FILTERS,
  hasDuplicateFilter,
  hasSameFilterId,
  INTERNAL_FILTER_ID_KEY,
  toColumnFilter,
  toColumnFiltersState,
  toFilterRule,
  toMutableFilterValueRecord,
} from '../utils/columnFilterState';

export type UseActiveFiltersResult = {
  activeFilters: FilterRule[];
  addFilter: (filter: FilterRule) => void;
  removeFilter: (filterId: string) => void;
  updateFilter: (filterId: string, updates: Partial<FilterRule>) => void;
  clearAllFilters: () => void;
  setActiveFilters: (filters: FilterRule[]) => void;
  isPending: boolean;
};

export function useActiveFilters(
  columnFilters: ColumnFiltersState,
  setColumnFilters: ColumnFiltersSetter
): UseActiveFiltersResult {
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    clearFilterCache();
  }, []);

  const activeFilters = useMemo((): FilterRule[] => {
    if (columnFilters.length === 0) {
      return EMPTY_ACTIVE_FILTERS;
    }
    return columnFilters.map(toFilterRule);
  }, [columnFilters]);

  const addFilter = useCallback(
    (filter: FilterRule) => {
      setColumnFilters((prev) => {
        const newFilter = toColumnFilter(filter);
        if (hasDuplicateFilter(prev, newFilter)) {
          return prev;
        }

        return [...prev, newFilter];
      });
    },
    [setColumnFilters]
  );

  const removeFilter = useCallback(
    (filterId: string) => {
      setColumnFilters((prev) =>
        prev.filter((columnFilter, index) => !hasSameFilterId(columnFilter, index, filterId))
      );
    },
    [setColumnFilters]
  );

  const updateFilter = useCallback(
    (filterId: string, updates: Partial<FilterRule>) => {
      startTransition(() => {
        setColumnFilters((prev) =>
          prev.map((columnFilter, index) => {
            if (!hasSameFilterId(columnFilter, index, filterId)) {
              return columnFilter;
            }

            const currentValue = toMutableFilterValueRecord(columnFilter.value);
            return {
              ...columnFilter,
              value: {
                ...currentValue,
                [INTERNAL_FILTER_ID_KEY]: filterId,
                operator: updates.operator ?? currentValue.operator ?? DEFAULT_FILTER_OPERATOR,
                value: updates.value !== undefined ? updates.value : currentValue.value,
                dataType: updates.dataType ?? currentValue.dataType ?? DEFAULT_FILTER_DATATYPE,
                isEnabled: updates.isEnabled ?? currentValue.isEnabled ?? true,
              },
            };
          })
        );
      });
    },
    [setColumnFilters]
  );

  const clearAllFilters = useCallback(() => {
    startTransition(() => {
      setColumnFilters(EMPTY_COLUMN_FILTERS);
    });
  }, [setColumnFilters]);

  const setActiveFilters = useCallback(
    (filters: FilterRule[]) => {
      setColumnFilters(toColumnFiltersState(filters));
    },
    [setColumnFilters]
  );

  return {
    activeFilters,
    addFilter,
    removeFilter,
    updateFilter,
    clearAllFilters,
    setActiveFilters,
    isPending,
  };
}
