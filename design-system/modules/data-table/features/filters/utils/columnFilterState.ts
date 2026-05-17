import type { ColumnFiltersState } from '@tanstack/react-table';
import type { FilterOperator, FilterRule } from '../types';

export type ColumnFilterEntry = ColumnFiltersState[number];

export type FilterValueRecord = {
  operator?: FilterOperator;
  value?: unknown;
  dataType?: FilterRule['dataType'];
  isEnabled?: boolean;
  __filterId?: string;
};

export type PersistableFilterRule = FilterRule | Omit<FilterRule, 'id' | 'isEnabled'>;

export const EMPTY_COLUMN_FILTERS: ColumnFiltersState = [];
export const EMPTY_ACTIVE_FILTERS: FilterRule[] = [];

export const INTERNAL_FILTER_ID_KEY = '__filterId' as const;
export const DEFAULT_FILTER_OPERATOR: FilterOperator = 'contains';
export const DEFAULT_FILTER_DATATYPE: FilterRule['dataType'] = 'string';
let filterIdCounter = 0;

function createFilterId(columnId: string): string {
  filterIdCounter += 1;
  return `filter-${columnId}-${Date.now().toString(36)}-${filterIdCounter.toString(36)}`;
}

// Content-based hash avoids unstable index-based IDs when filter order changes.
function hashFilterValue(value: unknown): string {
  if (value === null || value === undefined) return 'null';
  if (typeof value === 'string') return value.substring(0, 8);
  if (typeof value === 'number' || typeof value === 'boolean') return String(value);

  try {
    const str = JSON.stringify(value);
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      const char = str.charCodeAt(i);
      hash = (hash << 5) - hash + char;
      hash &= hash;
    }
    return Math.abs(hash).toString(36);
  } catch {
    return 'obj';
  }
}

function buildFilterSignature(filterId: string, value: unknown): string {
  if (!value || typeof value !== 'object' || !('operator' in value)) {
    return `${filterId}:${DEFAULT_FILTER_OPERATOR}:${hashFilterValue(value)}`;
  }

  const filterValue = value as FilterValueRecord;
  const operator = filterValue.operator ?? DEFAULT_FILTER_OPERATOR;
  const dataType = filterValue.dataType ?? DEFAULT_FILTER_DATATYPE;
  const valueHash = hashFilterValue(filterValue.value);
  return `${filterId}:${operator}:${dataType}:${valueHash}`;
}

function getInternalFilterId(value: unknown): string | null {
  if (
    value &&
    typeof value === 'object' &&
    INTERNAL_FILTER_ID_KEY in value &&
    typeof (value as FilterValueRecord)[INTERNAL_FILTER_ID_KEY] === 'string'
  ) {
    return (value as FilterValueRecord)[INTERNAL_FILTER_ID_KEY] as string;
  }

  return null;
}

function getFilterIdFromColumnFilter(filter: ColumnFilterEntry, index: number): string {
  const internalFilterId = getInternalFilterId(filter.value);
  if (internalFilterId) {
    return internalFilterId;
  }

  const signature = buildFilterSignature(filter.id, filter.value);
  return `legacy-${signature}-${index}`;
}

function hasFilterOperator(value: unknown): value is FilterValueRecord {
  return Boolean(value && typeof value === 'object' && 'operator' in value);
}

export function toMutableFilterValueRecord(value: unknown): FilterValueRecord {
  if (value && typeof value === 'object') {
    return value as FilterValueRecord;
  }

  return {
    operator: DEFAULT_FILTER_OPERATOR,
    value,
    dataType: DEFAULT_FILTER_DATATYPE,
    isEnabled: true,
  };
}

export function toFilterRule(columnFilter: ColumnFilterEntry, index: number): FilterRule {
  const { id: columnId, value } = columnFilter;
  const filterId = getFilterIdFromColumnFilter(columnFilter, index);
  const metadata = hasFilterOperator(value) ? value : null;

  return {
    id: filterId,
    columnId,
    operator: metadata?.operator ?? DEFAULT_FILTER_OPERATOR,
    value: metadata ? metadata.value : value,
    dataType: metadata?.dataType ?? DEFAULT_FILTER_DATATYPE,
    isEnabled: metadata?.isEnabled ?? true,
  };
}

function toColumnFilterValue(filter: PersistableFilterRule, internalFilterId: string) {
  return {
    [INTERNAL_FILTER_ID_KEY]: internalFilterId,
    operator: filter.operator,
    value: filter.value,
    dataType: filter.dataType,
    isEnabled: 'isEnabled' in filter ? (filter.isEnabled ?? true) : true,
  };
}

export function toColumnFilter(filter: PersistableFilterRule): ColumnFilterEntry {
  const internalFilterId =
    'id' in filter && typeof filter.id === 'string' && filter.id.length > 0
      ? filter.id
      : createFilterId(filter.columnId);

  return {
    id: filter.columnId,
    value: toColumnFilterValue(filter, internalFilterId),
  };
}

export function toColumnFiltersState(filters: PersistableFilterRule[]): ColumnFiltersState {
  if (filters.length === 0) {
    return EMPTY_COLUMN_FILTERS;
  }

  return filters.map(toColumnFilter);
}

export function hasSameFilterId(
  columnFilter: ColumnFilterEntry,
  index: number,
  filterId: string
): boolean {
  return getFilterIdFromColumnFilter(columnFilter, index) === filterId;
}

export function hasDuplicateFilter(
  previousFilters: ColumnFiltersState,
  nextFilter: ColumnFilterEntry
): boolean {
  if (previousFilters.length === 0) {
    return false;
  }

  const nextSignature = buildFilterSignature(nextFilter.id, nextFilter.value);
  return previousFilters.some(
    (entry) => buildFilterSignature(entry.id, entry.value) === nextSignature
  );
}
