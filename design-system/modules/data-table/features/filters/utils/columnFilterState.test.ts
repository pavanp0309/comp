import { describe, expect, it } from 'vitest';
import type { FilterRule } from '../types';
import {
  EMPTY_COLUMN_FILTERS,
  hasDuplicateFilter,
  hasSameFilterId,
  toColumnFilter,
  toColumnFiltersState,
  toFilterRule,
} from './columnFilterState';

const baseFilter: FilterRule = {
  id: 'status-filter',
  columnId: 'status',
  operator: 'equals',
  value: 'active',
  dataType: 'enum',
  isEnabled: true,
};

describe('columnFilterState', () => {
  it('round-trips filter rules through TanStack column filter state', () => {
    const columnFilter = toColumnFilter(baseFilter);
    const filterRule = toFilterRule(columnFilter, 0);

    expect(columnFilter).toEqual({
      id: 'status',
      value: {
        __filterId: 'status-filter',
        operator: 'equals',
        value: 'active',
        dataType: 'enum',
        isEnabled: true,
      },
    });
    expect(filterRule).toEqual(baseFilter);
  });

  it('handles saved presets that do not include runtime ids', () => {
    const columnFilters = toColumnFiltersState([
      {
        columnId: 'createdAt',
        operator: 'greaterThan',
        value: '2026-01-01',
        dataType: 'date',
      },
    ]);

    const columnFilter = columnFilters[0];
    expect(columnFilters).toHaveLength(1);
    expect(columnFilter?.id).toBe('createdAt');
    expect(columnFilter ? toFilterRule(columnFilter, 0) : null).toMatchObject({
      columnId: 'createdAt',
      operator: 'greaterThan',
      value: '2026-01-01',
      dataType: 'date',
      isEnabled: true,
    });
  });

  it('keeps empty filter arrays referentially stable', () => {
    expect(toColumnFiltersState([])).toBe(EMPTY_COLUMN_FILTERS);
  });

  it('compares filters by stable runtime id and content signature', () => {
    const columnFilter = toColumnFilter(baseFilter);

    expect(hasSameFilterId(columnFilter, 0, 'status-filter')).toBe(true);
    expect(hasDuplicateFilter([columnFilter], toColumnFilter(baseFilter))).toBe(true);
  });
});
