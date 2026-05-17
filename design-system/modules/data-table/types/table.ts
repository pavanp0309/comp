import type { ColumnDef, SortingState } from '@tanstack/react-table';
import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import type { ButtonProps } from '@/components/core/Button';
import type { TableDataResponse } from '@/modules/data-table/columns/metadata';
import type { FilterPreset, SavedFilterPreset } from '@/modules/data-table/features/filters/types';
import type { View } from '@/modules/data-table/features/views/types';
export interface TableAction {
  label: string;
  onClick: () => void;
  variant?: ButtonProps['variant'];
  size?: ButtonProps['size'];
  icon?: LucideIcon;
  iconPosition?: 'left' | 'right';
  isDisabled?: boolean;
}

/**
 * The declarative API for DataTable.
 * Developers use this to turn complex features (like editing, views, or pagination)
 * on or off without writing underlying logic.
 */
export type DataTableConfig<TData = unknown> = {
  features?: {
    sorting?: boolean | SortingOptions;
    pagination?: boolean | PaginationOptions;
    search?: boolean | SearchOptions;
    views?: boolean | ViewsConfig;
    columnManager?: boolean | ColumnManagerConfig;
    filterManager?: boolean | FilterManagerConfig;
  };
  layout?: {
    density?: 'compact' | 'comfortable' | 'spacious' | (string & {});
    striped?: boolean;
    bordered?: boolean;
    hoverable?: boolean;
    fullWidth?: boolean;
  };
  behavior?: {
    loading?: boolean;
    loadingRows?: number;
    emptyState?: EmptyStateConfig;
    onRowClick?: (row: TData) => void;
  };
};

export interface SortingOptions {
  defaultSorting?: SortingState;
}

export interface PaginationOptions {
  pageSize?: number;
  pageSizeOptions?: number[];
}

export interface SearchOptions {
  placeholder?: string;
  debounce?: number;
}

export interface ViewsConfig {
  initialViews?: View[];
  activeViewId?: string;
  onViewSave?: (view: View, tableId: string) => Promise<View | undefined>;
  onViewUpdate?: (viewId: string, updates: Partial<View>, tableId: string) => Promise<void>;
  onViewDelete?: (viewId: string, tableId: string) => Promise<void>;
  onViewLoad?: (tableId: string) => Promise<View[]>;
}

export interface ColumnManagerConfig {
  title?: string;
  excludeColumnIds?: string[];
  enableReordering?: boolean;
  enableVisibilityToggle?: boolean;
  enableReset?: boolean;
}

export interface FilterManagerConfig {
  excludeColumnIds?: string[];
  enableQuickFilters?: boolean;
  filterPresets?: FilterPreset[] | SavedFilterPreset[];
}

export interface EditingConfig<TData = unknown> {
  // API callbacks (standardized payload shape)
  onSave: (params: EditingUpdatePayload<TData>) => Promise<void>;
  onError?: (error: Error) => void;
  onCancel?: (data: EditingCancelPayload<TData>) => void;

  // Behavior
  highlightChanged?: boolean;
}

export interface EditingRowRef<TData> {
  original: TData;
  index: number;
}

export interface EditingUpdatePayload<TData> {
  row: EditingRowRef<TData>;
  tableId: string;
  columnId: string;
  oldValue: unknown;
  newValue: unknown;
}

export interface EditingCancelPayload<TData> {
  row: TData;
  columnId: string;
  value: unknown;
}

export interface EmptyStateConfig {
  icon?: ReactNode;
  title?: string;
  description?: string;
  action?: ReactNode;
}

/**
 * Custom cell renderer function type
 * Note: value is `unknown` because cell value types vary by column
 */
export type CustomCellRenderer<TData = unknown> = (
  value: unknown,
  row: TData,
  rowIndex: number
) => ReactNode;

export type DataTableInputData<TData> = TData[] | TableDataResponse<TData>;

/**
 * DataTable Props
 */
export interface DataTableProps<TData> {
  data: DataTableInputData<TData>;
  columns?: ColumnDef<TData, unknown>[];
  config?: DataTableConfig<TData>;
  className?: string;

  // Table identifier for persistence (required for column manager, views, etc.)
  tableId?: string;

  // Optional header section
  title?: string;
  description?: string;
  actions?: TableAction[];
  headerActions?: ReactNode;

  // Row identification - Custom row ID function (matches TanStack Table's signature)
  getRowId?: (originalRow: TData, index: number, parent?: TData) => string;

  // Custom cell renderers - Override or extend auto-generated columns
  // Key: column key, Value: render function (value, row, rowIndex) => ReactNode
  customRenderers?: Record<string, CustomCellRenderer<TData>>;

  // Cell editing behavior. Columns opt into editing with `edit` in their schema.
  editing?: EditingConfig<TData>;
}
