import type { ColumnDef, Updater } from '@tanstack/react-table';
import type { FilterPreset, SavedFilterPreset } from '@/modules/data-table/features/filters/types';
import type { SearchOptions } from '@/modules/data-table/types/table';
import type {
  DataTableColumnsState,
  DataTableOrchestrationState,
  DataTableViewActionsState,
} from './shared';

/**
 * State required specifically to render the search input in the toolbar.
 */
export type SearchToolbarState = {
  showSearch: boolean | SearchOptions | undefined;
  globalFilter: string;
  setGlobalFilter: (updater: Updater<string>) => void;
  searchOptions: SearchOptions | undefined;
};

/**
 * State required specifically to render the Saved Views dropdown in the toolbar.
 */
export type ViewsToolbarState = {
  showViews: boolean;
  views: DataTableOrchestrationState['views'];
  currentView: DataTableOrchestrationState['currentView'];
  handleLoadView: DataTableViewActionsState['handleLoadView'];
  setShowSaveViewModal: DataTableOrchestrationState['setShowSaveViewModal'];
  hasActiveCustomizations: boolean;
  handleRenameView: DataTableOrchestrationState['handleRenameView'];
  handleDeleteView: DataTableOrchestrationState['handleDeleteView'];
};

export type FiltersToolbarState<TData> = {
  showFilterManager: boolean;
  tableId: string;
  presets: DataTableOrchestrationState['presets'];
  columns: ColumnDef<TData, unknown>[];
  addFilter: DataTableOrchestrationState['addFilter'];
  currentPresetId?: string;
  loadPreset: DataTableOrchestrationState['loadPreset'];
  filterPresets: FilterPreset[] | SavedFilterPreset[] | undefined;
  enableQuickFilters: boolean;
  handleRenamePreset: DataTableOrchestrationState['handleRenamePreset'];
  handleDeletePreset: DataTableOrchestrationState['handleDeletePreset'];
};

export type ColumnsToolbarState = {
  showColumnManager: boolean;
  effectiveColumnVisibility: DataTableColumnsState['columnVisibility'];
  columnOrder: DataTableColumnsState['columnOrder'];
  columnManagerOptions: {
    title?: string;
    excludeColumnIds: string[];
    enableReordering: boolean;
    enableVisibilityToggle: boolean;
    enableReset: boolean;
  };
  resetColumns: DataTableColumnsState['reset'];
};

export type DataTableToolbarConfigInput<TData> = SearchToolbarState &
  ViewsToolbarState &
  FiltersToolbarState<TData> &
  ColumnsToolbarState;
