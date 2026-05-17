import {
  CalendarDate,
  CalendarDateTime,
  getLocalTimeZone,
  now,
  parseDate,
  parseDateTime,
  today,
  ZonedDateTime,
} from '@internationalized/date';

type DateInput = string | Date | CalendarDate | CalendarDateTime | ZonedDateTime;

function toDate(date: DateInput): Date {
  if (date instanceof Date) return date;
  if (typeof date === 'string') return new Date(date);
  if (date instanceof ZonedDateTime) return date.toDate();
  return (date as CalendarDate | CalendarDateTime).toDate(getLocalTimeZone());
}

/**
 * Format a date for display
 *
 * @param date - Date to format
 * @param options - Intl.DateTimeFormatOptions (default: 'Jan 1, 2025')
 */
export const formatDate = (date: DateInput, options?: Intl.DateTimeFormatOptions): string => {
  return new Intl.DateTimeFormat(
    'en-US',
    options ?? { month: 'short', day: 'numeric', year: 'numeric' }
  ).format(toDate(date));
};

/**
 * Format a date as relative time (e.g., "2 hours ago")
 */
export const formatRelativeTime = (date: DateInput): string => {
  const diff = toDate(date).getTime() - Date.now();
  const seconds = Math.round(diff / 1000);
  const minutes = Math.round(seconds / 60);
  const hours = Math.round(minutes / 60);
  const days = Math.round(hours / 24);

  const rtf = new Intl.RelativeTimeFormat('en-US', { numeric: 'auto' });

  if (Math.abs(seconds) < 60) return rtf.format(seconds, 'second');
  if (Math.abs(minutes) < 60) return rtf.format(minutes, 'minute');
  if (Math.abs(hours) < 24) return rtf.format(hours, 'hour');
  return rtf.format(days, 'day');
};

/**
 * Format date and time
 *
 * @param date - Date to format
 * @param options - Intl.DateTimeFormatOptions (default: 'Jan 1, 2025 3:45 PM')
 */
export const formatDateTime = (date: DateInput, options?: Intl.DateTimeFormatOptions): string => {
  return new Intl.DateTimeFormat(
    'en-US',
    options ?? {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    }
  ).format(toDate(date));
};

/**
 * Check if a date is in the past
 */
export const isPast = (date: DateInput): boolean => toDate(date) < new Date();

/**
 * Check if a date is in the future
 */
export const isFuture = (date: DateInput): boolean => toDate(date) > new Date();

/**
 * Get date range information
 */
export const getDateRange = (start: Date, end: Date) => ({
  start: parseDate(start.toISOString().slice(0, 10)),
  end: parseDate(end.toISOString().slice(0, 10)),
  diff: Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)),
});

/**
 * Check if two dates are the same day
 */
export const isSameDay = (date1: DateInput, date2: DateInput): boolean => {
  const d1 = toDate(date1);
  const d2 = toDate(date2);
  return (
    d1.getFullYear() === d2.getFullYear() &&
    d1.getMonth() === d2.getMonth() &&
    d1.getDate() === d2.getDate()
  );
};

/**
 * Get start of day (00:00:00)
 */
export const startOfDay = (date: DateInput): Date => {
  const d = toDate(date);
  d.setHours(0, 0, 0, 0);
  return d;
};

/**
 * Get end of day (23:59:59)
 */
export const endOfDay = (date: DateInput): Date => {
  const d = toDate(date);
  d.setHours(23, 59, 59, 999);
  return d;
};

// Re-export @internationalized/date types for consumers
export {
  CalendarDate,
  CalendarDateTime,
  ZonedDateTime,
  getLocalTimeZone,
  now,
  parseDate,
  parseDateTime,
  today,
};
