import type { ColumnDef } from '@tanstack/react-table';
import { Filter } from 'lucide-react';
import type { ReactElement } from 'react';
import { useCallback } from 'react';
import { Button } from '@/components/core';
import { Popover } from '@/components/overlays';
import type {
  FilterPreset,
  FilterRule,
  SavedFilterPreset,
} from '@/modules/data-table/features/filters/types';
import { cn } from '@/utils';
import {
  FilterPresetsPopoverContent,
  type PresetDropdownViewMode,
} from './FilterPresetsDropdownSections';

const PRESET_COUNT_BADGE_CLASS =
  'ml-1.5 px-1.5 py-0.5 bg-muted text-subtle text-xs font-semibold rounded border border-border';
const EMPTY_QUICK_FILTER_PRESETS: FilterPreset[] = [];

interface FilterPresetsDropdownDataProps<TData = unknown> {
  presets: SavedFilterPreset[];
  enableQuickFilters?: boolean;
  activePresetId?: string;
  columns: ColumnDef<TData, unknown>[];
  quickFilterPresets?: FilterPreset[];
  sortedPresets: SavedFilterPreset[];
  triggerClassName?: string;
}

interface FilterPresetsDropdownStateProps {
  isOpen: boolean;
  view: PresetDropdownViewMode;
  editingId: string | null;
  editingName: string;
  onOpenChange: (open: boolean) => void;
  setView: (view: PresetDropdownViewMode) => void;
  setEditingName: (value: string) => void;
}

interface FilterPresetsDropdownHandlers {
  onSelect: (presetId: string) => void;
  onFilterAdd: (filter: FilterRule) => void;
  onRename?: (presetId: string) => void;
  onDelete?: (presetId: string) => void;
  onStartEdit: (presetId: string, currentName: string) => void;
  onCancelEdit: () => void;
  onResetToPresets: () => void;
}

export interface FilterPresetsDropdownViewProps<TData = unknown>
  extends FilterPresetsDropdownDataProps<TData>,
    FilterPresetsDropdownStateProps,
    FilterPresetsDropdownHandlers {}

export function FilterPresetsDropdownView<TData = unknown>({
  presets,
  enableQuickFilters = true,
  activePresetId,
  columns,
  quickFilterPresets = EMPTY_QUICK_FILTER_PRESETS,
  sortedPresets,
  triggerClassName,
  isOpen,
  view,
  editingId,
  editingName,
  onOpenChange,
  setView,
  setEditingName,
  onSelect,
  onFilterAdd,
  onRename,
  onDelete,
  onStartEdit,
  onCancelEdit,
  onResetToPresets,
}: FilterPresetsDropdownViewProps<TData>): ReactElement {
  const presetsCount = presets.length;
  const hasPresets = presetsCount > 0;
  const handlePopoverOpenChange = useCallback(
    (open: boolean) => {
      onOpenChange(open);
      if (!open) {
        onResetToPresets();
      }
    },
    [onOpenChange, onResetToPresets]
  );
  const trigger = (
    <Button variant="outline" size="sm" className={triggerClassName} aria-label="Filter presets">
      <Filter className="h-4 w-4 lg:mr-1.5" />
      <span className="hidden lg:inline">Filters</span>
      {hasPresets && (
        <span className={cn(PRESET_COUNT_BADGE_CLASS, 'hidden lg:inline-flex')}>
          {presetsCount}
        </span>
      )}
    </Button>
  );

  return (
    <Popover
      isNonModal
      trigger={trigger}
      placement="bottom end"
      isOpen={isOpen}
      onOpenChange={handlePopoverOpenChange}
    >
      <FilterPresetsPopoverContent
        columns={columns}
        enableQuickFilters={enableQuickFilters}
        quickFilterPresets={quickFilterPresets}
        sortedPresets={sortedPresets}
        activePresetId={activePresetId}
        view={view}
        editingId={editingId}
        editingName={editingName}
        onOpenChange={onOpenChange}
        setView={setView}
        setEditingName={setEditingName}
        onSelect={onSelect}
        onFilterAdd={onFilterAdd}
        onRename={onRename}
        onDelete={onDelete}
        onStartEdit={onStartEdit}
        onCancelEdit={onCancelEdit}
        onResetToPresets={onResetToPresets}
      />
    </Popover>
  );
}
