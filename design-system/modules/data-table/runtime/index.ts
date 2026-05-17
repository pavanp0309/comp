/**
 * runtime/ — two-step initialization chain
 *
 * Step 1 — useDataTableRuntime (hook)
 *   Wires all feature state: sorting, filtering, pagination, columns, editing, views.
 *   Returns a normalized DataTableState. No TanStack table instance yet.
 *
 * Step 2 — DataTableEngine (component)
 *   Receives the prepared state from step 1, calls useTableInstance to create the
 *   actual TanStack Table object, guards pageIndex on filter changes, and produces
 *   the "Showing X–Y of Z" info text.
 *
 * DataTableRuntimeProvider is a thin render-prop shell around useDataTableRuntime —
 * use it when you need the hook's output as JSX children rather than a hook call.
 *
 * Rule of thumb:
 *   Adding logic that belongs before the table instance exists? → useDataTableRuntime
 *   Adding logic that needs the live table instance (rows, pagination guards)? → DataTableEngine
 */

export {
  DataTableEngine,
  type DataTableEngineProps,
} from './DataTableEngine';
export {
  DataTableRuntimeProvider,
  type DataTableRuntimeProviderProps,
  type DataTableState,
} from './DataTableRuntimeProvider';
export { type DataTableRuntimeOptions, useDataTableRuntime } from './useDataTableRuntime';
