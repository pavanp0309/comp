/**
 *   config/      Resolves/normalises DataTableConfig across feature boundaries.
 *   persistence/ Persists cross-feature state to browser storage.
 *   toolbar/     Assembles toolbar state from columns + filters + views + search.
 */

// config/
export {
  type ColumnManagerOptions,
  type UseDataTableFeatureFlagsOptions,
  type UseDataTableFeatureFlagsResult,
  useDataTableFeatureFlags,
} from './config/useDataTableFeatureFlags';
export { type UsePaginationConfigOptions, usePaginationConfig } from './config/usePaginationConfig';
export { usePaginationPersistence } from './persistence/usePaginationPersistence';
// persistence/
export { useSearchPersistence } from './persistence/useSearchPersistence';
// toolbar/
export { useToolbarConfigInput } from './toolbar/useToolbarConfigInput';
export { useDataTableHydration } from './useDataTableHydration';
