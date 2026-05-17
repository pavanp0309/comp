import type { Cell } from '@tanstack/react-table';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { EditableCellConfig, EditableColumnMeta } from '../types';
import { coerceValue as coerceValueUtil } from '../utils/coerceValue';
import { getEditorType } from '../utils/editHelpers';
import { useCellValidation } from './useCellValidation';

const EDIT_HIGHLIGHT_DURATION_MS = 2000;
const INPUT_TYPES_WITH_SELECTION = new Set(['text', 'search', 'url', 'tel', 'password', 'email']);
const NOOP = () => {};

function resetEditingState(
  setIsEditing: (value: boolean) => void,
  setValue: (value: string) => void,
  clearError: () => void
) {
  setIsEditing(false);
  setValue('');
  clearError();
}

export function useEditableCell<TData>(
  cell: Cell<TData, unknown>,
  config: EditableCellConfig<TData>
) {
  const { onSave, onError, onCancel, tableId, highlightChanged } = config;
  const [isEditing, setIsEditing] = useState(false);
  const [value, setValue] = useState<string>('');
  const [isSaving, setIsSaving] = useState(false);
  const [isValidating, setIsValidating] = useState(false);
  const [wasEdited, setWasEdited] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const highlightTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const { validate, error, setError, clearError } = useCellValidation(cell);

  const currentValue = cell.getValue();
  const displayValue = String(currentValue ?? '');
  const columnMeta = cell.column.columnDef.meta as EditableColumnMeta<TData, unknown> | undefined;
  const editorConfig = columnMeta?.editor;
  const isEditable = columnMeta?.editable === true;
  const editorType = getEditorType(cell);

  // Auto-focus when editing starts (without selecting text)
  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();

      // Move cursor to end of text (only for text-based inputs that support selection)
      const inputType = inputRef.current.type;
      const supportsSelection = INPUT_TYPES_WITH_SELECTION.has(inputType);

      if (supportsSelection && 'setSelectionRange' in inputRef.current) {
        try {
          const length = String(inputRef.current.value).length;
          inputRef.current.setSelectionRange(length, length);
        } catch (_e) {}
      }
    }
  }, [isEditing]);

  useEffect(() => {
    return () => {
      if (highlightTimeoutRef.current) {
        clearTimeout(highlightTimeoutRef.current);
        highlightTimeoutRef.current = null;
      }
    };
  }, []);

  const startEdit = useCallback(() => {
    if (!isEditable || isEditing) return;
    setValue(displayValue);
    clearError();
    setIsEditing(true);
  }, [isEditable, isEditing, displayValue, clearError]);

  const cancelEdit = useCallback(() => {
    if (onCancel) {
      onCancel({
        row: cell.row.original,
        columnId: cell.column.id,
        value: currentValue,
      });
    }

    resetEditingState(setIsEditing, setValue, clearError);
  }, [onCancel, cell, currentValue, clearError]);

  const saveEdit = useCallback(async () => {
    if (value === displayValue) {
      cancelEdit();
      return;
    }

    if (!validate(value)) {
      return;
    }

    const coercedValue = coerceValueUtil(value, editorType);

    if (editorType === 'number' && coercedValue === null && value) {
      clearError();
      validate(value);
      return;
    }

    const finalValue = editorConfig?.transformValue
      ? editorConfig.transformValue(coercedValue)
      : coercedValue;

    if (editorConfig?.asyncValidation) {
      setIsValidating(true);
      clearError();
      try {
        const asyncError = await editorConfig.asyncValidation(finalValue, cell.row);
        if (asyncError) {
          setError(asyncError);
          return;
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Validation failed');
        return;
      } finally {
        setIsValidating(false);
      }
    }

    setIsSaving(true);
    clearError();

    try {
      await onSave({
        row: cell.row.original,
        rowId: String(cell.row.id),
        rowIndex: cell.row.index,
        tableId,
        columnId: cell.column.id,
        oldValue: currentValue,
        newValue: finalValue,
      });

      resetEditingState(setIsEditing, setValue, clearError);
      setWasEdited(true);

      if (highlightChanged) {
        if (highlightTimeoutRef.current) {
          clearTimeout(highlightTimeoutRef.current);
        }
        highlightTimeoutRef.current = setTimeout(() => {
          setWasEdited(false);
          highlightTimeoutRef.current = null;
        }, EDIT_HIGHLIGHT_DURATION_MS);
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to save';

      setError(errorMessage);

      if (onError) {
        onError(err instanceof Error ? err : new Error(errorMessage));
      }
    } finally {
      setIsSaving(false);
    }
  }, [
    value,
    displayValue,
    validate,
    clearError,
    onSave,
    onError,
    tableId,
    highlightChanged,
    editorConfig,
    cell,
    currentValue,
    cancelEdit,
    editorType,
    setError,
  ]);

  const handleChange = useCallback(
    (newValue: string) => {
      setValue(newValue);
      clearError();
    },
    [clearError]
  );

  return {
    // State
    isEditing,
    value,
    isSaving,
    isValidating,
    error,
    wasEdited,
    isEditable,
    displayValue,
    inputRef,

    // Actions
    startEdit,
    cancelEdit,
    saveEdit,
    handleBlur: NOOP,
    handleChange,
  };
}
