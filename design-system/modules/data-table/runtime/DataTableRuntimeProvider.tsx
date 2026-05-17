import type { DataTableRuntimeProviderProps, DataTableState } from '@/modules/data-table/types';
import { useDataTableRuntime } from './useDataTableRuntime';

export type { DataTableRuntimeProviderProps, DataTableState };

export function DataTableRuntimeProvider<TData>({
  children,
  ...props
}: DataTableRuntimeProviderProps<TData>) {
  const state = useDataTableRuntime(props);
  return children(state);
}
