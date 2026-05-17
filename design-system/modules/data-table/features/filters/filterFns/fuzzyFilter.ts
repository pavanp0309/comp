/**
 * Fuzzy Filter using TanStack match-sorter-utils
 *
 * Framework-agnostic fuzzy filtering for global search.
 */

import type { FilterFn } from '@tanstack/react-table';

type SearchableRecord = Record<string, unknown>;

/**
 * Cache for normalized object values.
 * WeakMap ensures automatic garbage collection.
 */
const normalizationCache = new WeakMap<object, string>();
const searchableTextCache = new WeakMap<object, string>();

function isRecord(value: unknown): value is SearchableRecord {
  return value !== null && typeof value === 'object';
}

/**
 * Normalize a cell value for matching.
 */
function normalizeCellValue(cellValue: unknown): string {
  if (cellValue == null) return '';

  if (typeof cellValue === 'string') return cellValue;
  if (typeof cellValue === 'number' || typeof cellValue === 'boolean') return String(cellValue);

  if (!isRecord(cellValue)) {
    return String(cellValue);
  }

  const cached = normalizationCache.get(cellValue);
  if (cached !== undefined) return cached;

  let result = '';

  if (Array.isArray(cellValue)) {
    result = cellValue.map(normalizeCellValue).join(' ');
  } else if ('props' in cellValue && isRecord(cellValue.props) && 'children' in cellValue.props) {
    result = normalizeCellValue(cellValue.props.children);
  } else {
    result = Object.values(cellValue)
      .filter((value) => typeof value !== 'object' || value === null)
      .map(String)
      .join(' ');
  }

  normalizationCache.set(cellValue, result);
  return result;
}

/**
 * Build searchable text from row data.
 */
function buildSearchableText(rowData: SearchableRecord, searchableKeys?: string[]): string {
  const parts: string[] = [];
  const keysToSearch = searchableKeys || Object.keys(rowData);

  for (const key of keysToSearch) {
    if (!Object.hasOwn(rowData, key)) continue;

    const value = rowData[key];
    if (value === null || value === undefined) continue;

    if (typeof value === 'string') {
      parts.push(value.toLowerCase());
      continue;
    }

    if (typeof value === 'number' || typeof value === 'boolean') {
      parts.push(String(value));
      continue;
    }

    if (typeof value === 'object') {
      parts.push(normalizeCellValue(value).toLowerCase());
    }
  }

  return parts.join(' ');
}

function toSearchTerms(value: unknown): string[] {
  const searchTerm = String(value).toLowerCase().trim();
  return searchTerm ? searchTerm.split(/\s+/) : [];
}

function containsAllTerms(searchableText: string, searchTerms: string[]): boolean {
  for (let i = 0; i < searchTerms.length; i++) {
    const term = searchTerms[i];
    if (term && !searchableText.includes(term)) {
      return false;
    }
  }

  return true;
}

function resolveSearchableText(
  cache: WeakMap<object, string>,
  rowData: unknown,
  searchableColumnIds?: string[]
): string {
  if (!isRecord(rowData)) {
    return '';
  }

  const cached = cache.get(rowData);
  if (cached !== undefined) {
    return cached;
  }

  const searchableText = buildSearchableText(rowData, searchableColumnIds);
  cache.set(rowData, searchableText);
  return searchableText;
}

/**
 * Multi-column fuzzy filter for global search.
 */
export const fuzzyFilter: FilterFn<unknown> = (row, _columnId, value, _addMeta) => {
  if (!value) return true;

  const searchTerms = toSearchTerms(value);
  if (searchTerms.length === 0) return true;

  const searchableText = resolveSearchableText(searchableTextCache, row.original);
  return containsAllTerms(searchableText, searchTerms);
};

/**
 * Create a fuzzy filter restricted to provided column IDs.
 */
export function createFuzzyFilter(searchableColumnIds: string[]): FilterFn<unknown> {
  const instanceCache = new WeakMap<object, string>();

  return (row, _columnId, value, _addMeta) => {
    if (!value) return true;

    const searchTerms = toSearchTerms(value);
    if (searchTerms.length === 0) return true;

    const searchableText = resolveSearchableText(instanceCache, row.original, searchableColumnIds);
    return containsAllTerms(searchableText, searchTerms);
  };
}
