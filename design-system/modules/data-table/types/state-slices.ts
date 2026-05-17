import type { ColumnDef, ColumnFiltersState, SortingState } from '@tanstack/react-table';
import type { ReactNode } from 'react';
import type { FilterPreset, SavedFilterPreset } from '@/modules/data-table/features/filters/types';
import type {
  InternalDataTableConfig,
  TableStateSetters,
} from '@/modules/data-table/types/internal';
import type {
  DataTableColumnsState,
  DataTableOrchestrationState,
  DataTablePaginationState,
} from './shared';
import type { TableAction } from './table';
import type { DataTableToolbarConfigInput } from './toolbar';

/**
 * 1. Presentation State
 * UI layout configurations and static props.
 * Controls what parts of the screen are drawn (e.g. rendering the toolbar DOM).
 */
export type DataTablePresentationState<TData> = {
  className?: string;
  title?: string;
  description?: string;
  actions?: TableAction[];
  headerActions?: ReactNode;
  showToolbar: boolean;
  toolbarConfigInput: DataTableToolbarConfigInput<TData>;
};

/**
 * 2. Feature State
 * Active state and setters for vertical slices.
 * Contains the behavioral logic and functions (e.g. filters, views).
 */
export type DataTableFeatureState = {
  hasToolbarActions: boolean;
  isPaginationEnabled: boolean;
  showFilterManager: boolean;
  showViews: boolean;
  activeFilters: DataTableOrchestrationState['activeFilters'];
  addFilter: DataTableOrchestrationState['addFilter'];
  removeFilter: DataTableOrchestrationState['removeFilter'];
  updateFilter: DataTableOrchestrationState['updateFilter'];
  clearAllFilters: DataTableOrchestrationState['clearAllFilters'];
  setShowSavePresetModal: DataTableOrchestrationState['setShowSavePresetModal'];
  filterPresets: FilterPreset[] | SavedFilterPreset[] | undefined;
  effectiveColumnVisibility: DataTableColumnsState['columnVisibility'];
  columnOrder: DataTableColumnsState['columnOrder'];
  columnSizing: DataTableColumnsState['columnSizing'];
  showSaveViewModal: DataTableOrchestrationState['showSaveViewModal'];
  setShowSaveViewModal: DataTableOrchestrationState['setShowSaveViewModal'];
  saveView: DataTableOrchestrationState['saveView'];
  showSavePresetModal: DataTableOrchestrationState['showSavePresetModal'];
  saveAsPreset: DataTableOrchestrationState['saveAsPreset'];
  resetColumns: () => void;
};

/**
 * 3. Runtime State
 * Core TanStack table state.
 * Holds the active pagination, sorting, and the final input required to boot the table instance.
 */
export type DataTableRuntimeState<TData> = TableStateSetters & {
  config: InternalDataTableConfig<TData>;
  pagination: DataTablePaginationState['pagination'];
  sorting: SortingState;
  columnFilters: ColumnFiltersState;
  columns: ColumnDef<TData, unknown>[];
  globalFilter: string;
  tableGlobalFilter: string;
  data: TData[];
  isLoading: boolean;
  isColumnManagerEnabled: boolean;
  getRowId?: (row: TData, index: number) => string;
};
