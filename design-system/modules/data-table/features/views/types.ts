import type { ColumnPinningState, SortingState } from '@tanstack/react-table';
import type { FilterRule } from '../filters/types';

export type TableDensity = 'compact' | 'comfortable' | 'spacious';

export interface ViewListItem {
  id: string;
  name: string;
  isDefault?: boolean;
}

export interface View {
  id: string;
  name: string;
  description?: string;

  filters: FilterRule[];

  columnVisibility: Record<string, boolean>;

  columnOrder: string[];

  columnWidths?: Record<string, number>;

  columnPinning?: ColumnPinningState;

  sorting: SortingState;
  pageSize: number;

  density?: TableDensity;

  searchTerm?: string;

  isDefault?: boolean;
  tags?: string[];
  createdAt: number;
  updatedAt: number;
  createdBy?: string;
}

export interface ViewCreateData {
  name: string;
  description?: string;

  // State to capture
  filters: FilterRule[];
  columnVisibility: Record<string, boolean>;
  columnOrder: string[];
  columnWidths?: Record<string, number>;
  columnPinning?: ColumnPinningState;
  sorting: SortingState;
  pageSize: number;
  density?: TableDensity;
  searchTerm?: string;

  // Metadata
  isDefault?: boolean;
  tags?: string[];
}

/**
 * View update data
 * All fields optional for partial updates
 */
export interface ViewUpdateData {
  name?: string;
  description?: string;

  filters?: FilterRule[];
  columnVisibility?: Record<string, boolean>;
  columnOrder?: string[];
  columnWidths?: Record<string, number>;
  columnPinning?: ColumnPinningState;
  sorting?: SortingState;
  pageSize?: number;
  density?: TableDensity;
  searchTerm?: string;

  isDefault?: boolean;
  tags?: string[];
}

/**
 * View filter criteria for searching/filtering views
 */
export interface ViewFilterCriteria {
  search?: string;
  tags?: string[];
  isDefault?: boolean;
  createdBy?: string;
}
