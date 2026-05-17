import type { Cell } from '@tanstack/react-table';
import { type KeyboardEvent, type ReactElement, useCallback, useMemo, useRef } from 'react';
import { Button as AriaButton } from 'react-aria-components';
import { Button } from '@/components/core';
import { Popover, PopoverContent, PopoverFooter, PopoverHeader } from '@/components/overlays';
import { cn } from '@/utils';
import { useEditableCell } from '../hooks/useEditableCell';
import type { EditableCellConfig, EditableColumnMeta } from '../types';
import { getEditorType, getInputProps, getSelectOptions } from '../utils/editHelpers';
import { EditorInput } from './EditorInput';

const TRIGGER_CLASS =
  'cursor-pointer flex w-full max-w-full items-start text-left justify-start hover:bg-accent transition-colors duration-150 focus:outline-none';

const POPOVER_CLASS =
  'p-0 min-w-[280px] max-w-[360px] shadow-[0_10px_40px_-5px_rgba(0,0,0,0.25),0_0_0_1px_rgba(0,0,0,0.05)]';

export interface EditableCellProps<TData> {
  cell: Cell<TData, unknown>;
  config: EditableCellConfig<TData>;
}

export function EditableCell<TData>({ cell, config }: EditableCellProps<TData>): ReactElement {
  const valueAnchorRef = useRef<HTMLSpanElement>(null);

  const {
    isEditing,
    value,
    isSaving,
    isValidating,
    error,
    wasEdited,
    isEditable,
    displayValue,
    inputRef,
    startEdit,
    cancelEdit,
    saveEdit,
    handleBlur,
    handleChange,
  } = useEditableCell(cell, config);

  const editorType = getEditorType(cell);
  const inputProps = getInputProps(cell);
  const selectOptions = useMemo(
    () =>
      getSelectOptions(cell).map((option) => ({
        label: option.label,
        value: String(option.value),
      })),
    [cell]
  );
  const columnMeta = cell.column.columnDef.meta as EditableColumnMeta<TData, unknown> | undefined;
  const customEditor = columnMeta?.editor?.renderEditor;
  const columnName = String(cell.column.columnDef.header || cell.column.id);
  const subtitle = `Current: ${displayValue || '(empty)'}`;
  const hasChanges = value !== displayValue;
  const isBusy = isSaving || isValidating;

  const handleOpenChange = useCallback(
    (open: boolean) => {
      if (open) {
        startEdit();
      } else if (!isSaving) {
        cancelEdit();
      }
    },
    [isSaving, startEdit, cancelEdit]
  );

  const handleKeyDown = useCallback(
    (e: KeyboardEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      if (e.key === 'Enter' && editorType !== 'textarea') {
        e.preventDefault();
        saveEdit();
      } else if (e.key === 'Escape') {
        e.preventDefault();
        cancelEdit();
      }
    },
    [editorType, saveEdit, cancelEdit]
  );

  const handleInteractOutside = useCallback((element: Element) => {
    return !element.closest('[data-editor-popover]');
  }, []);

  const handleCustomEditorChange = useCallback(
    (nextValue: unknown) => handleChange(String(nextValue ?? '')),
    [handleChange]
  );

  // Non-editable cell - simple display
  if (!isEditable) {
    return <div className="whitespace-normal break-words">{displayValue}</div>;
  }

  // Editable cell with popover editor
  return (
    <Popover
      trigger={
        <AriaButton
          className={cn(
            TRIGGER_CLASS,
            wasEdited && config.highlightChanged && 'bg-success-50 animate-in fade-in duration-300'
          )}
          aria-label="Click to edit"
        >
          <span
            ref={valueAnchorRef}
            className="whitespace-normal break-words underline underline-offset-[3px] decoration-dashed decoration-gray-400/85 decoration-1"
          >
            {displayValue}
          </span>
        </AriaButton>
      }
      isOpen={isEditing}
      positioningRef={valueAnchorRef}
      onOpenChange={handleOpenChange}
      placement="bottom start"
      offset={5}
      showArrow
      className={POPOVER_CLASS}
      shouldCloseOnInteractOutside={handleInteractOutside}
    >
      <div data-editor-popover>
        <PopoverHeader title={`Editing ${columnName}`} subtitle={subtitle} />

        <PopoverContent padding="md">
          {customEditor ? (
            customEditor({
              value,
              onChange: handleCustomEditorChange,
              onCommit: saveEdit,
              onCancel: cancelEdit,
              row: cell.row,
              column: cell.column,
              error: error ?? undefined,
              isValidating,
            })
          ) : (
            <EditorInput
              editorType={editorType}
              value={value}
              onChange={handleChange}
              onKeyDown={handleKeyDown}
              onBlur={handleBlur}
              inputRef={inputRef}
              disabled={isBusy}
              error={error}
              inputProps={inputProps as Record<string, unknown>}
              selectOptions={selectOptions}
            />
          )}

          {error && (
            <div
              className="flex items-start gap-2 mt-3 text-xs text-error-700 bg-error-50 border border-error-100 rounded-md px-3 py-2 animate-in fade-in slide-in-from-top-1 duration-200"
              role="alert"
            >
              <svg className="w-4 h-4 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <title>Error</title>
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                  clipRule="evenodd"
                />
              </svg>
              <span className="flex-1 font-medium">{error}</span>
            </div>
          )}
        </PopoverContent>

        <PopoverFooter align="between">
          <div className="text-xs text-subtle">
            {hasChanges ? (
              <span className="flex items-center gap-1.5 text-warning font-medium">
                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                  <title>Unsaved changes</title>
                  <path
                    fillRule="evenodd"
                    d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
                    clipRule="evenodd"
                  />
                </svg>
                Unsaved
              </span>
            ) : null}
          </div>

          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" onClick={cancelEdit} isDisabled={isBusy}>
              Cancel
            </Button>

            <Button
              variant="primary"
              size="sm"
              onClick={saveEdit}
              isDisabled={isBusy || !hasChanges}
              className={cn((isBusy || !hasChanges) && 'cursor-not-allowed')}
            >
              {isBusy ? (
                <>
                  <svg
                    className="animate-spin -ml-0.5 mr-1.5 h-3.5 w-3.5"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <title>Loading</title>
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                  </svg>
                  {isValidating ? 'Validating...' : 'Saving...'}
                </>
              ) : (
                'Save'
              )}
            </Button>
          </div>
        </PopoverFooter>
      </div>
    </Popover>
  );
}
