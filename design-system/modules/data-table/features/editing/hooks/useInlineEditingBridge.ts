/**
 * useInlineEditingBridge
 *
 * Encapsulates DataTable's inline-editing bridge behavior:
 * - Maintains editable local data mirror from props
 * - Applies successful cell updates back into local rows
 * - Wraps editable columns when editing is enabled
 *
 * This hook intentionally preserves existing update resolution order:
 * rowId -> numeric rowId -> object reference -> rowIndex fallback.
 */

import type { ColumnDef } from '@tanstack/react-table';
import { useDeferredValue, useEffect, useMemo, useRef, useState } from 'react';
import type { EditableCellConfig } from '@/modules/data-table/features/editing/types';
import type { EditingConfig } from '@/modules/data-table/types/table';
import { useEditableColumns } from './useEditableColumns';

interface UseInlineEditingBridgeOptions<TData> {
  propsData: TData[];
  columns: ColumnDef<TData, unknown>[];
  editingConfig: EditingConfig<TData> | undefined;
  finalGetRowId: ((row: TData, index: number) => string) | undefined;
  tableId: string;
}
const NUMERIC_ROW_ID_REGEX = /^\d+$/;

function resolveTargetRowIndex<TData>(params: {
  prevData: TData[];
  row: TData;
  rowId?: string;
  rowIndex?: number;
  getRowId?: (row: TData, index: number) => string;
}): number {
  const { prevData, row, rowId, rowIndex, getRowId } = params;

  if (rowId && getRowId) {
    const indexByResolver = prevData.findIndex(
      (currentRow, index) => String(getRowId(currentRow, index)) === rowId
    );
    if (indexByResolver !== -1) {
      return indexByResolver;
    }
  }

  if (rowId && NUMERIC_ROW_ID_REGEX.test(rowId)) {
    const parsedIndex = Number.parseInt(rowId, 10);
    if (parsedIndex >= 0 && parsedIndex < prevData.length) {
      return parsedIndex;
    }
  }

  const indexByReference = prevData.indexOf(row);
  if (indexByReference !== -1) {
    return indexByReference;
  }

  if (typeof rowIndex === 'number' && rowIndex >= 0 && rowIndex < prevData.length) {
    return rowIndex;
  }

  return -1;
}

export function useInlineEditingBridge<TData>({
  propsData,
  columns,
  editingConfig,
  finalGetRowId,
  tableId,
}: UseInlineEditingBridgeOptions<TData>) {
  const [internalData, setInternalData] = useState<TData[]>(propsData);

  useEffect(() => {
    setInternalData(propsData);
  }, [propsData]);

  const deferredData = useDeferredValue(internalData);

  const internalDataRef = useRef(internalData);
  internalDataRef.current = internalData;

  const simpleEditingConfig = useMemo<EditableCellConfig<TData> | null>(() => {
    if (!editingConfig) return null;

    const onSaveCallback = editingConfig.onSave;
    return {
      onSave: async (updateData: {
        row: TData;
        rowId?: string;
        rowIndex?: number;
        columnId: string;
        oldValue: unknown;
        newValue: unknown;
      }) => {
        await onSaveCallback({
          row: {
            original: updateData.row,
            index: internalDataRef.current.indexOf(updateData.row),
          },
          tableId,
          columnId: updateData.columnId,
          oldValue: updateData.oldValue,
          newValue: updateData.newValue,
        });

        setInternalData((prevData) => {
          const targetIndex = resolveTargetRowIndex({
            prevData,
            row: updateData.row,
            rowId: updateData.rowId,
            rowIndex: updateData.rowIndex,
            getRowId: finalGetRowId,
          });

          if (targetIndex === -1) return prevData;

          const nextData = [...prevData];
          nextData[targetIndex] = {
            ...(nextData[targetIndex] as object),
            [updateData.columnId]: updateData.newValue,
          } as TData;
          return nextData;
        });
      },
      tableId,
      onError: editingConfig.onError,
      onCancel: editingConfig.onCancel,
      highlightChanged: editingConfig.highlightChanged ?? false,
    };
  }, [editingConfig, finalGetRowId, tableId]);

  const isEditingEnabled = Boolean(simpleEditingConfig);
  const editableColumns = useEditableColumns(columns, simpleEditingConfig, isEditingEnabled);
  const finalColumns = useMemo(
    () => (isEditingEnabled && simpleEditingConfig ? editableColumns : columns),
    [isEditingEnabled, simpleEditingConfig, editableColumns, columns]
  );

  return {
    data: internalData,
    deferredData,
    finalColumns,
  };
}
