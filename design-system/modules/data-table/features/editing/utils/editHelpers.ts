import type { Cell } from '@tanstack/react-table';
import type { EditableColumnMeta, EditorConfig } from '../types';

const EMPTY_INPUT_PROPS: Record<string, never> = {};
const EMPTY_SELECT_OPTIONS: Array<{ label: string; value: unknown }> = [];

/**
 * Helper utilities for editing
 *
 * Separation of Concerns: Pure utility functions, no state or side effects
 */

// Get editor configuration from column metadata
export const getEditorConfig = <TData>(cell: Cell<TData, unknown>) => {
  const meta = cell.column.columnDef.meta as EditableColumnMeta<TData, unknown> | undefined;
  return meta?.editor;
};

// Get editor type from configuration
export const getEditorType = <TData>(cell: Cell<TData, unknown>) => {
  const config = getEditorConfig(cell);
  return config?.type || 'text';
};

//Get input props from editor configuration
export const getInputProps = <TData>(cell: Cell<TData, unknown>) => {
  const config = getEditorConfig(cell) as EditorConfig<TData, unknown> | undefined;
  return config?.inputProps ?? EMPTY_INPUT_PROPS;
};

// Get select options from editor configuration
export const getSelectOptions = <TData>(cell: Cell<TData, unknown>) => {
  const config = getEditorConfig(cell) as EditorConfig<TData, unknown> | undefined;
  return config?.options ?? EMPTY_SELECT_OPTIONS;
};
