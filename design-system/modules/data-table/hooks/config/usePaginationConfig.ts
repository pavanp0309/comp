import { useMemo } from 'react';
import { getStoredNumber } from '@/modules/data-table/infra/persistence/storage';
import type { DataTableConfig } from '@/modules/data-table/types/table';

type PaginationFeature = NonNullable<DataTableConfig<unknown>['features']>['pagination'];

export interface UsePaginationConfigOptions {
  tableId: string;
  pagination: PaginationFeature;
}

export function usePaginationConfig({
  tableId,
  pagination,
}: UsePaginationConfigOptions): PaginationFeature {
  return useMemo(() => {
    // Read persisted page size/index on render (client-only safe)
    const rawStoredPageSize = getStoredNumber(`data-table-page-size:${tableId}`);
    const storedPageSize =
      rawStoredPageSize !== null && rawStoredPageSize > 0 ? rawStoredPageSize : null;
    const rawStoredPageIndex = getStoredNumber(`data-table-page-index:${tableId}`);
    const storedPageIndex =
      rawStoredPageIndex !== null && rawStoredPageIndex >= 0 ? rawStoredPageIndex : null;

    const base = pagination;
    if (base === false || base === undefined) return base;
    if (storedPageSize === null && storedPageIndex === null) return base;

    if (typeof base === 'object') {
      return {
        ...base,
        ...(storedPageSize !== null ? { pageSize: storedPageSize } : {}),
      };
    }

    return {
      ...(storedPageSize !== null ? { pageSize: storedPageSize } : {}),
    };
  }, [tableId, pagination]);
}
