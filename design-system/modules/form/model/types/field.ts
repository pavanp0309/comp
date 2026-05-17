import type { ValidationRuleInput } from '@/utils/validation';
import type { FormResponsiveColumns, ValidationMode } from './layout';

export type FormFieldType =
  | 'hidden'
  | 'text'
  | 'textarea'
  | 'number'
  | 'radio'
  | 'select'
  | 'checkbox'
  | 'switch'
  | 'search'
  | 'multiselect'
  | 'duallist';

export interface FormCondition {
  field: string;
  equals?: unknown;
  notEquals?: unknown;
  in?: unknown[];
  notIn?: unknown[];
}

export interface FormSelectOption {
  label: string;
  value: string | number;
}

export interface FormFieldUiConfig {
  helperText?: string;
  width?: 'full' | 'auto' | 'content';
  colSpan?: FormResponsiveColumns;
  autoMove?: boolean;
  leftLabel?: string;
  rightLabel?: string;
}

export interface FormFieldSchema {
  name: string;
  label: string;
  type: FormFieldType;
  section?: string;
  defaultValue?: unknown;
  placeholder?: string;
  disabled?: boolean;
  readOnly?: boolean;
  options?: FormSelectOption[];
  validation?: ValidationRuleInput;
  validationMode?: ValidationMode;
  when?: FormCondition;
  ui?: FormFieldUiConfig;
}
