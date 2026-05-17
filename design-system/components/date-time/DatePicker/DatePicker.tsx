import { parseDate } from '@internationalized/date';
import { CalendarIcon } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { DateValue, RangeValue, ValidationResult } from 'react-aria-components';
import {
  DatePicker as AriaDatePicker,
  DateRangePicker as AriaDateRangePicker,
  Button,
  DateInput,
  DateSegment,
  Group,
  Label,
  Popover,
} from 'react-aria-components';

import { Calendar, RangeCalendar } from '@/components/data-display/Calender';

export interface ApiRange {
  start: string;
  end: string;
}

type DateRange = RangeValue<DateValue> | null;

const DEFAULT_CALENDAR_WIDTH = 280;

type BaseProps = {
  label?: string;
  description?: string;
  errorMessage?: string | ((validation: ValidationResult) => string);
  isDisabled?: boolean;
  minValue?: string;
  maxValue?: string;
  disabledRanges?: ApiRange[];
  className?: string;
};

export type SingleProps = BaseProps & {
  selectRange?: false;
  value?: string | null;
  defaultValue?: string | null;
  onChange?: (value: string | null) => void;
};

export type RangeProps = BaseProps & {
  selectRange: true;
  value?: ApiRange | null;
  defaultValue?: ApiRange | null;
  onChange?: (value: ApiRange | null) => void;
};

export type DatePickerProps = SingleProps | RangeProps;

const safeParse = (dateStr: string | undefined | null) => {
  if (!dateStr) return undefined;
  try {
    return parseDate(dateStr);
  } catch (_e) {
    return undefined;
  }
};

export function DatePicker(props: DatePickerProps) {
  const triggerRef = useRef<HTMLDivElement>(null);
  const [triggerWidth, setTriggerWidth] = useState<number>(0);

  const {
    label,
    description,
    errorMessage,
    isDisabled,
    minValue,
    maxValue,
    disabledRanges = [],
  } = props;

  const internalMin = safeParse(minValue);
  const internalMax = safeParse(maxValue);

  const isDateUnavailable = (date: DateValue) => {
    return disabledRanges.some((range) => {
      const start = safeParse(range.start);
      const end = safeParse(range.end);
      if (!start || !end) return false;
      return date.compare(start) >= 0 && date.compare(end) <= 0;
    });
  };

  useEffect(() => {
    if (!triggerRef.current) return;
    setTriggerWidth(triggerRef.current.offsetWidth);
    const observer = new ResizeObserver(() => {
      if (triggerRef.current) setTriggerWidth(triggerRef.current.offsetWidth);
    });
    observer.observe(triggerRef.current);
    return () => observer.disconnect();
  }, []);

  const inputContainerClasses = `flex items-center border rounded-md bg-card transition-colors overflow-hidden ${
    isDisabled
      ? ' data-[disabled]:bg-dim data-[disabled]:border-input data-[disabled]:cursor-not-allowed dark:data-[disabled]:bg-default-800 dark:data-[disabled]:border-default-800'
      : 'focus-within:ring-2 focus-within:ring-info-500 border-default-300'
  } ${errorMessage ? 'border-error-500' : ''}`;

  const renderContent = (isRange: boolean) => (
    <>
      {label && <Label className="font-medium text-default-700 text-xs mb-1 block">{label}</Label>}

      <Group ref={triggerRef} className={inputContainerClasses}>
        {/* FIX: slot is only used for Range. For Single, it must be undefined. */}
        <DateInput
          slot={isRange ? 'start' : undefined}
          className="flex-1 px-3 py-2 flex items-center min-w-0"
        >
          {(segment) => (
            <DateSegment
              segment={segment}
              className="px-0.5 outline-none focus:bg-info-100 rounded data-[placeholder]:text-default-400"
            />
          )}
        </DateInput>

        {isRange && (
          <>
            <span aria-hidden="true" className="text-default-400">
              {' '}
              –{' '}
            </span>
            <DateInput slot="end" className="flex-1 px-3 py-2 flex items-center min-w-0">
              {(segment) => (
                <DateSegment
                  segment={segment}
                  className="px-0.5 outline-none focus:bg-info-100 rounded data-[placeholder]:text-default-400"
                />
              )}
            </DateInput>
          </>
        )}

        <Button className="p-2 mr-1 text-default-400 hover:text-default-600 outline-none">
          <CalendarIcon className="w-4 h-4" />
        </Button>
      </Group>

      {description && <p className="text-[11px] text-default-500 mt-1">{description}</p>}
      {errorMessage && (
        <div className="text-[11px] text-error-600 mt-1">
          {typeof errorMessage === 'function' ? 'Invalid selection' : errorMessage}
        </div>
      )}

      <Popover
        triggerRef={triggerRef}
        placement="bottom start"
        className="rounded-xl border bg-card shadow-2xl p-3 z-50 overflow-hidden"
        style={{
          // Ensure the popover is at least as wide as the input (350px in your story)
          width:
            triggerWidth > 0
              ? Math.max(triggerWidth, DEFAULT_CALENDAR_WIDTH)
              : DEFAULT_CALENDAR_WIDTH,
        }}
      >
        <div className="w-full">
          {isRange ? (
            <RangeCalendar
              disabledRanges={disabledRanges}
              minValue={minValue}
              maxValue={maxValue}
            />
          ) : (
            <Calendar />
          )}
        </div>
      </Popover>
    </>
  );

  if (props.selectRange) {
    const { value, defaultValue, onChange, ...rest } = props;

    const rangeValue: DateRange = value
      ? (() => {
          const start = safeParse(value.start);
          const end = safeParse(value.end);
          return start && end ? { start, end } : null;
        })()
      : null;

    const rangeDefault: DateRange = defaultValue
      ? (() => {
          const start = safeParse(defaultValue.start);
          const end = safeParse(defaultValue.end);
          return start && end ? { start, end } : null;
        })()
      : null;

    return (
      <AriaDateRangePicker
        {...rest}
        value={rangeValue}
        defaultValue={rangeDefault}
        onChange={(val) => {
          onChange?.(
            val
              ? {
                  start: val.start.toString(),
                  end: val.end.toString(),
                }
              : null
          );
        }}
        minValue={internalMin}
        maxValue={internalMax}
        isDateUnavailable={isDateUnavailable}
        isDisabled={isDisabled}
        className="group flex flex-col w-full"
      >
        {renderContent(true)}
      </AriaDateRangePicker>
    );
  }

  const { value, defaultValue, onChange, ...rest } = props;

  return (
    <AriaDatePicker
      {...rest}
      value={safeParse(value)}
      defaultValue={safeParse(defaultValue)}
      onChange={(val) => {
        onChange?.(val ? val.toString() : null);
      }}
      minValue={internalMin}
      maxValue={internalMax}
      isDateUnavailable={isDateUnavailable}
      isDisabled={isDisabled}
      className="group flex flex-col w-full"
    >
      {renderContent(false)}
    </AriaDatePicker>
  );
}
