import type { LucideIcon } from 'lucide-react';
import { type ReactElement, useState } from 'react';
import type { BadgeStyle } from '@/constants';
import { cn } from '@/utils';

const DEFAULT_BADGE_STYLE: BadgeStyle = {
  label: '',
  className: 'bg-muted text-soft',
};

const IMAGE_SIZE_CLASSES: Record<NonNullable<ImageCellProps['size']>, string> = {
  sm: 'w-12 h-12',
  md: 'w-16 h-16',
  lg: 'w-24 h-24',
};

const FILE_SIZE_UNITS = ['Bytes', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB'] as const;
const SHORT_DATE_FORMATTER = new Intl.DateTimeFormat('en-US');
const LONG_DATE_FORMATTER = new Intl.DateTimeFormat('en-US', {
  year: 'numeric',
  month: 'long',
  day: 'numeric',
});

const SECONDS_IN_MINUTE = 60;
const SECONDS_IN_HOUR = 3600;
const SECONDS_IN_DAY = 86400;
const SECONDS_IN_MONTH = 2592000;
const FILE_SIZE_BASE = 1024;
const FILE_SIZE_MIN_DECIMALS = 0;
const EMPTY_CELL_VALUE = '-';

function formatRelativeDuration(
  quantity: number,
  unit: 'minute' | 'hour' | 'day',
  isPast: boolean
): string {
  const unitLabel = quantity === 1 ? unit : `${unit}s`;
  return `${quantity} ${unitLabel} ${isPast ? 'ago' : 'from now'}`;
}

function formatRelativeDate(dateObj: Date): string {
  const now = new Date();
  const diffInSeconds = Math.floor((now.getTime() - dateObj.getTime()) / 1000);
  const absDiff = Math.abs(diffInSeconds);
  const isPast = diffInSeconds > 0;

  if (absDiff < SECONDS_IN_MINUTE) {
    return 'just now';
  }

  if (absDiff < SECONDS_IN_HOUR) {
    const mins = Math.floor(absDiff / SECONDS_IN_MINUTE);
    return formatRelativeDuration(mins, 'minute', isPast);
  }

  if (absDiff < SECONDS_IN_DAY) {
    const hours = Math.floor(absDiff / SECONDS_IN_HOUR);
    return formatRelativeDuration(hours, 'hour', isPast);
  }

  if (absDiff < SECONDS_IN_MONTH) {
    const days = Math.floor(absDiff / SECONDS_IN_DAY);
    return formatRelativeDuration(days, 'day', isPast);
  }

  return dateObj.toLocaleDateString('en-US');
}

function formatDatetime(dateObj: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${dateObj.getFullYear()}-${pad(dateObj.getMonth() + 1)}-${pad(dateObj.getDate())} ${pad(dateObj.getHours())}:${pad(dateObj.getMinutes())}:${pad(dateObj.getSeconds())}`;
}

function formatDateValue(dateObj: Date, format: NonNullable<DateCellProps['format']>): string {
  if (format === 'relative') {
    return formatRelativeDate(dateObj);
  }

  if (format === 'long') {
    return LONG_DATE_FORMATTER.format(dateObj);
  }

  if (format === 'datetime') {
    return formatDatetime(dateObj);
  }

  // short format - use explicit locale for SSR consistency
  return SHORT_DATE_FORMATTER.format(dateObj);
}

function isValidDate(date: Date): boolean {
  return !Number.isNaN(date.getTime());
}

function formatFileSizeValue(bytes: number, decimals: number): string {
  if (bytes === 0) {
    return '0 Bytes';
  }

  const safeDecimals = decimals < FILE_SIZE_MIN_DECIMALS ? FILE_SIZE_MIN_DECIMALS : decimals;
  const rawUnitIndex = Math.floor(Math.log(bytes) / Math.log(FILE_SIZE_BASE));
  const unitIndex = Math.min(rawUnitIndex, FILE_SIZE_UNITS.length - 1);
  const value = parseFloat((bytes / FILE_SIZE_BASE ** unitIndex).toFixed(safeDecimals));
  return `${value} ${FILE_SIZE_UNITS[unitIndex]}`;
}

export interface BadgeCellProps {
  value: string;
  badgeMap: Record<string, BadgeStyle>;
  uppercase?: boolean;
}

export const BadgeCell = ({ value, badgeMap, uppercase = false }: BadgeCellProps): ReactElement => {
  const badge = badgeMap[value] ?? { ...DEFAULT_BADGE_STYLE, label: value };
  return (
    <span
      className={cn(
        'inline-flex items-center px-2 py-1 rounded text-xs font-medium',
        uppercase && 'uppercase',
        badge.className
      )}
    >
      {badge.label}
    </span>
  );
};

export interface ColorCellProps {
  color: string;
  colorMap: Record<string, string>;
  showLabel?: boolean;
}

export const ColorCell = ({ color, colorMap, showLabel = true }: ColorCellProps): ReactElement => {
  const mapped = colorMap[color];
  const resolvedColor = mapped ?? color;
  const isCssColor = /^(#|rgb|hsl)/i.test(resolvedColor);

  return (
    <div className="flex items-center gap-2">
      {isCssColor ? (
        <div
          className="w-4 h-4 rounded-full border border-border"
          style={{ backgroundColor: resolvedColor }}
        />
      ) : (
        <div className={`w-4 h-4 rounded-full ${resolvedColor || 'bg-dim'}`} />
      )}
      {showLabel && <span className="text-sm">{color}</span>}
    </div>
  );
};

export interface IconTextCellProps {
  text?: string;
  icon: LucideIcon;
  iconSize?: number;
  iconClassName?: string;
  textClassName?: string;
  subtitle?: string;
}

export const IconTextCell = ({
  text,
  icon: Icon,
  iconSize = 16,
  iconClassName = 'text-subtle',
  textClassName = 'font-medium',
  subtitle,
}: IconTextCellProps): ReactElement => {
  return (
    <div className={cn('flex items-center gap-2', !text && 'justify-center')}>
      <Icon size={iconSize} className={iconClassName} />
      {text && (
        <div>
          <div className={textClassName}>{text}</div>
          {subtitle && <div className="text-xs text-subtle">{subtitle}</div>}
        </div>
      )}
    </div>
  );
};

export interface MonoTextCellProps {
  text: string | number;
  prefix?: string;
  suffix?: string;
  className?: string;
}

export const MonoTextCell = ({
  text,
  prefix,
  suffix,
  className,
}: MonoTextCellProps): ReactElement => {
  return (
    <span className={cn('font-mono text-xs text-subtle', className)}>
      {prefix}
      {text}
      {suffix}
    </span>
  );
};

export interface ImageCellProps {
  src?: string;
  alt: string;
  size?: 'sm' | 'md' | 'lg';
  fallbackImage?: string;
  fallbackText?: string;
}

export const ImageCell = ({
  src,
  alt,
  size = 'md',
  fallbackImage,
  fallbackText = 'No preview',
}: ImageCellProps): ReactElement => {
  const [failedSrc, setFailedSrc] = useState<string | undefined>(undefined);
  const [failedFallbackSrc, setFailedFallbackSrc] = useState<string | undefined>(undefined);

  const mainFailed = !src || src === failedSrc;
  const fallbackFailed = !fallbackImage || fallbackImage === failedFallbackSrc;
  const activeSrc = mainFailed ? (fallbackFailed ? undefined : fallbackImage) : src;

  return (
    <div className={cn(IMAGE_SIZE_CLASSES[size], 'rounded overflow-hidden bg-muted')}>
      {activeSrc ? (
        <img
          src={activeSrc}
          alt={alt}
          className="w-full h-full object-cover"
          onError={() => (mainFailed ? setFailedFallbackSrc(fallbackImage) : setFailedSrc(src))}
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center text-dim text-xs">
          {fallbackText}
        </div>
      )}
    </div>
  );
};

export interface PercentageCellProps {
  value: number;
  decimals?: number;
  className?: string;
}

export const PercentageCell = ({
  value,
  decimals = 0,
  className = 'text-sm',
}: PercentageCellProps): ReactElement => {
  return <span className={className}>{value.toFixed(decimals)}%</span>;
};

export interface DateCellProps {
  date: string | Date;
  format?: 'short' | 'long' | 'relative' | 'datetime';
  className?: string;
}

export const DateCell = ({
  date,
  format = 'short',
  className = 'text-sm',
}: DateCellProps): ReactElement => {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  if (!isValidDate(dateObj)) {
    return <span className={className}>{EMPTY_CELL_VALUE}</span>;
  }
  const formatted = formatDateValue(dateObj, format);

  return <span className={className}>{formatted}</span>;
};

export interface FileSizeCellProps {
  bytes: number;
  decimals?: number;
  className?: string;
}

export const FileSizeCell = ({
  bytes,
  decimals = 2,
  className = 'text-sm',
}: FileSizeCellProps): ReactElement => {
  return <span className={className}>{formatFileSizeValue(bytes, decimals)}</span>;
};
