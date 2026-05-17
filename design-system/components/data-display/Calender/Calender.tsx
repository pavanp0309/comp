import type { CalendarDate } from '@internationalized/date';

import type { CalendarProps as AriaCalendarProps, DateValue } from 'react-aria-components';
import {
  Calendar as AriaCalendar,
  CalendarGridHeader as AriaCalendarGridHeader,
  CalendarCell,
  CalendarGrid,
  CalendarGridBody,
  CalendarHeaderCell,
  Text,
} from 'react-aria-components';
import { CalendarHeader } from './CalenderHeader';

export interface CalendarProps extends Omit<AriaCalendarProps<DateValue>, 'visibleDuration'> {
  errorMessage?: string;
  onDateChange?: (date: DateValue) => void;
  disabledRanges?: { start: CalendarDate; end: CalendarDate }[];
  showMonthYearPickers?: boolean;
}

export function Calendar({
  errorMessage,
  className,
  onDateChange,
  disabledRanges = [],
  showMonthYearPickers = false,
  ...props
}: CalendarProps) {
  return (
    <AriaCalendar
      {...props}
      onChange={(date) => {
        onDateChange?.(date);
      }}
      firstDayOfWeek="sun"
      className={`flex flex-col font-sans w-full max-w-full ${className ?? ''}`}
    >
      <CalendarHeader />

      <CalendarGrid className="border-collapse w-full">
        <CalendarGridHeader />

        <CalendarGridBody>
          {(date) => (
            <CalendarCell
              date={date}
              className={({
                isSelected,
                isDisabled,
                isUnavailable,
                isOutsideMonth,
                isInvalid,
                isToday,
                isFocusVisible,
              }) => {
                // Base styles
                const classes = [
                  'relative w-9 h-9 flex items-center justify-center rounded-full text-sm outline-none transition-colors select-none',
                ];

                // Disabled takes highest priority
                if (isDisabled || isUnavailable) {
                  classes.push(
                    'text-dim dark:text-default-600 cursor-not-allowed pointer-events-none bg-transparent hover:bg-transparent'
                  );
                  return classes.join(' ');
                }

                // Selected
                if (isSelected) classes.push('bg-primary text-card');

                // Outside month
                if (isOutsideMonth) classes.push('text-default-400 dark:text-default-500');

                // Invalid
                if (isInvalid) classes.push('text-error-600 dark:text-error-400');

                // Focus
                if (isFocusVisible)
                  classes.push(
                    'ring-2 ring-primary-500 ring-offset-2 ring-offset-inverse dark:ring-offset-default-900'
                  );

                // Hover for non-disabled
                classes.push(
                  !isSelected
                    ? 'hover:bg-dim  dark:hover:bg-soft active:bg-default-300 dark:active:bg-default-600 cursor-pointer'
                    : ''
                );

                // Today indicator
                if (isToday && !isSelected) {
                  classes.push(
                    "after:absolute after:bottom-1 after:h-1 after:w-1 after:rounded-full after:bg-primary-600 after:content-['']"
                  );
                }

                return classes.join(' ');
              }}
            />
          )}
        </CalendarGridBody>
      </CalendarGrid>

      {errorMessage && (
        <Text slot="errorMessage" className="mt-2 text-sm text-error-600">
          {errorMessage}
        </Text>
      )}
    </AriaCalendar>
  );
}

function CalendarGridHeader() {
  return (
    <AriaCalendarGridHeader>
      {(day) => (
        <CalendarHeaderCell className="pb-2 text-xs font-semibold text-default-500">
          {day}
        </CalendarHeaderCell>
      )}
    </AriaCalendarGridHeader>
  );
}
