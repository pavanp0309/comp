import type { ReactNode } from 'react';
import type { DataTableProps } from '@/modules/data-table/types/table';
import type {
  DataTableFeatureState,
  DataTablePresentationState,
  DataTableRuntimeState,
} from './state-slices';

export type DataTableState<TData> = DataTablePresentationState<TData> &
  DataTableFeatureState &
  DataTableRuntimeState<TData>;

export type DataTableRuntimeProviderProps<TData> = DataTableProps<TData> & {
  children: (state: DataTableState<TData>) => ReactNode;
};
