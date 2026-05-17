/**
 * ValueInput Component
 *
 * Step 3: Enter filter value (dynamic based on data type)
 */

import { ChevronLeft } from 'lucide-react';
import type { ChangeEvent, KeyboardEvent } from 'react';
import { useCallback, useState } from 'react';
import { Button } from '@/components/core';
import type { FilterDataType, FilterOperator } from '@/modules/data-table/features/filters/types';
import { getOperatorLabel } from '@/modules/data-table/features/filters/utils';

const INPUT_BASE_CLASS =
  'w-full px-3 py-2 bg-background border border-input rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary-200';
const BACK_BUTTON_CLASS =
  'p-1 rounded hover:bg-accent focus:outline-none focus:ring-2 focus:ring-primary-200';
const LIST_OPERATORS: ReadonlySet<FilterOperator> = new Set(['in', 'notIn']);
const BETWEEN_SEPARATOR_CLASS = 'text-xs text-subtle text-center';

function parseNumberList(values: string[]): number[] {
  return values.map((item) => Number.parseFloat(item)).filter((item) => !Number.isNaN(item));
}

function parseNumberValue(value: string): number | null {
  const parsedValue = Number.parseFloat(value);
  return Number.isNaN(parsedValue) ? null : parsedValue;
}

function hasRequiredValues(value: string, isBetween: boolean, value2: string): boolean {
  if (value.trim() === '') return false;
  if (isBetween && value2.trim() === '') return false;
  return true;
}

export interface ValueInputProps {
  dataType: FilterDataType;
  operator: FilterOperator;
  columnLabel: string;
  onSubmit: (value: unknown) => void;
  onBack: () => void;
  onCancel: () => void;
}

/**
 * ValueInput - Value entry step
 */
export function ValueInput({
  dataType,
  operator,
  columnLabel,
  onSubmit,
  onBack,
  onCancel,
}: ValueInputProps) {
  const [value, setValue] = useState<string>('');
  const [value2, setValue2] = useState<string>(''); // For 'between' operator

  const operatorLabel = getOperatorLabel(operator);
  const isBetween = operator === 'between';
  const isListOperator = LIST_OPERATORS.has(operator);
  const isValid = hasRequiredValues(value, isBetween, value2);

  const parseListValues = useCallback(
    (): string[] =>
      value
        .split(',')
        .map((entry) => entry.trim())
        .filter((entry) => entry !== ''),
    [value]
  );

  const handleSubmit = useCallback(() => {
    let finalValue: unknown = value;

    if (isListOperator) {
      const values = parseListValues();
      if (values.length === 0) return;

      if (dataType === 'number') {
        const numbers = parseNumberList(values);
        if (numbers.length === 0) return;
        finalValue = numbers;
      } else {
        finalValue = values;
      }
    } else if (dataType === 'number') {
      if (isBetween) {
        const num1 = parseNumberValue(value);
        const num2 = parseNumberValue(value2);
        if (num1 === null || num2 === null) return;
        finalValue = [num1, num2];
      } else {
        const num = parseNumberValue(value);
        if (num === null) return;
        finalValue = num;
      }
    } else if (dataType === 'date') {
      if (isBetween) {
        finalValue = [new Date(value), new Date(value2)];
      } else {
        finalValue = new Date(value);
      }
    } else if (dataType === 'boolean') {
      finalValue = value === 'true';
    }

    onSubmit(finalValue);
  }, [value, value2, isBetween, isListOperator, dataType, parseListValues, onSubmit]);

  const handleValueChange = useCallback((event: ChangeEvent<HTMLInputElement>) => {
    setValue(event.target.value);
  }, []);

  const handleSecondValueChange = useCallback((event: ChangeEvent<HTMLInputElement>) => {
    setValue2(event.target.value);
  }, []);

  const handleBooleanValueChange = useCallback((event: ChangeEvent<HTMLSelectElement>) => {
    setValue(event.target.value);
  }, []);

  const handleTextInputKeyDown = useCallback(
    (event: KeyboardEvent<HTMLInputElement>) => {
      if (event.key === 'Enter' && isValid) {
        handleSubmit();
      }
    },
    [isValid, handleSubmit]
  );

  return (
    <div className="flex flex-col">
      <div className="px-2 py-1.5 border-b border-border flex items-center gap-2">
        <button type="button" onClick={onBack} className={BACK_BUTTON_CLASS} aria-label="Go back">
          <ChevronLeft className="h-4 w-4" />
        </button>
        <div className="flex-1">
          <h3 className="text-sm font-semibold text-default">{columnLabel}</h3>
          <p className="text-xs text-subtle">{operatorLabel}</p>
        </div>
      </div>

      <div className="p-3 space-y-3">
        {dataType === 'boolean' ? (
          <select
            value={value}
            onChange={handleBooleanValueChange}
            className={INPUT_BASE_CLASS}
            // biome-ignore lint/a11y/noAutofocus: intentional focus when filter opens
            autoFocus
          >
            <option value="">Select...</option>
            <option value="true">Yes</option>
            <option value="false">No</option>
          </select>
        ) : dataType === 'date' ? (
          <>
            <input
              type="date"
              value={value}
              onChange={handleValueChange}
              className={INPUT_BASE_CLASS}
              // biome-ignore lint/a11y/noAutofocus: intentional focus when filter opens
              autoFocus
            />
            {isBetween && (
              <>
                <div className={BETWEEN_SEPARATOR_CLASS}>and</div>
                <input
                  type="date"
                  value={value2}
                  onChange={handleSecondValueChange}
                  className={INPUT_BASE_CLASS}
                />
              </>
            )}
          </>
        ) : dataType === 'number' ? (
          <>
            <input
              type="number"
              value={value}
              onChange={handleValueChange}
              placeholder="Enter value..."
              className={INPUT_BASE_CLASS}
              // biome-ignore lint/a11y/noAutofocus: intentional focus when filter opens
              autoFocus
            />
            {isBetween && (
              <>
                <div className={BETWEEN_SEPARATOR_CLASS}>and</div>
                <input
                  type="number"
                  value={value2}
                  onChange={handleSecondValueChange}
                  placeholder="Enter value..."
                  className={INPUT_BASE_CLASS}
                />
              </>
            )}
          </>
        ) : (
          <>
            <input
              type="text"
              value={value}
              onChange={handleValueChange}
              placeholder={
                isListOperator ? 'Enter values separated by commas...' : 'Enter value...'
              }
              className={INPUT_BASE_CLASS}
              // biome-ignore lint/a11y/noAutofocus: intentional focus when filter opens
              autoFocus
              onKeyDown={handleTextInputKeyDown}
            />
            {isListOperator && (
              <p className="text-xs text-subtle">Example: value1, value2, value3</p>
            )}
          </>
        )}

        <div className="flex justify-end gap-2 pt-2">
          <Button variant="ghost" size="sm" onClick={onCancel}>
            Cancel
          </Button>
          <Button variant="primary" size="sm" onClick={handleSubmit} isDisabled={!isValid}>
            Apply
          </Button>
        </div>
      </div>
    </div>
  );
}
