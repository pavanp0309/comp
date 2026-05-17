import type { ColumnDef } from '@tanstack/react-table';
import { Check, Filter, Plus, Settings2, X } from 'lucide-react';
import type { MouseEvent } from 'react';
import { useCallback, useContext } from 'react';
import { OverlayTriggerStateContext } from 'react-aria-components';
import { FilterCreator } from '@/modules/data-table/features/filters/components/FilterCreator';
import type {
  FilterPreset,
  FilterRule,
  SavedFilterPreset,
} from '@/modules/data-table/features/filters/types';
import { ManagePresetsMode } from './ManagePresetsMode';

const HEADER_ICON_BUTTON_CLASS =
  'h-7 w-7 inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring';

const ITEM_ROW_BUTTON_CLASS =
  'flex-1 min-w-0 px-3 py-2 text-left cursor-pointer hover:bg-accent focus-visible:outline-none focus-visible:bg-accent transition-colors rounded-sm flex items-start gap-2';

const ADD_FILTER_BUTTON_CLASS =
  'px-3 py-1.5 inline-flex items-center justify-center gap-1.5 rounded-md text-sm font-medium transition-colors bg-muted hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 cursor-pointer';
const CLOSE_BUTTON_CLASS =
  'h-7 w-7 p-0 inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors hover:bg-accent hover:text-default focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50';
function getFilterCountLabel(filterCount: number): string {
  return `${filterCount} filter${filterCount === 1 ? '' : 's'}`;
}

export type PresetDropdownViewMode = 'presets' | 'add' | 'manage';

interface AddFilterViewProps<TData = unknown> {
  columns: ColumnDef<TData, unknown>[];
  quickFilterPresets: FilterPreset[];
  onFilterAdd: (filter: FilterRule) => void;
  onOpenChange: (open: boolean) => void;
}

function AddFilterView<TData = unknown>({
  columns,
  quickFilterPresets,
  onFilterAdd,
  onOpenChange,
}: AddFilterViewProps<TData>) {
  const closeAddFilterView = useCallback(() => onOpenChange(false), [onOpenChange]);
  const handleClose = useCallback(
    (event: MouseEvent<HTMLButtonElement>) => {
      event.stopPropagation();
      closeAddFilterView();
    },
    [closeAddFilterView]
  );

  return (
    <div className="min-w-[280px] max-w-[400px]">
      <div className="px-2.5 py-1.5 border-b border-border flex justify-between items-center">
        <h3 className="text-sm font-semibold text-default">Add Filter</h3>
        <button
          type="button"
          onClick={handleClose}
          className={CLOSE_BUTTON_CLASS}
          aria-label="Close"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>

      <div className="p-1.5">
        <FilterCreator
          columns={columns}
          onFilterAdd={onFilterAdd}
          filterPresets={quickFilterPresets}
        />
      </div>
    </div>
  );
}

interface PresetsViewProps {
  sortedPresets: SavedFilterPreset[];
  activePresetId?: string;
  setView: (view: PresetDropdownViewMode) => void;
  onSelect: (presetId: string) => void;
  onRename?: (presetId: string) => void;
  onDelete?: (presetId: string) => void;
}

