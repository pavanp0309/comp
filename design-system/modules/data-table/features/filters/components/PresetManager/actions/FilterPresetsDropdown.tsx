import type { ColumnDef } from '@tanstack/react-table';
import type { ReactElement } from 'react';
import type {
  FilterPreset,
  FilterRule,
  SavedFilterPreset,
} from '@/modules/data-table/features/filters/types';
import { useFilterPresetsDropdown } from '../hooks/useFilterPresetsDropdown';
import { FilterPresetsDropdownView } from '../modes/FilterPresetsDropdownView';

const EMPTY_QUICK_FILTER_PRESETS: FilterPreset[] = [];

export interface FilterPresetsDropdownProps<TData = unknown> {
  tableId: string;
  presets: SavedFilterPreset[];
  columns: ColumnDef<TData, unknown>[];
  activePresetId?: string;
  onSelect: (presetId: string) => void;
  onFilterAdd: (filter: FilterRule) => void;
  className?: string;
  /** Admin-defined quick filter presets (simple, no metadata) */
  quickFilterPresets?: FilterPreset[];
  enableQuickFilters?: boolean;
  onRename?: (presetId: string, newName: string) => void;
  onDelete?: (presetId: string) => void;
}

/**
 * FilterPresetsDropdown - Saved filter presets dropdown with inline filter creation
 */
export function FilterPresetsDropdown<TData = unknown>({
  presets,
  activePresetId,
  onSelect,
  columns,
  onFilterAdd,
  className,
  quickFilterPresets = EMPTY_QUICK_FILTER_PRESETS,
  enableQuickFilters = true,
  onRename,
  onDelete,
}: FilterPresetsDropdownProps<TData>): ReactElement {
  const dropdownState = useFilterPresetsDropdown({
    presets,
    activePresetId,
    columns,
    onSelect,
    onFilterAdd,
    quickFilterPresets: enableQuickFilters ? quickFilterPresets : EMPTY_QUICK_FILTER_PRESETS,
    onRename,
    onDelete,
  });
  const {
    sortedPresets,
    isOpen,
    view,
    editingId,
    editingName,
    setIsOpen,
    setView,
    setEditingName,
    handleFilterAdd,
    handleRename,
    handleDelete,
    startEditing,
    cancelEditing,
    resetToPresets,
  } = dropdownState;

  return (
    <FilterPresetsDropdownView
      presets={dropdownState.presets}
      enableQuickFilters={enableQuickFilters}
      activePresetId={dropdownState.activePresetId}
      columns={dropdownState.columns}
      quickFilterPresets={dropdownState.quickFilterPresets}
      sortedPresets={sortedPresets}
      triggerClassName={className}
      isOpen={isOpen}
      view={view}
      editingId={editingId}
      editingName={editingName}
      onOpenChange={setIsOpen}
      setView={setView}
      setEditingName={setEditingName}
      onSelect={dropdownState.onSelect}
      onFilterAdd={handleFilterAdd}
      onRename={handleRename}
      onDelete={handleDelete}
      onStartEdit={startEditing}
      onCancelEdit={cancelEditing}
      onResetToPresets={resetToPresets}
    />
  );
}
