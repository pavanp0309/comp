import type { CellContext, ColumnDef } from '@tanstack/react-table';
import type { LucideIcon } from 'lucide-react';
import * as LucideIcons from 'lucide-react';
import { Badge } from '@/components/core';
import {
  BadgeCell,
  ColorCell,
  DateCell,
  type DateCellProps,
  FileSizeCell,
  IconTextCell,
  ImageCell,
  MonoTextCell,
  PercentageCell,
} from './cellRenderers';
import type { ColumnRenderOptions, ColumnSchema } from './metadata';

type MetadataColumnDef<TData> = ColumnDef<TData, unknown>;
type AccessorKey<TData> = Extract<keyof TData, string>;
type CellValueContext = { getValue: () => unknown };
const EMPTY_BADGE_MAP: Record<string, { label: string; className: string }> = {};
const EMPTY_COLOR_MAP: Record<string, string> = {};
const EMPTY_RENDER_OPTIONS: ColumnRenderOptions = {};
const DEFAULT_IMAGE_SIZE: NonNullable<ColumnRenderOptions['size']> = 'md';
const COLUMN_MIN_SIZE = 100;
const COLUMN_MAX_SIZE = 350;
const CHECK_MARK = '\u2713';
const CROSS_MARK = '\u2717';

function toAccessorKey<TData>(key: string): AccessorKey<TData> {
  return key as AccessorKey<TData>;
}

function resolveIcon(iconName: string | undefined): LucideIcon | null {
  if (!iconName) {
    return null;
  }

  const iconCandidate = (LucideIcons as Record<string, unknown>)[iconName];
  return iconCandidate != null &&
    (typeof iconCandidate === 'function' || typeof iconCandidate === 'object')
    ? (iconCandidate as LucideIcon)
    : null;
}

function toDateFormat(format: ColumnRenderOptions['format']): DateCellProps['format'] | undefined {
  if (format === 'short' || format === 'long' || format === 'relative' || format === 'datetime') {
    return format;
  }

  return undefined;
}

function isNil(value: unknown): value is null | undefined {
  return value === null || value === undefined;
}

function resolveRoute(route: string, row: unknown): string {
  return route.replace(/\{(\w+)\}/g, (_, key) => {
    const r = row as Record<string, unknown>;
    return r[key] != null ? String(r[key]) : '';
  });
}

export function generateColumnsFromMetadata<TData = unknown>(
  metadata: ColumnSchema[]
): MetadataColumnDef<TData>[] {
  return metadata.map((col) => {
    const options = col.options ?? EMPTY_RENDER_OPTIONS;
    const base: MetadataColumnDef<TData> = {
      accessorKey: toAccessorKey<TData>(col.key),
      header: col.label,
      enableSorting: col.sortable !== false,
      enableHiding: col.visible !== false,
      meta: col.align ? { align: col.align } : undefined,
      minSize: COLUMN_MIN_SIZE,
      maxSize: COLUMN_MAX_SIZE,
    };

    if (col.hidden) {
      return {
        accessorKey: toAccessorKey<TData>(col.key),
        header: col.label,
        enableSorting: false,
        enableColumnFilter: false,
        enableGlobalFilter: false,
        meta: { hidden: true },
      } as MetadataColumnDef<TData>;
    }

    if (col.filterable !== false) {
      base.filterFn = 'smart' as MetadataColumnDef<TData>['filterFn'];
      base.meta = {
        ...base.meta,
        filterConfig: {
          type: mapTypeToFilterType(col.type),
        },
      };
    }

    if (col.edit) {
      base.meta = {
        ...base.meta,
        editable: true,
        editor: col.edit,
      };
    }

    if (options.truncate || options.lineClamp) {
      base.meta = {
        ...base.meta,
        cellOverflow: {
          truncate: true,
          lineClamp: options.lineClamp,
          tooltip: options.tooltip,
        },
      };
    }

    if (typeof col.width === 'number') {
      base.size = col.width;
    }

    const innerCell = createCellRenderer<TData>(col);

    if (col.route) {
      const route = col.route;
      base.cell = (ctx: CellContext<TData, unknown>) => {
        const href = resolveRoute(route, ctx.row.original);
        return (
          <a href={href} className="text-primary-500 hover:underline">
            {typeof innerCell === 'function' ? innerCell(ctx) : innerCell}
          </a>
        );
      };
    } else {
      base.cell = innerCell;
    }

    return base;
  });
}

function mapTypeToFilterType(type: string): string {
  switch (type) {
    case 'number':
    case 'currency':
    case 'percentage':
      return 'number';
    case 'date':
      return 'date';
    case 'boolean':
      return 'boolean';
    case 'badge':
    case 'color':
      return 'enum';
    default:
      return 'string';
  }
}

function createNumberRenderer(options: ColumnRenderOptions) {
  return ({ getValue }: CellValueContext) => {
    const value = getValue() as number;
    if (isNil(value)) return '-';
    return (
      <MonoTextCell
        text={value.toLocaleString()}
        prefix={options.prefix}
        suffix={options.suffix}
        className={options.className}
      />
    );
  };
}

