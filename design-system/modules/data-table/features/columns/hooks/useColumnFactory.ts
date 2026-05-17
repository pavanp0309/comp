import type { CellContext, ColumnDef } from '@tanstack/react-table';
import { useMemo } from 'react';
import { generateColumnsFromMetadata } from '@/modules/data-table/columns/generateFromSchema';
import type { ColumnSchema } from '@/modules/data-table/columns/metadata';

const EMPTY_RENDERERS: Record<
  string,
  (value: unknown, row: unknown, index: number) => React.ReactNode
> = {};

export interface ColumnSetupOptions<TData> {
  /** User-provided columns */
  initialColumns?: ColumnDef<TData, unknown>[];
  /** Column metadata from API response */
  columnSchema?: ColumnSchema[] | null;
  /** Custom cell renderers by column key */
  customRenderers?: Record<string, (value: unknown, row: TData, index: number) => React.ReactNode>;
}

export function useColumnFactory<TData>({
  initialColumns,
  columnSchema,
  customRenderers,
}: ColumnSetupOptions<TData>): ColumnDef<TData, unknown>[] {
  return useMemo(() => {
    // If the developer provided 'initialColumns' in the prop, they are taking full control.
    if (initialColumns && initialColumns.length > 0) {
      return initialColumns;
    }

    // We generate "Raw" columns based on the backend schema if it exists.
    // If not, we start with an empty array and let the custom renderers fill it.
    const baseColumns =
      columnSchema && columnSchema.length > 0
        ? generateColumnsFromMetadata<TData>(columnSchema)
        : [];

    const getColumnKey = (column: ColumnDef<TData, unknown>): string | undefined => {
      const key = 'accessorKey' in column ? column.accessorKey : column.id;
      return typeof key === 'string' && key.length > 0 ? key : undefined;
    };

    // Standardize the customRenderers input for easier lookup.
    const resolvedCustomRenderers =
      (customRenderers as Record<
        string,
        (value: unknown, row: TData, index: number) => React.ReactNode
      > | null) ?? EMPTY_RENDERERS;
    const rendererEntries = Object.entries(resolvedCustomRenderers);

    // If no custom renderers were provided, we can return the raw columns immediately.
    if (rendererEntries.length === 0) {
      return baseColumns;
    }

    // We loop through each auto-generated column and check if the developer
    // provided a custom renderer for it. If so, we inject it into the 'cell' property.
    const columnsWithOverrides = baseColumns.map((col) => {
      const key = getColumnKey(col);
      if (!key || typeof key !== 'string') {
        return col;
      }

      const renderer = resolvedCustomRenderers[key];
      if (!renderer) {
        return col;
      }

      return {
        ...col,
        cell: ({ getValue, row }: CellContext<TData, unknown>) => {
          // It takes the raw value from the row and pipes it through the custom renderer.
          const value = getValue();
          return renderer(value, row.original, row.index);
        },
      };
    });

    // Keep track of which columns already exist in the backend schema.
    const existingKeys = new Set(
      baseColumns
        .map((col) => getColumnKey(col))
        .filter((key): key is string => typeof key === 'string' && key.length > 0)
    );

    // If a custom renderer exists for a key that DOESN'T exist in the backend schema, append new created column

    const virtualColumns: ColumnDef<TData, unknown>[] = rendererEntries
      .filter(([key]) => !existingKeys.has(key))
      .map(([key, renderer]) => ({
        id: key,
        header: key.charAt(0).toUpperCase() + key.slice(1), // Auto-capitalize the header name
        cell: ({ row }: CellContext<TData, unknown>) => {
          return renderer(undefined, row.original, row.index);
        },
      }));

    return [...columnsWithOverrides, ...virtualColumns];
  }, [initialColumns, columnSchema, customRenderers]);
}
