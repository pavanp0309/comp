/**
 * Filter Store
 *
 * Zustand store for managing smart filters
 */

import { create } from 'zustand';
import { debouncedPersist } from '@/modules/data-table/infra/persistence/debouncedPersist';
import { setTableRecordValue } from '@/modules/data-table/infra/storeUtils';
import type {
  FilterPresetSaveOptions,
  FilterPresetUpdateData,
  FilterRule,
  SavedFilterPreset,
} from '../types';

export interface FilterState {
  // State - Only non-TanStack managed state
  presets: Record<string, SavedFilterPreset[]>; // tableId -> presets[] (saved presets include timestamps)
  currentPreset: Record<string, string | null>; // tableId -> presetId

  // Preset Actions
  savePreset: (
    tableId: string,
    name: string,
    filters: FilterRule[],
    options?: FilterPresetSaveOptions
  ) => SavedFilterPreset;
  loadPreset: (tableId: string, presetId: string) => SavedFilterPreset | undefined;
  updatePreset: (tableId: string, presetId: string, updates: FilterPresetUpdateData) => void;
  deletePreset: (tableId: string, presetId: string) => void;
  getPresets: (tableId: string) => SavedFilterPreset[];

  // Current Preset Management
  setCurrentPreset: (tableId: string, presetId: string | null) => void;
  getCurrentPreset: (tableId: string) => string | null;
}

type FilterStoreStateSlice = Pick<FilterState, 'presets' | 'currentPreset'>;
const PRESET_ID_PREFIX = 'preset';
const EMPTY_PRESETS: SavedFilterPreset[] = [];
let presetIdCounter = 0;

function createPresetId(): string {
  presetIdCounter += 1;
  return `${PRESET_ID_PREFIX}-${Date.now().toString(36)}-${presetIdCounter.toString(36)}`;
}

function getPresetsForTable(state: FilterStoreStateSlice, tableId: string): SavedFilterPreset[] {
  return state.presets[tableId] ?? EMPTY_PRESETS;
}

function replacePresetsForTable(
  state: FilterStoreStateSlice,
  tableId: string,
  presets: SavedFilterPreset[]
): Pick<FilterState, 'presets'> {
  if (state.presets[tableId] === presets) {
    return {
      presets: state.presets,
    };
  }

  return {
    presets: {
      ...state.presets,
      [tableId]: presets,
    },
  };
}

function appendPresetForTable(
  state: FilterStoreStateSlice,
  tableId: string,
  preset: SavedFilterPreset
): Pick<FilterState, 'presets'> {
  return replacePresetsForTable(state, tableId, [...getPresetsForTable(state, tableId), preset]);
}

function updatePresetForTable(
  state: FilterStoreStateSlice,
  tableId: string,
  presetId: string,
  updater: (preset: SavedFilterPreset) => SavedFilterPreset
): Pick<FilterState, 'presets'> | FilterStoreStateSlice {
  const presets = getPresetsForTable(state, tableId);
  const presetIndex = presets.findIndex((preset) => preset.id === presetId);
  if (presetIndex === -1) {
    return state;
  }

  const existingPreset = presets[presetIndex];
  if (!existingPreset) {
    return state;
  }

  const nextPresets = [...presets];
  nextPresets[presetIndex] = updater(existingPreset);
  return replacePresetsForTable(state, tableId, nextPresets);
}

/**
 * Filter Store
 */
export const useFilterStore = create<FilterState>()(
  debouncedPersist(
    (set, get) => ({
      presets: {},
      currentPreset: {},

      savePreset: (
        tableId: string,
        name: string,
        filters: FilterRule[],
        options?: FilterPresetSaveOptions
      ) => {
        const now = Date.now();
        const preset: SavedFilterPreset = {
          id: createPresetId(),
          name,
          filters,
          createdAt: now,
          updatedAt: now,
          ...options,
        };

        set((state) => appendPresetForTable(state, tableId, preset));

        return preset;
      },

      loadPreset: (tableId: string, presetId: string) => {
        const presets = getPresetsForTable(get(), tableId);
        return presets.find((p) => p.id === presetId);
      },

      updatePreset: (tableId: string, presetId: string, updates: FilterPresetUpdateData) => {
        set((state) =>
          updatePresetForTable(state, tableId, presetId, (existingPreset) => ({
            ...existingPreset,
            ...updates,
            id: existingPreset.id,
            name: updates.name ?? existingPreset.name,
            createdAt: existingPreset.createdAt ?? Date.now(),
            updatedAt: Date.now(),
          }))
        );
      },

      deletePreset: (tableId: string, presetId: string) => {
        set((state) => {
          const existingPresets = getPresetsForTable(state, tableId);
          const nextPresets = existingPresets.filter((preset) => preset.id !== presetId);
          if (nextPresets.length === existingPresets.length) {
            return state;
          }

          return replacePresetsForTable(state, tableId, nextPresets);
        });
      },

      getPresets: (tableId: string) => {
        return getPresetsForTable(get(), tableId);
      },

      setCurrentPreset: (tableId: string, presetId: string | null) => {
        set((state) => {
          const nextCurrentPreset = setTableRecordValue(state.currentPreset, tableId, presetId);
          if (nextCurrentPreset === state.currentPreset) {
            return state;
          }

          return {
            currentPreset: nextCurrentPreset,
          };
        });
      },

      getCurrentPreset: (tableId: string) => {
        return get().currentPreset[tableId] ?? null;
      },
    }),
    {
      name: 'data-table-filters',
      debounceMs: 300, // Wait 300ms after last change before writing to storage
      partialize: (state) => ({
        presets: state.presets,
        currentPreset: state.currentPreset,
      }),
    }
  )
);