function createStringIconRenderer(options: ColumnRenderOptions) {
  return ({ getValue }: CellValueContext) => {
    const raw = getValue();
    if (raw === null || raw === undefined || raw === '') return '-';

    const isBoolean = typeof raw === 'boolean';
    const key = String(raw);
    const iconEntry = options.icons?.[key];
    const iconName = (typeof iconEntry === 'object' ? iconEntry.icon : iconEntry) ?? options.icon;
    const iconClassName =
      (typeof iconEntry === 'object' ? iconEntry.className : undefined) ?? options.iconClassName;
    const IconComponent = resolveIcon(iconName);

    if (!IconComponent) return <span className={options.className}>{key}</span>;

    // explicit showText wins; boolean → icon only; string → icon + text
    const showText = options.showText ?? !isBoolean;
    const label = typeof iconEntry === 'object' ? iconEntry.label : undefined;
    const displayText = showText ? (label ?? (isBoolean ? undefined : key)) : undefined;

    return (
      <IconTextCell
        text={displayText}
        icon={IconComponent}
        iconSize={options.iconSize}
        iconClassName={iconClassName}
        textClassName={options.className}
      />
    );
  };
}

function createStringRenderer(options: ColumnRenderOptions) {
  if (options.icon || options.icons) return createStringIconRenderer(options);

  return ({ getValue }: CellValueContext) => {
    const raw = getValue();
    if (raw == null || raw === '') return '-';
    const value = String(raw);
    const formatted = options.formatter ? options.formatter(value) : value;
    return (
      <span className={options.className}>
        {options.prefix}
        {formatted}
        {options.suffix}
      </span>
    );
  };
}

function createBadgeRenderer(options: ColumnRenderOptions) {
  return ({ getValue }: CellValueContext) => {
    const raw = getValue();
    if (raw == null || raw === '') return '-';
    const value = String(raw);

    if (options.badges) {
      const variant = options.badges[value] ?? 'secondary';
      return <Badge variant={variant}>{options.uppercase ? value.toUpperCase() : value}</Badge>;
    }

    return (
      <BadgeCell
        value={value}
        badgeMap={options.badgeStyles ?? EMPTY_BADGE_MAP}
        uppercase={options.uppercase}
      />
    );
  };
}

function createColorRenderer(options: ColumnRenderOptions) {
  return ({ getValue }: CellValueContext) => {
    const value = getValue() as string;
    if (!value) return '-';
    return (
      <ColorCell
        color={value}
        colorMap={options.colors ?? EMPTY_COLOR_MAP}
        showLabel={options.showLabel}
      />
    );
  };
}

function createPercentageRenderer(options: ColumnRenderOptions) {
  return ({ getValue }: CellValueContext) => {
    const value = getValue() as number;
    if (isNil(value)) return '-';
    return (
      <PercentageCell value={value} decimals={options.decimals} className={options.className} />
    );
  };
}

function createDateRenderer(options: ColumnRenderOptions) {
  return ({ getValue }: CellValueContext) => {
    const value = getValue() as string | Date;
    if (value == null || value === '') return '-';
    return (
      <DateCell date={value} format={toDateFormat(options.format)} className={options.className} />
    );
  };
}

function createBooleanRenderer(options: ColumnRenderOptions) {
  return ({ getValue }: CellValueContext) => {
    const value = getValue() as boolean;
    return <span className={options.className}>{value ? CHECK_MARK : CROSS_MARK}</span>;
  };
}

function createCurrencyRenderer(options: ColumnRenderOptions) {
  // Formatter created once per column, not per render.
  const formatter = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: options.decimals ?? 2,
    maximumFractionDigits: options.decimals ?? 2,
  });

  return ({ getValue }: CellValueContext) => {
    const value = getValue() as number;
    if (isNil(value)) return '-';
    return <span className={options.className}>{formatter.format(value)}</span>;
  };
}

function createImageRenderer(options: ColumnRenderOptions, label: string) {
  return ({ getValue }: CellValueContext) => {
    const value = getValue() as string;
    return (
      <ImageCell
        src={value}
        alt={label}
        size={options.size ?? DEFAULT_IMAGE_SIZE}
        fallbackImage={options.fallbackImage}
        fallbackText={options.fallbackText}
      />
    );
  };
}

function createFilesizeRenderer(options: ColumnRenderOptions) {
  return ({ getValue }: CellValueContext) => {
    const value = getValue() as number;
    if (isNil(value)) return '-';
    return (
      <FileSizeCell bytes={value} decimals={options.decimals ?? 2} className={options.className} />
    );
  };
}

function createCellRenderer<TData>(
  col: ColumnSchema
): NonNullable<MetadataColumnDef<TData>['cell']> {
  const options = col.options ?? EMPTY_RENDER_OPTIONS;

  switch (col.type) {
    case 'number':
      return createNumberRenderer(options);
    case 'string':
      return createStringRenderer(options);
    case 'badge':
      return createBadgeRenderer(options);
    case 'color':
      return createColorRenderer(options);
    case 'percentage':
      return createPercentageRenderer(options);
    case 'date':
      return createDateRenderer(options);
    case 'boolean':
      return createBooleanRenderer(options);
    case 'currency':
      return createCurrencyRenderer(options);
    case 'image':
      return createImageRenderer(options, col.label);
    case 'filesize':
      return createFilesizeRenderer(options);
    default:
      return ({ getValue }: CellValueContext) => {
        const value = getValue();
        if (isNil(value)) return '-';
        return <span>{String(value)}</span>;
      };
  }
}
