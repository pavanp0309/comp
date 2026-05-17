import type {
  ColumnDef,
  ColumnOrderState,
  ColumnSizingState,
  Updater,
  VisibilityState,
} from '@tanstack/react-table';
import { useMemo } from 'react';
import {
  buildEffectiveColumnVisibility,
  getHiddenColumnIds,
  hasUserHiddenColumns,
} from '@/modules/data-table/utils';
import { useTableColumns } from './useTableColumns';

const EMPTY_HIDDEN_COLUMN_ID_SET = new Set<string>();

type UseColumnManagerParams<TData> = {
  tableId: string;
  baseColumns: ColumnDef<TData, unknown>[];
  isColumnManagerEnabled: boolean;
};

/**
 * Hook to manage the persistence and "Effective" state of column layouts.
 * It coordinates visibility, ordering, and sizing while enforcing code-level
 * hidden rules that the user cannot override.
 */
export type UseColumnManagerResult = {
  columnVisibility: VisibilityState;
  setColumnVisibility: (updater: Updater<VisibilityState>) => void;
  columnOrder: ColumnOrderState;
  setColumnOrder: (updater: Updater<ColumnOrderState>) => void;
  columnSizing: ColumnSizingState;
  setColumnSizing: (updater: Updater<ColumnSizingState>) => void;
  resetColumns: () => void;
  hiddenColumnIds: string[];
  effectiveColumnVisibility: VisibilityState;
  // Set of hidden IDs for high-performance lookups
  hiddenColumnIdSet: Set<string>;

  // Whether the user has currently hidden any columns that are normally visible
  hasHiddenColumns: boolean;
};

export function useColumnManager<TData>({
  tableId,
  baseColumns,
  isColumnManagerEnabled,
}: UseColumnManagerParams<TData>): UseColumnManagerResult {
  const {
    columnVisibility,
    setColumnVisibility,
    columnOrder,
    setColumnOrder,
    columnSizing,
    setColumnSizing,
    reset: resetColumns,
  } = useTableColumns(tableId, baseColumns);

  const hiddenColumnIds = useMemo(() => getHiddenColumnIds(baseColumns), [baseColumns]);

  // This ensures that even if a user tries to show a "Hard-Hidden" column, the code
  // forces it back to hidden before it hits the table engine.
  const effectiveColumnVisibility = useMemo(
    () => buildEffectiveColumnVisibility(columnVisibility, hiddenColumnIds),
    [columnVisibility, hiddenColumnIds]
  );

  // Optimized set for fast lookups in the UI
  const hiddenColumnIdSet = useMemo(
    () => (hiddenColumnIds.length > 0 ? new Set(hiddenColumnIds) : EMPTY_HIDDEN_COLUMN_ID_SET),
    [hiddenColumnIds]
  );

  // 4. UI INDICATOR: Detect if the user has customized their view by hiding columns.
  // Used to show the "Reset" button and "modified" indicators in the Toolbar.
  const hasHiddenColumns = useMemo(
    () => hasUserHiddenColumns({ isColumnManagerEnabled, columnVisibility, hiddenColumnIdSet }),
    [isColumnManagerEnabled, columnVisibility, hiddenColumnIdSet]
  );

  return {
    columnVisibility,
    setColumnVisibility,
    columnOrder,
    setColumnOrder,
    columnSizing,
    setColumnSizing,
    resetColumns,
    hiddenColumnIds,
    effectiveColumnVisibility,
    hiddenColumnIdSet,
    hasHiddenColumns,
  };
}
