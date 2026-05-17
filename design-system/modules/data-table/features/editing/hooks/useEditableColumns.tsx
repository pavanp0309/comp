import type { ColumnDef } from '@tanstack/react-table';
import { useMemo } from 'react';
import { EditableCell } from '@/modules/data-table/features/editing/components/EditableCell';
import type { EditableCellConfig } from '../types';

/**
 * Hook to wrap column cells with EditableCell when editing is enabled
 *
 * Modular architecture - uses new EditableCell component with separation of concerns
 */
export function useEditableColumns<TData>(
  columns: ColumnDef<TData, unknown>[],
  editingConfig: EditableCellConfig<TData> | null,
  isEditingEnabled: boolean
): ColumnDef<TData, unknown>[] {
  return useMemo(() => {
    if (!isEditingEnabled || !editingConfig) {
      return columns;
    }

    const hasEditableColumns = columns.some((col) => {
      const columnMeta = (col.meta ?? {}) as { editable?: boolean };
      return Boolean(columnMeta.editable);
    });

    if (!hasEditableColumns) {
      return columns;
    }

    return columns.map((col) => {
      const columnMeta = (col.meta ?? {}) as { editable?: boolean };

      // Skip if column is not editable
      if (!columnMeta?.editable) {
        return col;
      }

      // Wrap with modular EditableCell component
      return {
        ...col,
        cell: (props) => <EditableCell cell={props.cell} config={editingConfig} />,
      };
    });
  }, [columns, editingConfig, isEditingEnabled]);
}