function PresetsView({
  sortedPresets,
  activePresetId,
  setView,
  onSelect,
  onRename,
  onDelete,
}: PresetsViewProps) {
  const hasPresets = sortedPresets.length > 0;
  const canManagePresets = hasPresets && Boolean(onRename) && Boolean(onDelete);
  const openAddFilterView = useCallback(() => setView('add'), [setView]);
  const openManagePresetsView = useCallback(() => setView('manage'), [setView]);
  const handleOpenAddFilterView = useCallback(
    (event: MouseEvent<HTMLButtonElement>) => {
      event.stopPropagation();
      openAddFilterView();
    },
    [openAddFilterView]
  );
  return (
    <div className="min-w-[260px] max-w-[320px]">
      <div className="px-3 py-2 border-b border-border flex justify-between items-center">
        <h3 className="text-sm font-semibold text-subtle">Filters</h3>
        <div className="flex items-center gap-2">
          {canManagePresets && (
            <button
              type="button"
              onClick={openManagePresetsView}
              className={HEADER_ICON_BUTTON_CLASS}
              aria-label="Manage filters"
            >
              <Settings2 className="h-4 w-4" />
            </button>
          )}
          <button
            type="button"
            onClick={handleOpenAddFilterView}
            className={ADD_FILTER_BUTTON_CLASS}
            aria-label="Add filter"
          >
            <Plus className="h-4 w-4" />
            <span>Add Filter</span>
          </button>
        </div>
      </div>
      <div className="max-h-[400px] overflow-y-auto">
        {!hasPresets ? (
          <div className="px-3 py-6 text-center">
            <Filter className="h-8 w-8 mx-auto mb-2 text-subtle opacity-50" />
            <p className="text-sm text-subtle">No saved filters yet</p>
          </div>
        ) : (
          <div className="py-1">
            {sortedPresets.map((preset) => (
              <PresetItem
                key={preset.id}
                preset={preset}
                isActive={preset.id === activePresetId}
                onSelect={onSelect}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

interface PresetItemProps {
  preset: SavedFilterPreset;
  isActive: boolean;
  onSelect: (presetId: string) => void;
}

function PresetItem({ preset, isActive, onSelect }: PresetItemProps) {
  const state = useContext(OverlayTriggerStateContext);
  const hasDescription = Boolean(preset.description);

  const handleSelect = useCallback(() => {
    onSelect(preset.id);
    state?.close();
  }, [onSelect, preset.id, state]);

  return (
    <div className="group relative flex items-start">
      <button type="button" onClick={handleSelect} className={ITEM_ROW_BUTTON_CLASS}>
        {isActive && (
          <div className="shrink-0 mt-0.5">
            <Check className="h-4 w-4 text-primary" />
          </div>
        )}
        <div className="flex-1 min-w-0">
          <span className="text-sm font-medium truncate">{preset.name}</span>
          {hasDescription && (
            <p className="text-xs text-subtle mt-0.5 line-clamp-2">{preset.description}</p>
          )}
          <p className="text-xs text-subtle mt-1">{getFilterCountLabel(preset.filters.length)}</p>
        </div>
      </button>
    </div>
  );
}

export interface FilterPresetsPopoverContentProps<TData = unknown> {
  view: PresetDropdownViewMode;
  columns: ColumnDef<TData, unknown>[];
  enableQuickFilters: boolean;
  quickFilterPresets: FilterPreset[];
  sortedPresets: SavedFilterPreset[];
  activePresetId?: string;
  editingId: string | null;
  editingName: string;
  onFilterAdd: (filter: FilterRule) => void;
  onRename?: (presetId: string) => void;
  onDelete?: (presetId: string) => void;
  onStartEdit: (presetId: string, currentName: string) => void;
  onCancelEdit: () => void;
  onResetToPresets: () => void;
  onOpenChange: (open: boolean) => void;
  onSelect: (presetId: string) => void;
  setEditingName: (value: string) => void;
  setView: (view: PresetDropdownViewMode) => void;
}

export function FilterPresetsPopoverContent<TData = unknown>({
  view,
  columns,
  enableQuickFilters,
  quickFilterPresets,
  sortedPresets,
  activePresetId,
  editingId,
  editingName,
  onFilterAdd,
  onRename,
  onDelete,
  onStartEdit,
  onCancelEdit,
  onResetToPresets,
  onOpenChange,
  onSelect,
  setEditingName,
  setView,
}: FilterPresetsPopoverContentProps<TData>) {
  const presetsView = (
    <PresetsView
      sortedPresets={sortedPresets}
      activePresetId={activePresetId}
      setView={setView}
      onSelect={onSelect}
      onRename={onRename}
      onDelete={onDelete}
    />
  );

  switch (view) {
    case 'manage':
      if (onRename && onDelete) {
        return (
          <ManagePresetsMode
            presets={sortedPresets}
            editingId={editingId}
            editingName={editingName}
            onStartEdit={onStartEdit}
            onSaveEdit={onRename}
            onCancelEdit={onCancelEdit}
            onEditingNameChange={setEditingName}
            onDelete={onDelete}
            onClose={onResetToPresets}
          />
        );
      }
      return presetsView;
    case 'add':
      return (
        <AddFilterView
          columns={columns}
          quickFilterPresets={enableQuickFilters ? quickFilterPresets : []}
          onFilterAdd={onFilterAdd}
          onOpenChange={onOpenChange}
        />
      );
    default:
      return presetsView;
  }
}
