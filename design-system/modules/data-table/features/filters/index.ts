/**
 * Filter Feature
 *
 * Comprehensive filter management system for data tables
 * with presets and structured filter rules
 */

// TYPES

export type { FilterState } from './store';
export { useFilterStore } from './store';
export type {
  ColumnFiltersSetter,
  FilterDataType,
  FilterOperator,
  FilterPreset,
  FilterPresetSaveOptions,
  FilterPresetUpdateData,
  FilterRule,
  SavedFilterPreset,
} from './types';

// HOOKS

export { useTableFilters } from './hooks';

// FILTER FUNCTIONS

export { fuzzyFilter, smartFilterFn } from './filterFns';

// UTILITIES

export {
  formatFilterValue,
  getFilterDescription,
  getOperatorLabel,
  getOperatorsForDataType,
  validateFilterRule,
} from './utils';

// COMPONENTS

export type {
  AddFilterButtonProps,
  FilterChipProps,
  FilterChipsBarProps,
  FilterCreatorProps,
  FilterPresetsDropdownProps,
  PresetsListProps,
  SaveFilterPresetModalProps,
} from './components';
export {
  AddFilterButton,
  FilterChip,
  FilterChipsBar,
  FilterCreator,
  FilterPresetsDropdown,
  PresetsList,
  SaveFilterPresetModal,
} from './components';
