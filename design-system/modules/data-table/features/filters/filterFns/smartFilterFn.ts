/**
 * Smart Filter Function
 *
 * High-performance filter engine that handles multiple operators and types with caching.
 */

import type { FilterFn } from '@tanstack/react-table';
import type { FilterOperator, FilterRule } from '../types';

const stringCache = new WeakMap<object, string>();
const filterValueCache = new Map<unknown, string | Set<string>>();

/**
 * Clear the filter value cache to prevent memory leaks.
 */
export function clearFilterCache(): void {
  filterValueCache.clear();
}

const STRING_OPERATORS = new Set<FilterOperator>([
  'equals',
  'notEquals',
  'contains',
  'notContains',
  'startsWith',
  'endsWith',
  'in',
  'notIn',
]);

type RelationalComparable = string | number | bigint | boolean | Date;

function isFilterRule(value: unknown): value is FilterRule {
  return Boolean(value && typeof value === 'object' && 'operator' in value);
}

function toRelationalComparable(value: unknown): RelationalComparable | null {
  if (typeof value === 'string' || typeof value === 'number' || typeof value === 'bigint') {
    return value;
  }

  if (typeof value === 'boolean' || value instanceof Date) {
    return value;
  }

  return null;
}

function getNormalizedString(rowValue: unknown): string {
  if (rowValue === null || rowValue === undefined) return '';

  if (typeof rowValue === 'string') {
    return rowValue.trim().toLowerCase();
  }

  if (typeof rowValue === 'number' || typeof rowValue === 'boolean') {
    return String(rowValue).toLowerCase();
  }

  if (typeof rowValue === 'object') {
    const cached = stringCache.get(rowValue);
    if (cached !== undefined) {
      return cached;
    }

    const normalized = String(rowValue).trim().toLowerCase();
    stringCache.set(rowValue, normalized);
    return normalized;
  }

  return String(rowValue).trim().toLowerCase();
}

function getNormalizedFilterValue(value: unknown, operator: FilterOperator): string | Set<string> {
  if ((operator === 'in' || operator === 'notIn') && Array.isArray(value)) {
    let cached = filterValueCache.get(value);
    if (!cached) {
      cached = new Set(value.map((item) => String(item).trim().toLowerCase()));
      filterValueCache.set(value, cached);
    }

    return cached as Set<string>;
  }

  let cached = filterValueCache.get(value);
  if (cached === undefined) {
    cached = value !== null && value !== undefined ? String(value).trim().toLowerCase() : '';
    filterValueCache.set(value, cached as string);
  }

  return cached as string;
}

function compareRelational(
  operator: 'greaterThan' | 'greaterThanOrEqual' | 'lessThan' | 'lessThanOrEqual',
  rowValue: unknown,
  filterValue: unknown
): boolean {
  const left = toRelationalComparable(rowValue);
  const right = toRelationalComparable(filterValue);

  if (left === null || right === null) {
    return false;
  }

  switch (operator) {
    case 'greaterThan':
      return left > right;
    case 'greaterThanOrEqual':
      return left >= right;
    case 'lessThan':
      return left < right;
    case 'lessThanOrEqual':
      return left <= right;
  }
}

function compareBetween(rowValue: unknown, range: unknown): boolean {
  if (!Array.isArray(range) || range.length !== 2) {
    return true;
  }

  const start = toRelationalComparable(range[0]);
  const end = toRelationalComparable(range[1]);
  const current = toRelationalComparable(rowValue);

  if (start === null || end === null || current === null) {
    return false;
  }

  return current >= start && current <= end;
}

function isTrulyEmpty(value: unknown): boolean {
  return value === null || value === undefined || value === '';
}

/**
 * Custom TanStack Table filter function that understands FilterRule operators.
 */
export const smartFilterFn: FilterFn<unknown> = (row, columnId, filterValue) => {
  const rowValue = row.getValue(columnId) as unknown;

  if (!isFilterRule(filterValue)) {
    if (!filterValue) return true;

    const rowString = getNormalizedString(rowValue);
    const filterString = getNormalizedString(filterValue);
    return rowString.includes(filterString);
  }

  if (filterValue.isEnabled === false) {
    return true;
  }

  const { operator, value } = filterValue;

  // 1. EARLY EXIT FOR EMPTY CHECKS
  const rowIsEmpty = isTrulyEmpty(rowValue);
  if (operator === 'isEmpty') return rowIsEmpty;
  if (operator === 'isNotEmpty') return !rowIsEmpty;

  // 2. NULL GUARD FOR RELATIONAL OPERATORS
  // If the row is empty but we're trying to do string/number math, it's a fail.
  if (rowIsEmpty) {
    return false;
  }

  if (STRING_OPERATORS.has(operator)) {
    const rowString = getNormalizedString(rowValue);
    const normalizedFilterValue = getNormalizedFilterValue(value, operator);

    switch (operator) {
      case 'equals':
        return rowString === normalizedFilterValue;
      case 'notEquals':
        return rowString !== normalizedFilterValue;
      case 'contains':
        return rowString.includes(normalizedFilterValue as string);
      case 'notContains':
        return !rowString.includes(normalizedFilterValue as string);
      case 'startsWith':
        return rowString.startsWith(normalizedFilterValue as string);
      case 'endsWith':
        return rowString.endsWith(normalizedFilterValue as string);
      case 'in':
        return normalizedFilterValue instanceof Set
          ? normalizedFilterValue.has(rowString)
          : rowString === normalizedFilterValue;
      case 'notIn':
        return normalizedFilterValue instanceof Set
          ? !normalizedFilterValue.has(rowString)
          : rowString !== normalizedFilterValue;
    }
  }

  switch (operator) {
    case 'greaterThan':
    case 'greaterThanOrEqual':
    case 'lessThan':
    case 'lessThanOrEqual':
      return compareRelational(operator, rowValue, value);
    case 'between':
      return compareBetween(rowValue, value);
    default:
      return true;
  }
};
