/**
 * ColumnManager Component
 *
 * Provides a UI for managing column visibility and display order via drag-and-drop.
 * Uses react-aria GridList + useDragAndDrop for accessible drag-and-drop reordering.
 */

import type { Table } from '@tanstack/react-table';
import type { ReactElement } from 'react';
import { memo, useCallback, useMemo, useRef } from 'react';
import { GridList, GridListItem, useDragAndDrop } from 'react-aria-components';
import { SortableColumnItem, type SortableColumnItemData } from './SortableColumnItem';

const RESET_BUTTON_CLASS =
  'px-3 py-1.5 inline-flex items-center justify-center gap-1.5 rounded-md text-sm font-medium transition-colors bg-muted hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer';

interface ColumnManagerProps<TData> {
  table: Table<TData>;
  columnVisibility: Record<string, boolean>;
  columnOrder: string[];
  title?: string;
  excludeColumnIds?: string[];
  onReset: () => void;
  enableReordering?: boolean;
  enableVisibilityToggle?: boolean;
  enableReset?: boolean;
}

const EMPTY_EXCLUDE_COLUMN_IDS: string[] = [];

function getColumnLabel(column: { id: string; columnDef: { header?: unknown } }): string {
  return typeof column.columnDef.header === 'string' ? column.columnDef.header : column.id;
}

function buildReorderedColumnOrder(params: {
  allColumnIds: string[];
  reorderedIds: string[];
  excludedSet: Set<string>;
}): string[] {
  const { allColumnIds, reorderedIds, excludedSet } = params;
  let reorderedIndex = 0;

  return allColumnIds
    .map((id) => {
      if (excludedSet.has(id)) {
        return id;
      }
      return reorderedIds[reorderedIndex++];
    })
    .filter((id): id is string => id !== undefined);
}

export const ColumnManager = memo(function ColumnManager<TData>({
  table,
  columnVisibility,
  columnOrder,
  title = 'Manage Columns',
  excludeColumnIds = EMPTY_EXCLUDE_COLUMN_IDS,
  onReset,
  enableReordering = true,
  enableVisibilityToggle = true,
  enableReset = true,
}: ColumnManagerProps<TData>) {
  const tableRef = useRef(table);
  tableRef.current = table;

  const excludedSet = useMemo(() => new Set(excludeColumnIds), [excludeColumnIds]);

  // biome-ignore lint/correctness/useExhaustiveDependencies: columnVisibility triggers recompute when table visibility state changes
  const columns = useMemo((): SortableColumnItemData[] => {
    return table
      .getAllLeafColumns()
      .filter((col) => !excludedSet.has(col.id))
      .map((col) => ({
        id: col.id,
        label: getColumnLabel(col),
        visible: col.getIsVisible(),
        canHide: col.getCanHide(),
      }));
  }, [table, excludedSet, columnVisibility]);

  const columnOrderMap = useMemo(() => {
    if (!columnOrder || columnOrder.length === 0) return null;
    return new Map(columnOrder.map((id, index) => [id, index]));
  }, [columnOrder]);

  const sortedColumns = useMemo(() => {
    if (!columnOrderMap) return columns;

    return [...columns].sort((a, b) => {
      const aIndex = columnOrderMap.get(a.id) ?? -1;
      const bIndex = columnOrderMap.get(b.id) ?? -1;

      if (aIndex !== -1 && bIndex !== -1) return aIndex - bIndex;
      if (aIndex !== -1) return -1;
      if (bIndex !== -1) return 1;
      return 0;
    });
  }, [columns, columnOrderMap]);

  // Keep a ref so onReorder always sees the latest sorted order without stale closures
  const sortedColumnsRef = useRef(sortedColumns);
  sortedColumnsRef.current = sortedColumns;

  const { dragAndDropHooks } = useDragAndDrop({
    getItems: (keys) => [...keys].map((key) => ({ 'text/plain': String(key) })),
    onReorder(e) {
      const current = sortedColumnsRef.current;
      const movedKeys = [...e.keys].map(String);
      const targetKey = String(e.target.key);

      const movedItems = current.filter((col) => movedKeys.includes(col.id));
      const remaining = current.filter((col) => !movedKeys.includes(col.id));

      const targetIdx = remaining.findIndex((col) => col.id === targetKey);
      if (targetIdx === -1) return;

      const insertIdx = e.target.dropPosition === 'before' ? targetIdx : targetIdx + 1;
      remaining.splice(insertIdx, 0, ...movedItems);

      const allIds = tableRef.current.getAllLeafColumns().map((col) => col.id);
      const newOrder = buildReorderedColumnOrder({
        allColumnIds: allIds,
        reorderedIds: remaining.map((col) => col.id),
        excludedSet,
      });

      tableRef.current.setColumnOrder(newOrder);
    },
  });

  const handleToggleVisibility = useCallback((columnId: string) => {
    const column = tableRef.current.getColumn(columnId);
    if (column) {
      column.toggleVisibility();
    }
  }, []);

  return (
    <div className="flex max-h-[inherit] min-h-0 min-w-65 max-w-[320px] flex-col overflow-hidden bg-card">
      <div className="flex flex-none items-center justify-between border-b border-border px-3 py-2">
        <h3 className="text-sm font-semibold text-subtle">{title}</h3>
        {enableReset && (
          <button
            type="button"
            onClick={onReset}
            className={RESET_BUTTON_CLASS}
            aria-label="Reset columns"
          >
            <span>Reset</span>
          </button>
        )}
      </div>

      <GridList
        items={sortedColumns}
        selectionMode="none"
        dragAndDropHooks={enableReordering ? dragAndDropHooks : undefined}
        aria-label="Manage columns"
        className="min-h-0 flex-1 overflow-y-auto p-2 outline-none x1-scrollbar"
      >
        {(column) => (
          <GridListItem
            id={column.id}
            textValue={column.label}
            className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-accent transition-colors outline-none"
          >
            <SortableColumnItem
              column={column}
              onToggleVisibility={handleToggleVisibility}
              enableReordering={enableReordering}
              enableVisibilityToggle={enableVisibilityToggle}
            />
          </GridListItem>
        )}
      </GridList>
    </div>
  );
}) as <TData>(props: ColumnManagerProps<TData>) => ReactElement;
