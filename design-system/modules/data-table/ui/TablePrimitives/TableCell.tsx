import { type Cell, flexRender } from '@tanstack/react-table';
import type { CSSProperties, ReactElement, ReactNode } from 'react';
import { memo } from 'react';
import { Tooltip } from '@/components/overlays';
import { cn } from '@/utils';

export type TableCellProps<TData> = {
  cell: Cell<TData, unknown>;
  paddingClass: string;
};

type CellOverflowMeta = {
  cellOverflow?: {
    truncate?: boolean;
    lineClamp?: number;
    tooltip?: boolean;
  };
};

function resolveLineClamp(value: unknown): number | undefined {
  if (typeof value !== 'number' || !Number.isFinite(value)) {
    return undefined;
  }

  return Math.max(1, Math.floor(value));
}

function getCellTitle(value: unknown): string | undefined {
  if (value === null || value === undefined) {
    return undefined;
  }

  if (typeof value === 'string') {
    return value || undefined;
  }

  if (typeof value === 'number' || typeof value === 'boolean' || typeof value === 'bigint') {
    return String(value);
  }

  return undefined;
}

function renderCellContent(
  content: ReactNode,
  meta: CellOverflowMeta | undefined,
  title: string | undefined,
  alignClass: string
): ReactNode {
  const overflow = meta?.cellOverflow;
  if (!overflow?.truncate && !overflow?.lineClamp) {
    return content;
  }

  const lineClamp = resolveLineClamp(overflow.lineClamp);
  const clampStyle: CSSProperties | undefined = lineClamp
    ? {
        display: '-webkit-box',
        WebkitBoxOrient: 'vertical',
        WebkitLineClamp: lineClamp,
      }
    : undefined;
  const clippedContent = (
    <div
      className={cn(
        'w-full min-w-0 overflow-hidden',
        alignClass,
        lineClamp ? 'whitespace-normal' : 'truncate'
      )}
      style={clampStyle}
      title={overflow.tooltip ? undefined : title}
    >
      {content}
    </div>
  );

  if (!overflow.tooltip || !title) {
    return clippedContent;
  }

  return (
    <div className="w-full min-w-0 overflow-hidden">
      <Tooltip
        content={title}
        delay={300}
        tooltipClassName="max-w-xs whitespace-normal break-words"
        triggerClassName="w-full min-w-0 overflow-hidden !justify-start"
        element={clippedContent}
      />
    </div>
  );
}

export const TableCell = memo(
  function TableCell<TData>({ cell, paddingClass }: TableCellProps<TData>) {
    const meta = cell.column.columnDef.meta as ({ align?: string } & CellOverflowMeta) | undefined;
    const align = meta?.align;
    const alignClass =
      align === 'center' ? 'text-center' : align === 'right' ? 'text-right' : 'text-left';
    const content = flexRender(cell.column.columnDef.cell, cell.getContext());
    const title = getCellTitle(cell.getValue());

    return (
      <td
        className={cn(
          'table-body__cell overflow-hidden text-sm text-default whitespace-normal wrap-break-word',
          paddingClass,
          alignClass
        )}
        style={{
          minWidth: cell.column.columnDef.minSize,
          maxWidth: cell.column.columnDef.maxSize,
        }}
      >
        {renderCellContent(content, meta, title, alignClass)}
      </td>
    );
  },
  (prev, next) => {
    return (
      prev.cell.getValue() === next.cell.getValue() &&
      prev.cell.column.id === next.cell.column.id &&
      prev.cell.column.columnDef === next.cell.column.columnDef &&
      prev.cell.column.getSize() === next.cell.column.getSize() &&
      prev.paddingClass === next.paddingClass
    );
  }
) as <TData>(props: TableCellProps<TData>) => ReactElement;
