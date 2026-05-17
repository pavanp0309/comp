/**
 * Shared Zustand store utilities used across data-table feature stores.
 */

/**
 * Returns a new record with tableId set to value, or same reference if unchanged.
 * Avoids unnecessary re-renders when the value hasn't changed.
 */
export function setTableRecordValue<T>(
  record: Record<string, T>,
  tableId: string,
  value: T
): Record<string, T> {
  if (record[tableId] === value) {
    return record;
  }

  return {
    ...record,
    [tableId]: value,
  };
}
