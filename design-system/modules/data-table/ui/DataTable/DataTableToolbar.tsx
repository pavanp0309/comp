import type { ColumnDef, Table as TanStackTable } from '@tanstack/react-table';
import { Columns3 } from 'lucide-react';
import type { ReactElement, ReactNode } from 'react';
import { memo } from 'react';
import { Button } from '@/components/core';
import { Popover } from '@/components/overlays';
import type { SearchOptions, TableAction } from '@/modules/data-table/types';
import { cn } from '@/utils';
import { TableSearch } from '../TableSearch';
import { DataTableActionButtons } from './DataTableActionButtons';
import {
  ColumnManager,
  type FilterPreset,
  FilterPresetsDropdown,
  type FilterRule,
  type SavedFilterPreset,
  type View,
  ViewsDropdown,
} from './featureBoundary';

interface ToolbarSearchProps {
  show: boolean | SearchOptions;
  value: string;
  onChange: (value: string) => void;
  options?: SearchOptions;
}

interface ToolbarViewProps {
  show: boolean;
  views: View[];
  currentView: View | null;
  onLoadView: (viewId: string) => void;
  onShowSaveModal: (show: boolean) => void;
  hasActiveCustomizations: boolean;
  onRenameView: (viewId: string, newName: string) => void;
  onDeleteView: (viewId: string) => void;
}

interface ToolbarFilterProps<TData> {
  show: boolean;
  tableId: string;
  presets: SavedFilterPreset[];
  columns: ColumnDef<TData, unknown>[];
  onAddFilter: (filter: FilterRule) => void;
  currentPresetId?: string;
  onLoadPreset: (presetId: string) => void;
  quickPresets?: FilterPreset[];
  enableQuickFilters: boolean;
  onRenamePreset: (presetId: string, newName: string) => void;
  onDeletePreset: (presetId: string) => void;
}

interface ToolbarColumnProps<TData> {
  show: boolean;
  table: TanStackTable<TData>;
  columnVisibility: Record<string, boolean>;
  columnOrder: string[];
  options: {
    title?: string;
    excludeColumnIds: string[];
    enableReordering: boolean;
    enableVisibilityToggle: boolean;
    enableReset: boolean;
  };
  onReset: () => void;
}

interface DataTableToolbarProps<TData> {
  search: ToolbarSearchProps;
  views: ToolbarViewProps;
  filters: ToolbarFilterProps<TData>;
  columns: ToolbarColumnProps<TData>;
  actions?: TableAction[];
  headerActions?: ReactNode;

  hasToolbarActions: boolean;
}

export const DataTableToolbar = memo(function DataTableToolbar<TData>({
  search,
  views,
  filters,
  columns,
  actions,
  headerActions,
  hasToolbarActions,
}: DataTableToolbarProps<TData>) {
  const hasHeaderActions = Boolean(actions?.length || headerActions);
  const hasBuiltInActions = views.show || filters.show || columns.show;
  const shouldSeparateHeaderActions = hasBuiltInActions && hasHeaderActions;
  const handleOpenSaveViewModal = () => {
    views.onShowSaveModal(true);
  };
  const handleLoadPreset = (presetId: string) => filters.onLoadPreset(presetId);

  return (
    <div className="data-table__toolbar flex flex-wrap items-center gap-3">
      <div className="data-table__toolbar-left flex w-full min-w-0 flex-none items-center gap-3 sm:w-auto">
        {search.show ? (
          <div className="data-table__toolbar-search w-full sm:w-64">
            <TableSearch value={search.value} onChange={search.onChange} options={search.options} />
          </div>
        ) : (
          <div className="flex-1" />
        )}
      </div>

      {(hasToolbarActions || hasHeaderActions) && (
        <div className="data-table__toolbar-actions flex w-full min-w-fit flex-wrap items-center justify-start gap-3 sm:ml-auto sm:w-auto sm:justify-end">
          {views.show && (
            <ViewsDropdown
              views={views.views}
              currentView={views.currentView}
              onViewSelect={views.onLoadView}
              onSaveClick={handleOpenSaveViewModal}
              hasActiveFilters={views.hasActiveCustomizations}
              onRename={views.onRenameView}
              onDelete={views.onDeleteView}
            />
          )}

          {filters.show && (
            <div className="flex items-center rounded-md bg-accent">
              <FilterPresetsDropdown
                tableId={filters.tableId}
                presets={filters.presets}
                columns={filters.columns}
                onFilterAdd={filters.onAddFilter}
                activePresetId={filters.currentPresetId}
                onSelect={handleLoadPreset}
                quickFilterPresets={filters.quickPresets}
                enableQuickFilters={filters.enableQuickFilters}
                onRename={filters.onRenamePreset}
                onDelete={filters.onDeletePreset}
              />
            </div>
          )}

          {columns.show && (
            <Popover
              isNonModal
              placement="bottom end"
              maxHeight={320}
              className="overflow-hidden"
              trigger={
                <Button variant="outline" size="sm" className="gap-2" aria-label="Manage columns">
                  <Columns3 className="h-4 w-4" />
                  <span className="hidden lg:inline">Columns</span>
                </Button>
              }
            >
              <ColumnManager
                table={columns.table as TanStackTable<unknown>}
                columnVisibility={columns.columnVisibility}
                columnOrder={columns.columnOrder}
                title={columns.options.title}
                excludeColumnIds={columns.options.excludeColumnIds}
                onReset={columns.onReset}
                enableReordering={columns.options.enableReordering}
                enableVisibilityToggle={columns.options.enableVisibilityToggle}
                enableReset={columns.options.enableReset}
              />
            </Popover>
          )}

          {hasHeaderActions && (
            <div
              className={cn(
                'data-table__toolbar-user-actions flex flex-wrap items-center justify-end gap-3',
                shouldSeparateHeaderActions && 'border-border pt-3 sm:border-l sm:pl-3 sm:pt-0'
              )}
            >
              <DataTableActionButtons actions={actions} />
              {headerActions}
            </div>
          )}
        </div>
      )}
    </div>
  );
}) as <TData>(props: DataTableToolbarProps<TData>) => ReactElement;
