import { parseTime } from '@internationalized/date';
import { ClockIcon } from 'lucide-react';

import type {
  TimeFieldProps as ARATimeFieldProps,
  FieldErrorProps,
  LabelProps,
  TextProps,
  TimeValue,
} from 'react-aria-components';
import {
  FieldError as ARAFieldError,
  Label as ARALabel,
  TimeField as ARATimeField,
  DateInput as AriaDateInput,
  DateSegment,
  Group,
  Text,
} from 'react-aria-components';

export interface TimePickerProps<T extends TimeValue>
  extends Omit<ARATimeFieldProps<T>, 'onChange' | 'value' | 'defaultValue'> {
  label?: string;
  description?: string;
  errorMessage?: string;
  hourCycle?: 12 | 24;
  value?: T | string | null; // Accepts string from API
  defaultValue?: T | string | null; // Accepts string from API
  onTimeChange?: (value: T | null, amPm?: 'AM' | 'PM') => void;
}

export function TimePicker<T extends TimeValue>({
  label,
  description,
  errorMessage,
  hourCycle,
  onTimeChange,
  value,
  defaultValue,
  ...props
}: TimePickerProps<T>) {
  const handleInternalChange = (val: TimeValue | null) => {
    if (!onTimeChange) return;
    if (!val) {
      onTimeChange(null);
      return;
    }
    const hour = val.hour;
    const amPm = hour >= 12 ? 'PM' : 'AM';

    // Cast back to T here when calling your external prop
    onTimeChange(val as T, amPm);
  };

  const parseValue = (val: T | string | null | undefined): T | undefined => {
    if (typeof val === 'string' && val.length > 0) {
      try {
        return parseTime(val) as unknown as T;
      } catch (_e) {
        console.error('Invalid time string passed to TimePicker:', val);
        return undefined;
      }
    }
    return (val as T) || undefined;
  };

  return (
    <ARATimeField
      {...props}
      value={parseValue(value)}
      defaultValue={parseValue(defaultValue)}
      hourCycle={hourCycle}
      onChange={handleInternalChange}
      className={`${props.className ?? ''} flex flex-col gap-1 w-full`}
    >
      {label && <Label>{label}</Label>}

      <Group className="flex items-center h-10 border border-subtle-300 dark:border-subtle-700 rounded-md bg-card dark:bg-subtle-900 transition-colors focus-within:ring-2 focus-within:ring-info-500 data-[invalid]:border-error-500 data-[disabled]:bg-dim data-[disabled]:border-input data-[disabled]:cursor-not-allowed dark:data-[disabled]:bg-subtle-800 dark:data-[disabled]:border-subtle-800">
        <AriaDateInput className="flex-1 px-3 py-2 text-sm font-sans bg-transparent border-none outline-none flex items-baseline gap-0.5">
          {(segment) => (
            <DateSegment
              segment={segment}
              className={`px-0.5 rounded-sm outline-0 transition-colors ${
                segment.type === 'dayPeriod'
                  ? 'font-semibold text-subtle-500 dark:text-subtle-400 uppercase ml-1'
                  : 'text-subtle-800 dark:text-subtle-200'
              } data-[focused]:bg-info-600 data-[focused]:text-card`}
            />
          )}
        </AriaDateInput>

        <div className="flex items-center justify-center pr-3 text-subtle-400 pointer-events-none">
          <ClockIcon className="w-4 h-4" />
        </div>
      </Group>

      {description && <Description>{description}</Description>}
      {errorMessage && <FieldError>{errorMessage}</FieldError>}
    </ARATimeField>
  );
}
function Label(props: LabelProps) {
  return (
    <ARALabel
      {...props}
      className="font-sans text-sm text-subtle-600 dark:text-subtle-300 font-medium cursor-default w-fit"
    />
  );
}

function Description(props: TextProps) {
  return (
    <Text {...props} slot="description" className="text-xs text-subtle-500 dark:text-subtle-400" />
  );
}

function FieldError(props: FieldErrorProps) {
  return <ARAFieldError {...props} className="text-xs text-error-600 font-medium" />;
}
