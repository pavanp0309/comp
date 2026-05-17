/**
 * Debug utility to clear all DataTable-related localStorage entries
 * Useful when testing persistence or debugging corrupted state
 */
export function clearDataTableStorage(): void {
  const keys = [
    'data-table-columns',
    'data-table-filters',
    'data-table-views',
    'data-table-pagination',
  ];

  console.group('🧹 Clearing DataTable Storage');
  keys.forEach((key) => {
    const hadValue = localStorage.getItem(key) !== null;
    localStorage.removeItem(key);
    console.log(`${hadValue ? '✅' : '⏭️ '} ${key}`);
  });
  console.groupEnd();
  console.log('💾 Storage cleared. Reload page to see changes.');
}

/**
 * Debug utility to inspect current DataTable localStorage state
 */
export function inspectDataTableStorage(): void {
  const keys = [
    'data-table-columns',
    'data-table-filters',
    'data-table-views',
    'data-table-pagination',
  ];

  console.group('🔍 DataTable Storage Inspection');
  keys.forEach((key) => {
    const value = localStorage.getItem(key);
    if (value === null) {
      console.log(`⚪ ${key}: (not set)`);
    } else {
      try {
        const parsed = JSON.parse(value);
        console.log(`✅ ${key}:`, parsed);
      } catch {
        console.warn(`⚠️  ${key}: (corrupted - not valid JSON)`, value);
      }
    }
  });
  console.groupEnd();
}

/**
 * Load debug utilities into browser console (dev mode only)
 */
export function loadDebugUtils(): void {
  if (typeof window !== 'undefined') {
    (window as Window & typeof globalThis).clearDataTableStorage = clearDataTableStorage;
    (window as Window & typeof globalThis).inspectDataTableStorage = inspectDataTableStorage;
  }
}
