import type { UseTableColumnsResult } from '@/modules/data-table/features/columns/hooks';
import type { UseDataTableStateResult } from '@/modules/data-table/features/views/hooks/useDataTableState';
import type { ViewActionsReturn } from '@/modules/data-table/features/views/hooks/useViewActions';
import type { TablePaginationState } from '@/modules/data-table/table';

export type DataTableOrchestrationState = UseDataTableStateResult;
export type DataTableColumnsState = UseTableColumnsResult;
export type DataTablePaginationState = TablePaginationState;
export type DataTableViewActionsState = ViewActionsReturn;
