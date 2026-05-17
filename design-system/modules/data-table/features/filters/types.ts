import type { ColumnFiltersState, Updater } from '@tanstack/react-table';

export type ColumnFiltersSetter = (updater: Updater<ColumnFiltersState>) => void;

export type FilterDataType = 'string' | 'number' | 'date' | 'boolean' | 'enum';

export type FilterOperator =
  | 'equals'
  | 'notEquals'
  | 'contains'
  | 'notContains'
  | 'startsWith'
  | 'endsWith'
  | 'greaterThan'
  | 'lessThan'
  | 'greaterThanOrEqual'
  | 'lessThanOrEqual'
  | 'between'
  | 'in'
  | 'notIn'
  | 'isEmpty'
  | 'isNotEmpty';

export interface FilterRule {
  id: string;
  columnId: string;
  operator: FilterOperator;
  value?: unknown;
  dataType: FilterDataType;
  isEnabled?: boolean;
}

export interface FilterPreset {
  id: string;
  name: string;
  description?: string;
  filters: Omit<FilterRule, 'id' | 'isEnabled'>[];
}

export interface SavedFilterPreset extends FilterPreset {
  createdAt: number;
  updatedAt: number;
}

export type FilterPresetSaveOptions = Partial<Pick<SavedFilterPreset, 'description'>>;

export type FilterPresetUpdateData = Partial<
  Pick<SavedFilterPreset, 'name' | 'description' | 'filters'>
>;
