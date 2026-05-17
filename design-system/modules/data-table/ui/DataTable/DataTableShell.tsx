import type { Table } from '@tanstack/react-table';
import type { ReactElement } from 'react';
import type { DataTableState } from '@/modules/data-table/types';
import { cn } from '@/utils';
import { DataTableContent } from './DataTableContent';
import { DataTableModals } from './DataTableModals';
import { DataTableTitleArea } from './DataTableTitleArea';
import { DataTableToolbar } from './DataTableToolbar';
import { useToolbarConfig } from './useToolbarConfig';

export type DataTableShellProps<TData> = DataTableState<TData> & {
  table: Table<TData>;
};

export function DataTableShell<TData>(props: DataTableShellProps<TData>): ReactElement {
  const { className, title, description, actions, headerActions, showToolbar, hasToolbarActions } =
    props;

  const hasHeaderActions = Boolean(actions?.length || headerActions);
  const shellClassName = cn(
    'data-table',
    'flex flex-col gap-2 bg-accent rounded-xl p-2 border border-border',
    className
  );

  // Normalize cross-feature toolbar props once before render.
  const { toolbarSearchProps, toolbarViewsProps, toolbarFiltersProps, toolbarColumnsProps } =
    useToolbarConfig(props);

  return (
    <div className={shellClassName}>
      <DataTableTitleArea title={title} description={description} />

      {(showToolbar || hasHeaderActions) && (
        <DataTableToolbar
          search={toolbarSearchProps}
          views={toolbarViewsProps}
          filters={toolbarFiltersProps}
          columns={toolbarColumnsProps}
          actions={actions}
          headerActions={headerActions}
          hasToolbarActions={hasToolbarActions}
        />
      )}

      <DataTableContent {...props} />

      <DataTableModals {...props} />
    </div>
  );
}
