// Handles rendering different input types with consistent styling
import type { ChangeEvent, KeyboardEvent, RefObject } from 'react';
import { memo } from 'react';
import { cn } from '@/utils';
import type { EditorType } from '../types';

type EditorInputElement = HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;

interface EditorInputProps {
  editorType: EditorType;
  value: string;
  onChange: (value: string) => void;
  onKeyDown: (e: KeyboardEvent<EditorInputElement>) => void;
  onBlur?: () => void;
  inputRef: RefObject<EditorInputElement | null>;
  disabled?: boolean;
  error?: string | null;
  inputProps?: Record<string, unknown>;
  selectOptions?: Array<{ value: string; label: string }>;
}

const INPUT_PLACEHOLDERS: Partial<Record<EditorType, string>> = {
  text: 'Enter text...',
  email: 'Enter email...',
  number: 'Enter number...',
  date: 'Select date...',
  'datetime-local': 'Select date and time...',
  tel: 'Enter phone...',
  url: 'Enter URL...',
};
const EMPTY_INPUT_PROPS: Record<string, unknown> = {};
const EMPTY_SELECT_OPTIONS: Array<{ value: string; label: string }> = [];

// Performance: Memoize to prevent re-renders when parent updates but props haven't changed
export const EditorInput = memo(function EditorInput({
  editorType,
  value,
  onChange,
  onKeyDown,
  onBlur,
  inputRef,
  disabled = false,
  error,
  inputProps = EMPTY_INPUT_PROPS,
  selectOptions = EMPTY_SELECT_OPTIONS,
}: EditorInputProps) {
  const inputPlaceholder = INPUT_PLACEHOLDERS[editorType] ?? `Enter ${editorType}...`;
  const inputClassName = cn(
    'w-full px-2.5 py-1.5 text-sm border rounded-md',
    'focus:outline-none transition-all duration-150',
    error ? 'border-error bg-error-50' : 'border-input bg-background',
    disabled && 'opacity-50 cursor-not-allowed bg-muted'
  );
  const handleInputChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    onChange(event.target.value);
  };
  const handleSelectChange = (event: ChangeEvent<HTMLSelectElement>) => {
    onChange(event.target.value);
  };

  // Select Dropdown
  if (editorType === 'select') {
    return (
      <select
        ref={inputRef as RefObject<HTMLSelectElement | null>}
        value={value}
        onChange={handleSelectChange}
        onKeyDown={onKeyDown}
        onBlur={onBlur}
        disabled={disabled}
        className={inputClassName}
        // biome-ignore lint/a11y/noAutofocus: intentional focus when editor opens
        autoFocus
        {...inputProps}
      >
        {selectOptions.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    );
  }

  // Textarea
  if (editorType === 'textarea') {
    return (
      <textarea
        ref={inputRef as RefObject<HTMLTextAreaElement | null>}
        value={value}
        onChange={handleInputChange}
        onKeyDown={onKeyDown}
        onBlur={onBlur}
        disabled={disabled}
        className={cn(inputClassName, 'min-h-[60px] resize-y')}
        placeholder="Enter text..."
        // biome-ignore lint/a11y/noAutofocus: intentional focus when editor opens
        autoFocus
        {...inputProps}
      />
    );
  }

  // Standard HTML5 Input Types
  return (
    <input
      ref={inputRef as RefObject<HTMLInputElement | null>}
      type={editorType}
      value={value}
      onChange={handleInputChange}
      onKeyDown={onKeyDown}
      onBlur={onBlur}
      disabled={disabled}
      className={inputClassName}
      placeholder={inputPlaceholder}
      // biome-ignore lint/a11y/noAutofocus: intentional focus when editor opens
      autoFocus
      {...inputProps}
    />
  );
});
