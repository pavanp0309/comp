import type { ReactElement, ReactNode } from 'react';
import type { TableAction } from '@/modules/data-table/types';
import { cn } from '@/utils';
import { DataTableActionButtons } from './DataTableActionButtons';

export interface DataTableTitleAreaProps {
  title?: string;
  description?: string;
  actions?: TableAction[];
  headerActions?: ReactNode;
}

export function DataTableTitleArea({
  title,
  description,
  actions,
  headerActions,
}: DataTableTitleAreaProps): ReactElement | null {
  const hasHeaderContent = Boolean(title || description || actions?.length || headerActions);
  const hasHeaderText = Boolean(title || description);

  // Do not render container markup if the header has no meaningful content.
  if (!hasHeaderContent) {
    return null;
  }

  return (
    <div className="data-table__header flex flex-col gap-4 border-b border-border pb-4 sm:flex-row sm:items-start sm:justify-between">
      <div className="data-table__header-content flex-1">
        {title && <h2 className="data-table__title text-xl font-semibold text-default">{title}</h2>}
        {description && (
          <p className="data-table__description text-sm text-subtle mt-1">{description}</p>
        )}
      </div>
      {(actions?.length || headerActions) && (
        <div
          className={cn(
            'data-table__header-actions flex shrink-0 flex-wrap items-center gap-3',
            hasHeaderText && 'pt-3 border-t border-border sm:pt-0 sm:pl-4 sm:border-t-0 sm:border-l'
          )}
        >
          <DataTableActionButtons actions={actions} />
          {headerActions}
        </div>
      )}
    </div>
  );
}
