import type { ColumnFiltersState } from '@tanstack/react-table';
import { useCallback } from 'react';
import type {
  ColumnFiltersSetter,
  FilterPresetSaveOptions,
  FilterPresetUpdateData,
  FilterRule,
  SavedFilterPreset,
} from '../types';
import { useActiveFilters } from './useActiveFilters';
import { useFilterPresets } from './useFilterPresets';

export interface UseTableFiltersResult {
  activeFilters: FilterRule[];
  addFilter: (filter: FilterRule) => void;
  removeFilter: (filterId: string) => void;
  updateFilter: (filterId: string, updates: Partial<FilterRule>) => void;
  clearAllFilters: () => void;
  clearCurrentPreset: () => void;
  setActiveFilters: (filters: FilterRule[]) => void;
  isPending: boolean;
  presets: SavedFilterPreset[];
  currentPreset: SavedFilterPreset | null;
  saveAsPreset: (name: string, options?: FilterPresetSaveOptions) => SavedFilterPreset;
  loadPreset: (presetId: string) => SavedFilterPreset | null;
  updatePreset: (presetId: string, updates: FilterPresetUpdateData) => void;
  deletePreset: (presetId: string) => void;
}

/**
 * useTableFilters Hook
 *
 * React hook for table filter operations
 * Now properly leverages TanStack Table's native columnFilters state
 * instead of maintaining parallel state
 */

export function useTableFilters(
  tableId: string,
  columnFilters: ColumnFiltersState,
  setColumnFilters: ColumnFiltersSetter
): UseTableFiltersResult {
  const {
    activeFilters,
    addFilter,
    removeFilter,
    updateFilter,
    clearAllFilters: clearAllFiltersBase,
    setActiveFilters,
    isPending,
  } = useActiveFilters(columnFilters, setColumnFilters);

  const {
    presets,
    currentPreset,
    saveAsPreset,
    loadPreset,
    updatePreset,
    deletePreset,
    setCurrentPresetId,
  } = useFilterPresets(tableId, activeFilters, setActiveFilters);

  const clearAllFilters = useCallback(() => {
    clearAllFiltersBase();
    setCurrentPresetId(null);
  }, [clearAllFiltersBase, setCurrentPresetId]);

  const clearCurrentPreset = useCallback(() => {
    setCurrentPresetId(null);
  }, [setCurrentPresetId]);

  return {
    activeFilters,
    addFilter,
    removeFilter,
    updateFilter,
    clearAllFilters,
    clearCurrentPreset,
    setActiveFilters,
    isPending,
    presets,
    currentPreset,
    saveAsPreset,
    loadPreset,
    updatePreset,
    deletePreset,
  };
}
