//TYPES

export type { DataTableProps } from '@/modules/data-table/types';

//MAIN COMPONENT

export { DataTable, DataTableModals, DataTableToolbar } from './DataTable';
export {
  SimpleDataTable,
  type SimpleDataTableConfig,
  type SimpleDataTableProps,
} from './SimpleDataTable';

//TABLE SUB-COMPONENTS

export { TableBody, TableFooter, TableHeader } from './TablePrimitives';

//SEARCH COMPONENT

export { TableSearch } from './TableSearch';

//SKELETON COMPONENTS (for Lazy Loading)

export {
  DataTableSkeleton,
  type DataTableSkeletonConfig,
  type DataTableSkeletonProps,
} from './skeletons';
