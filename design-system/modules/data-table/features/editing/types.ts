/**
 * Cell Editing Types
 *
 * Leverages TanStack Table v8's built-in editing capabilities with enhanced validation and API integration
 */

import type { Column, Row } from '@tanstack/react-table';
import type {
  SerializableValidationRule as GlobalSerializableValidationRule,
  ValidationRuleInput as GlobalValidationRuleInput,
  ZodLikeSchema as GlobalZodLikeSchema,
} from '@/utils/validation';

export type EditorType =
  | 'text'
  | 'number'
  | 'email'
  | 'tel'
  | 'url'
  | 'date'
  | 'datetime-local'
  | 'select'
  | 'boolean'
  | 'textarea';

export type ZodLikeSchema = GlobalZodLikeSchema;

export type ValidationRule = ((value: unknown) => string | null) | ZodLikeSchema;

export type SerializableValidationRule = GlobalSerializableValidationRule;

export type ValidationRuleInput = GlobalValidationRuleInput;

export interface EditorConfig<TData = unknown, TValue = unknown> {
  type: EditorType;

  options?: Array<{ label: string; value: TValue }>;

  validation?: ValidationRuleInput;

  inputProps?:
    | React.InputHTMLAttributes<HTMLInputElement>
    | React.TextareaHTMLAttributes<HTMLTextAreaElement>
    | React.SelectHTMLAttributes<HTMLSelectElement>;

  asyncValidation?: (value: TValue, row: Row<TData>) => Promise<string | null>;

  renderEditor?: (props: EditorRenderProps<TData, TValue>) => React.ReactNode;

  disabled?: boolean | ((row: Row<TData>) => boolean);

  transformValue?: (value: TValue) => TValue;
}

export interface EditorRenderProps<TData = unknown, TValue = unknown> {
  value: TValue;
  onChange: (value: TValue) => void;
  onCommit: () => void;
  onCancel: () => void;
  row: Row<TData>;
  column: Column<TData, TValue>;
  error?: string;
  isValidating?: boolean;
}

export interface EditableColumnMeta<TData = unknown, TValue = unknown> {
  editor?: EditorConfig<TData, TValue>;

  editable?: boolean | ((row: Row<TData>) => boolean);
}

export interface EditableCellConfig<TData = unknown> {
  tableId?: string;
  onSave: (data: {
    row: TData;
    rowId?: string;
    rowIndex?: number;
    tableId?: string;
    columnId: string;
    oldValue: unknown;
    newValue: unknown;
  }) => Promise<void>;
  onError?: (error: Error) => void;
  onCancel?: (data: { row: TData; columnId: string; value: unknown }) => void;
  highlightChanged?: boolean;
}
