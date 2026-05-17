import type { EditorConfig } from '../features/editing/types';
import type { FilterRule } from '../features/filters/types';

export interface ColumnSchema {
  key: string;
  label: string;
  type:
    | 'string'
    | 'number'
    | 'boolean'
    | 'date'
    | 'badge'
    | 'color'
    | 'image'
    | 'currency'
    | 'percentage'
    | 'filesize';
  sortable?: boolean;
  filterable?: boolean;
  visible?: boolean;
  width?: number | string;
  options?: ColumnRenderOptions;
  edit?: EditorConfig;
  hidden?: boolean;
  align?: 'left' | 'center' | 'right';
  /**
   * When set, the cell value renders as an anchor navigating to this route.
   * Supports `{fieldName}` placeholders resolved from the row, e.g. `/products/{id}`.
   */
  route?: string;
}

export interface ColumnRenderOptions {
  badgeStyles?: Record<string, { label: string; className: string }>;
  badges?: Record<string, 'success' | 'error' | 'warning' | 'info' | 'secondary' | 'default'>;
  uppercase?: boolean;

  colors?: Record<string, string>;
  showLabel?: boolean;

  decimals?: number;
  prefix?: string;
  suffix?: string;

  format?: 'short' | 'long' | 'relative' | 'datetime' | 'custom';
  customFormat?: string;

  size?: 'sm' | 'md' | 'lg';
  fallbackImage?: string;
  fallbackText?: string;

  className?: string;
  formatter?: (value: string) => string;
  truncate?: boolean;
  lineClamp?: number;
  tooltip?: boolean;

  icon?: string;
  icons?: Record<string, string | { icon: string; className?: string; label?: string }>;
  showText?: boolean;
  iconSize?: number;
  iconClassName?: string;
}

export interface TableDataResponse<T = unknown> {
  data: T[];
  columns: ColumnSchema[];
  total?: number;
  meta?: {
    page?: number;
    pageSize?: number;
    filters?: FilterRule[];
    [key: string]: unknown;
  };
}
