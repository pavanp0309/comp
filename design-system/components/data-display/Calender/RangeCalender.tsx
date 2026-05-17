import { parseDate } from '@internationalized/date';

import type {
  RangeCalendarProps as AriaRangeCalendarProps,
  DateValue,
  RangeValue,
} from 'react-aria-components';
import {
  CalendarGridHeader as AriaCalendarGridHeader,
  RangeCalendar as AriaRangeCalendar,
  CalendarCell,
  CalendarGrid,
  CalendarGridBody,
  CalendarHeaderCell,
  Text,
} from 'react-aria-components';
import { CalendarHeader } from './CalenderHeader';
import { normalizeDate } from './helper';

export interface RangeCalendarProps
  extends Omit<
    AriaRangeCalendarProps<DateValue>,
    'visibleDuration' | 'value' | 'defaultValue' | 'minValue' | 'maxValue'
  > {
  errorMessage?: string;
  // Accept strings for easier API usage
  disabledRanges?: { start: string; end: string }[];
  onDateChange?: (range: { start: string; end: string }) => void;
  value?: { start: string; end: string } | null;
  minValue?: string;
  maxValue?: string;
}

export function RangeCalendar({
  errorMessage,
  disabledRanges = [],
  onDateChange,
  className,
  value,
  minValue,
  maxValue,
  ...props
}: RangeCalendarProps) {
  const parsedValue = value
    ? { start: parseDate(value.start), end: parseDate(value.end) }
    : undefined;
  const parsedMin = minValue ? parseDate(minValue) : undefined;
  const parsedMax = maxValue ? parseDate(maxValue) : undefined;

  const isDateUnavailable = (date: DateValue) => {
    const d = normalizeDate(date);
    return disabledRanges.some((range) => {
      const start = parseDate(range.start);
      const end = parseDate(range.end);
      return d.compare(start) >= 0 && d.compare(end) <= 0;
    });
  };

  return (
    <AriaRangeCalendar
      {...props}
      value={parsedValue}
      minValue={parsedMin}
      maxValue={parsedMax}
      isDateUnavailable={isDateUnavailable}
      onChange={(range: RangeValue<DateValue>) => {
        onDateChange?.({
          start: range.start.toString(),
          end: range.end.toString(),
        });
      }}
      className={`font-sans w-full ${className ?? ''}`}
    >
      <CalendarHeader />

      <CalendarGrid className="border-collapse w-full table-fixed">
        <CalendarGridHeader />
        <CalendarGridBody>
          {(date) => (
            <CalendarCell
              date={date}
              className="group relative w-full h-10 outline-none select-none cursor-default 
            data-[selected]:bg-info-100 dark:data-[selected]:bg-default 
            
            data-[selection-start]:rounded-l-full 
            data-[selection-end]:rounded-r-full 
            
            [td:first-child_&]:data-[selected]:rounded-l-full 
            [td:last-child_&]:data-[selected]:rounded-r-full 
            
            data-[outside-month]:bg-transparent 
            focus-visible:z-20"
            >
              {({
                formattedDate,
                isSelected,
                isSelectionStart,
                isSelectionEnd,
                isDisabled,
                isUnavailable,
              }) => (
                <div className="flex items-center justify-center w-full h-full">
                  <span
                    className={`
                  relative flex items-center justify-center w-9 h-9 transition-colors z-10 rounded-full
                  ${isSelectionStart || isSelectionEnd ? 'bg-info-600 text-card shadow-sm' : ''}
                  ${
                    isSelected && !(isSelectionStart || isSelectionEnd)
                      ? 'text-info-900 dark:text-info-100'
                      : !isSelected
                        ? 'text-default-900 dark:text-default-100 hover:bg-soft-200 dark:hover:bg-soft-800'
                        : ''
                  }
                  ${isDisabled || isUnavailable ? 'text-dim dark:text-soft-600 cursor-not-allowed' : ''}
                `}
                  >
                    {formattedDate}
                  </span>
                </div>
              )}
            </CalendarCell>
          )}
        </CalendarGridBody>
      </CalendarGrid>

      {errorMessage && (
        <Text slot="errorMessage" className="mt-2 text-sm text-error-600">
          {errorMessage}
        </Text>
      )}
    </AriaRangeCalendar>
  );
}

function CalendarGridHeader() {
  return (
    <AriaCalendarGridHeader>
      {(day) => (
        <CalendarHeaderCell className="pb-2 text-xs font-semibold text-soft-500">
          {day}
        </CalendarHeaderCell>
      )}
    </AriaCalendarGridHeader>
  );
}
