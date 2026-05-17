import type { ColumnDef, FilterFnOption } from '@tanstack/react-table';
import type { LucideIcon } from 'lucide-react';
import type { BadgeStyle } from '@/constants';
import {
  BadgeCell,
  ColorCell,
  DateCell,
  FileSizeCell,
  IconTextCell,
  ImageCell,
  MonoTextCell,
  PercentageCell,
} from './cellRenderers';

type AccessorKey<T> = Extract<keyof T, string>;

type AccessorCell<T, TValue> = NonNullable<ColumnDef<T, TValue>['cell']>;
const DEFAULT_THUMBNAIL_COLUMN_ID = 'thumbnail';

function toAccessorKey<T>(accessor: keyof T): AccessorKey<T> {
  return accessor as AccessorKey<T>;
}

const COLUMN_MIN_SIZE = 100;
const COLUMN_MAX_SIZE = 350;

function createAccessorColumn<T, TValue>(
  config: AccessorColumnConfigBase<T>,
  cell: AccessorCell<T, TValue>
): ColumnDef<T, TValue> {
  const { accessor, header, ...rest } = config;

  return {
    minSize: COLUMN_MIN_SIZE,
    maxSize: COLUMN_MAX_SIZE,
    ...rest,
    accessorKey: toAccessorKey(accessor),
    header,
    cell,
  };
}

function formatOptionalValue<TValue>(
  value: TValue,
  formatter?: (value: TValue) => string
): string | TValue {
  return formatter ? formatter(value) : value;
}

interface CommonColumnBehavior<T> {
  filterFn?: FilterFnOption<T>;
  meta?: ColumnDef<T, unknown>['meta'];
  enableSorting?: boolean;
  enableHiding?: boolean;
}

interface AccessorColumnConfigBase<T> extends CommonColumnBehavior<T> {
  accessor: keyof T;
  header: string;
}

export interface BadgeColumnConfig<T> extends AccessorColumnConfigBase<T> {
  badgeMap: Record<string, BadgeStyle>;
  uppercase?: boolean;
}

export function createBadgeColumn<T>(config: BadgeColumnConfig<T>): ColumnDef<T> {
  const { badgeMap, uppercase, ...baseConfig } = config;

  return createAccessorColumn(baseConfig, ({ getValue }) => (
    <BadgeCell value={getValue<string>()} badgeMap={badgeMap} uppercase={uppercase} />
  ));
}

export interface ColorColumnConfig<T> extends AccessorColumnConfigBase<T> {
  colorMap: Record<string, string>;
  showLabel?: boolean;
}

export function createColorColumn<T>(config: ColorColumnConfig<T>): ColumnDef<T> {
  const { colorMap, showLabel, ...baseConfig } = config;

  return createAccessorColumn(baseConfig, ({ getValue }) => (
    <ColorCell color={getValue<string>()} colorMap={colorMap} showLabel={showLabel} />
  ));
}

export interface IconTextColumnConfig<T> extends AccessorColumnConfigBase<T> {
  icon: LucideIcon;
  iconSize?: number;
  iconClassName?: string;
  textClassName?: string;
  getSubtitle?: (row: T) => string | undefined;
}

export function createIconTextColumn<T>(config: IconTextColumnConfig<T>): ColumnDef<T> {
  const { icon, iconSize, iconClassName, textClassName, getSubtitle, ...baseConfig } = config;

  return createAccessorColumn(baseConfig, ({ getValue, row }) => (
    <IconTextCell
      text={getValue<string>()}
      icon={icon}
      iconSize={iconSize}
      iconClassName={iconClassName}
      textClassName={textClassName}
      subtitle={getSubtitle?.(row.original)}
    />
  ));
}

export interface MonoTextColumnConfig<T> extends AccessorColumnConfigBase<T> {
  prefix?: string;
  suffix?: string;
  className?: string;
  formatter?: (value: number | string) => string;
}

export function createMonoTextColumn<T>(config: MonoTextColumnConfig<T>): ColumnDef<T> {
  const { prefix, suffix, className, formatter, ...baseConfig } = config;

  return createAccessorColumn(baseConfig, ({ getValue }) => {
    const value = getValue<number | string>();
    const formatted = formatOptionalValue(value, formatter);

    return <MonoTextCell text={formatted} prefix={prefix} suffix={suffix} className={className} />;
  });
}

export interface ImageColumnConfig<T> extends CommonColumnBehavior<T> {
  id?: string;
  header: string;
  getImageSrc: (row: T) => string | undefined;
  getAlt: (row: T) => string;
  size?: 'sm' | 'md' | 'lg';
  fallbackImage?: string;
  fallbackText?: string;
}

export function createImageColumn<T>(config: ImageColumnConfig<T>): ColumnDef<T> {
  const { id, header, getImageSrc, getAlt, size, fallbackImage, fallbackText, ...rest } = config;

  return {
    minSize: COLUMN_MIN_SIZE,
    maxSize: COLUMN_MAX_SIZE,
    ...rest,
    id: id ?? DEFAULT_THUMBNAIL_COLUMN_ID,
    header,
    cell: ({ row }) => (
      <ImageCell
        src={getImageSrc(row.original)}
        alt={getAlt(row.original)}
        size={size}
        fallbackImage={fallbackImage}
        fallbackText={fallbackText}
      />
    ),
    enableSorting: false,
  };
}

export interface TextColumnConfig<T> extends AccessorColumnConfigBase<T> {
  className?: string;
  formatter?: (value: string) => string;
}

export function createTextColumn<T>(config: TextColumnConfig<T>): ColumnDef<T> {
  const { className, formatter, ...baseConfig } = config;

  return createAccessorColumn(baseConfig, ({ getValue }) => {
    const value = getValue<string>();
    const formatted = formatOptionalValue(value, formatter);
    return <span className={className}>{formatted}</span>;
  });
}

export interface PercentageColumnConfig<T> extends AccessorColumnConfigBase<T> {
  decimals?: number;
  className?: string;
}

export function createPercentageColumn<T>(config: PercentageColumnConfig<T>): ColumnDef<T> {
  const { decimals, className, ...baseConfig } = config;

  return createAccessorColumn(baseConfig, ({ getValue }) => (
    <PercentageCell value={getValue<number>()} decimals={decimals} className={className} />
  ));
}

export interface DateColumnConfig<T> extends AccessorColumnConfigBase<T> {
  format?: 'short' | 'long' | 'relative' | 'datetime';
  className?: string;
}

export function createDateColumn<T>(config: DateColumnConfig<T>): ColumnDef<T> {
  const { format, className, ...baseConfig } = config;

  return createAccessorColumn(baseConfig, ({ getValue }) => (
    <DateCell date={getValue<string | Date>()} format={format} className={className} />
  ));
}

export interface FileSizeColumnConfig<T> extends AccessorColumnConfigBase<T> {
  decimals?: number;
  className?: string;
}

export function createFileSizeColumn<T>(config: FileSizeColumnConfig<T>): ColumnDef<T> {
  const { decimals, className, ...baseConfig } = config;

  return createAccessorColumn(baseConfig, ({ getValue }) => (
    <FileSizeCell bytes={getValue<number>()} decimals={decimals} className={className} />
  ));
}
