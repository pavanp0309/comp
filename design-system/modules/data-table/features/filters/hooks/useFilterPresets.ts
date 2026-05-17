/**
 * useFilterPresets Hook
 *
 * Manages filter presets and their persistence via the filter store.
 */

import { useCallback, useMemo } from 'react';
import { useShallow } from 'zustand/react/shallow';
import { useStoreHydration } from '@/modules/data-table/hooks/useStoreHydration';
import { useFilterStore } from '../store';
import type {
  FilterPresetSaveOptions,
  FilterPresetUpdateData,
  FilterRule,
  SavedFilterPreset,
} from '../types';

const EMPTY_PRESETS: SavedFilterPreset[] = [];

export type UseFilterPresetsResult = {
  presets: SavedFilterPreset[];
  currentPreset: SavedFilterPreset | null;
  saveAsPreset: (name: string, options?: FilterPresetSaveOptions) => SavedFilterPreset;
  loadPreset: (presetId: string) => SavedFilterPreset | null;
  updatePreset: (presetId: string, updates: FilterPresetUpdateData) => void;
  deletePreset: (presetId: string) => void;
  setCurrentPresetId: (presetId: string | null) => void;
};

type UseFilterStoreSelection = {
  presetsData: SavedFilterPreset[] | undefined;
  currentPresetId: string | null | undefined;
  savePresetAction: ReturnType<typeof useFilterStore.getState>['savePreset'];
  loadPresetAction: ReturnType<typeof useFilterStore.getState>['loadPreset'];
  updatePresetAction: ReturnType<typeof useFilterStore.getState>['updatePreset'];
  deletePresetAction: ReturnType<typeof useFilterStore.getState>['deletePreset'];
  setCurrentPresetAction: ReturnType<typeof useFilterStore.getState>['setCurrentPreset'];
};

function selectFilterPresetStore(
  state: ReturnType<typeof useFilterStore.getState>,
  tableId: string
) {
  return {
    presetsData: state.presets[tableId],
    currentPresetId: state.currentPreset[tableId],
    savePresetAction: state.savePreset,
    loadPresetAction: state.loadPreset,
    updatePresetAction: state.updatePreset,
    deletePresetAction: state.deletePreset,
    setCurrentPresetAction: state.setCurrentPreset,
  } satisfies UseFilterStoreSelection;
}

function toActiveFilterRules(filters: SavedFilterPreset['filters']): FilterRule[] {
  return filters.map((filter, index) => ({
    ...filter,
    id: `preset-filter-${index}-${filter.columnId}`,
    isEnabled: true,
  }));
}

export function useFilterPresets(
  tableId: string,
  activeFilters: FilterRule[],
  setActiveFilters: (filters: FilterRule[]) => void
): UseFilterPresetsResult {
  const hasHydrated = useStoreHydration(useFilterStore);
  const selectStoreState = useCallback(
    (state: ReturnType<typeof useFilterStore.getState>) => selectFilterPresetStore(state, tableId),
    [tableId]
  );

  const {
    presetsData,
    currentPresetId,
    savePresetAction,
    loadPresetAction,
    updatePresetAction,
    deletePresetAction,
    setCurrentPresetAction,
  } = useFilterStore(useShallow(selectStoreState));

  const shouldUsePersistedState = hasHydrated;
  const presets = shouldUsePersistedState ? (presetsData ?? EMPTY_PRESETS) : EMPTY_PRESETS;
  const resolvedCurrentPresetId = shouldUsePersistedState ? currentPresetId : null;
  const presetById = useMemo(() => {
    return new Map(presets.map((preset) => [preset.id, preset]));
  }, [presets]);
  const enabledFilters = useMemo(
    () => activeFilters.filter((filter) => filter.isEnabled !== false),
    [activeFilters]
  );

  const currentPreset = resolvedCurrentPresetId
    ? (presetById.get(resolvedCurrentPresetId) ?? null)
    : null;

  const saveAsPreset = useCallback(
    (name: string, options?: FilterPresetSaveOptions) => {
      return savePresetAction(tableId, name, enabledFilters, options);
    },
    [savePresetAction, tableId, enabledFilters]
  );

  const loadPreset = useCallback(
    (presetId: string) => {
      const preset = loadPresetAction(tableId, presetId);
      if (preset) {
        setActiveFilters(toActiveFilterRules(preset.filters));
        setCurrentPresetAction(tableId, presetId);
      }
      return preset ?? null;
    },
    [loadPresetAction, setActiveFilters, setCurrentPresetAction, tableId]
  );

  const updatePreset = useCallback(
    (presetId: string, updates: FilterPresetUpdateData) => {
      updatePresetAction(tableId, presetId, updates);
    },
    [updatePresetAction, tableId]
  );

  const deletePreset = useCallback(
    (presetId: string) => {
      deletePresetAction(tableId, presetId);
    },
    [deletePresetAction, tableId]
  );

  const setCurrentPresetId = useCallback(
    (presetId: string | null) => {
      setCurrentPresetAction(tableId, presetId);
    },
    [setCurrentPresetAction, tableId]
  );

  return {
    presets,
    currentPreset,
    saveAsPreset,
    loadPreset,
    updatePreset,
    deletePreset,
    setCurrentPresetId,
  };
}
