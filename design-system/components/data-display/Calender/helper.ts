import { CalendarDate, parseDate, toCalendarDate } from '@internationalized/date';
import type { DateValue } from 'react-aria-components';

type ApiRange = {
  start: string;
  end: string;
};

export function convertToDateValueRanges(
  ranges: ApiRange[]
): { start: CalendarDate; end: CalendarDate }[] {
  return ranges.map((range) => ({
    start: normalizeDate(parseDate(range.start)),
    end: normalizeDate(parseDate(range.end)),
  }));
}

export function normalizeDate(date: DateValue): CalendarDate {
  if (date instanceof CalendarDate) return date;
  return toCalendarDate(date);
}

export function convertToCalendarDateRanges(
  ranges: ApiRange[]
): { start: CalendarDate; end: CalendarDate }[] {
  return ranges.map((range) => ({
    start: parseDate(range.start),
    end: parseDate(range.end),
  }));
}

export function parseApiDate(dateStr: string): CalendarDate {
  return parseDate(dateStr);
}
