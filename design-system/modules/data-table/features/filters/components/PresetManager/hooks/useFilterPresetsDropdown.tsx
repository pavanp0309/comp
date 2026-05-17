import type { ColumnDef } from '@tanstack/react-table';
import { useCallback, useMemo, useState } from 'react';
import type {
  FilterPreset,
  FilterRule,
  SavedFilterPreset,
} from '@/modules/data-table/features/filters/types';
import type { PresetDropdownViewMode } from '../modes/FilterPresetsDropdownSections';

const EMPTY_QUICK_FILTER_PRESETS: FilterPreset[] = [];

function getTrimmedName(value: string): string {
  return value.trim();
}

export interface UseFilterPresetsDropdownOptions<TData = unknown> {
  presets: SavedFilterPreset[];
  activePresetId?: string;
  columns: ColumnDef<TData, unknown>[];
  onSelect: (presetId: string) => void;
  onFilterAdd: (filter: FilterRule) => void;
  quickFilterPresets?: FilterPreset[];
  onRename?: (presetId: string, newName: string) => void;
  onDelete?: (presetId: string) => void;
}

export function useFilterPresetsDropdown<TData = unknown>({
  presets,
  activePresetId,
  columns,
  onSelect,
  onFilterAdd,
  quickFilterPresets = EMPTY_QUICK_FILTER_PRESETS,
  onRename,
  onDelete,
}: UseFilterPresetsDropdownOptions<TData>) {
  const [isOpen, setIsOpen] = useState(false);
  const [view, setView] = useState<PresetDropdownViewMode>('presets');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingName, setEditingName] = useState('');

  const sortedPresets = useMemo(
    () => [...presets].sort((a, b) => b.updatedAt - a.updatedAt),
    [presets]
  );

  const clearEditingState = useCallback(() => {
    setEditingId(null);
    setEditingName('');
  }, []);

  const resetToPresets = useCallback(() => {
    setView('presets');
    clearEditingState();
  }, [clearEditingState]);

  const handleRename = useCallback(
    (presetId: string) => {
      const trimmedName = getTrimmedName(editingName);
      if (!trimmedName || !onRename) {
        return;
      }

      onRename(presetId, trimmedName);
      clearEditingState();
    },
    [clearEditingState, editingName, onRename]
  );

  const handleDelete = useCallback(
    (presetId: string) => {
      onDelete?.(presetId);
    },
    [onDelete]
  );

  const startEditing = useCallback((presetId: string, currentName: string) => {
    setEditingId(presetId);
    setEditingName(currentName);
  }, []);

  const cancelEditing = clearEditingState;

  return {
    // data
    presets,
    activePresetId,
    columns,
    quickFilterPresets,
    sortedPresets,

    // view state
    isOpen,
    setIsOpen,
    view,
    setView,
    editingId,
    editingName,
    setEditingName,

    // handlers
    onSelect,
    handleFilterAdd: onFilterAdd,
    handleRename,
    handleDelete,
    startEditing,
    cancelEditing,
    resetToPresets,
  };
}
