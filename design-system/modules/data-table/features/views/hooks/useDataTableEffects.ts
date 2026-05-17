import { useEffect, useRef } from 'react';
import type { FilterPreset } from '@/modules/data-table/features/filters/types';
import { toColumnFiltersState } from '@/modules/data-table/features/filters/utils/columnFilterState';
import type { View } from '@/modules/data-table/features/views/types';
import type { TableStateSetters } from '@/modules/data-table/types/internal';
import { applyViewState, getViewKey } from '@/modules/data-table/utils/viewStateUtils';

const EMPTY_PRESET_FILTERS: FilterPreset['filters'] = [];

interface UseDataTableEffectsProps {
  currentPreset: FilterPreset | null;
  currentView: View | null;
  viewsReady: boolean;
  setters: TableStateSetters;
  isColumnManagerEnabled: boolean;
}

export function useDataTableEffects({
  currentPreset,
  currentView,
  viewsReady,
  setters,
  isColumnManagerEnabled,
}: UseDataTableEffectsProps): void {
  const initialPresetAppliedRef = useRef(false);
  const lastAppliedViewKeyRef = useRef<string | null>(null);
  const hasCurrentView = currentView !== null;

  // Apply current preset on mount - ONLY if no view is active
  useEffect(() => {
    if (initialPresetAppliedRef.current) return;
    if (!currentPreset || hasCurrentView) {
      initialPresetAppliedRef.current = true;
      return;
    }

    initialPresetAppliedRef.current = true;
    const presetFilters = currentPreset.filters ?? EMPTY_PRESET_FILTERS;
    const columnFiltersState = toColumnFiltersState(presetFilters);
    setters.setColumnFilters(columnFiltersState);
  }, [currentPreset, hasCurrentView, setters]);

  // Apply current view on mount
  useEffect(() => {
    if (!viewsReady) return;
    if (!currentView) return;

    const viewKey = getViewKey(currentView);
    if (lastAppliedViewKeyRef.current === viewKey) return;
    lastAppliedViewKeyRef.current = viewKey;

    applyViewState(currentView, setters, isColumnManagerEnabled);
  }, [currentView, viewsReady, isColumnManagerEnabled, setters]);
}
