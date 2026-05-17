/**
 * DataTableEngine
 *
 * Adapter layer between DataTable's prepared state and TanStack table instance.
 *
 * Responsibilities:
 * - Instantiates the TanStack table through `useTableInstance`
 * - Guards pagination when filters reduce the available page count
 */

import type { Table } from '@tanstack/react-table';
import type { ReactNode } from 'react';
import { useEffect } from 'react';
import { useTableInstance } from '@/modules/data-table/table/useTableInstance';
import type { DataTableState } from '@/modules/data-table/types';

export type DataTableEngineProps<TData> = {
  state: DataTableState<TData>;
  children: (args: { table: Table<TData> }) => ReactNode;
};

export function DataTableEngine<TData>({
  state,
  children,
}: DataTableEngineProps<TData>): ReactNode {
  const table = useTableInstance<TData>(state);
  const { setPagination, pagination } = state;
  const filteredRows = table.getFilteredRowModel().rows.length;
  const pageCount = Math.max(1, Math.ceil(filteredRows / pagination.pageSize));
  const maxPageIndex = pageCount - 1;

  // Keep pageIndex valid after filtering/page-size changes.
  useEffect(() => {
    if (pagination.pageIndex > maxPageIndex) {
      setPagination((prev) => ({ ...prev, pageIndex: maxPageIndex }));
    }
  }, [pagination.pageIndex, maxPageIndex, setPagination]);

  return children({ table });
}
