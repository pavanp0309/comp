import type { ReactElement } from 'react';
import { useDataTableHydration } from '@/modules/data-table/hooks';
import { DataTableEngine, DataTableRuntimeProvider } from '@/modules/data-table/runtime';
import type { DataTableProps } from '@/modules/data-table/types';
import { DataTableShell } from './DataTableShell';

const CLIENT_READY_PLACEHOLDER_CLASS = 'data-table';

export function DataTable<TData>(props: DataTableProps<TData>): ReactElement {
  const isHydrationReady = useDataTableHydration();

  if (!isHydrationReady) {
    return <div className={CLIENT_READY_PLACEHOLDER_CLASS} aria-busy="true" />;
  }

  return (
    // 1) Build all table-related state and feature wiring(filters, views, columns etc..).
    <DataTableRuntimeProvider {...props}>
      {(state) => (
        // 2) Create TanStack table instance from provider state.
        <DataTableEngine state={state}>
          {({ table }) => (
            // 3) Render toolbar/content/modals from a fully prepared state object.
            <DataTableShell {...state} table={table} />
          )}
        </DataTableEngine>
      )}
    </DataTableRuntimeProvider>
  );
}
