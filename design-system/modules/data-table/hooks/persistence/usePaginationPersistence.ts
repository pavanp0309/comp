import type { PaginationState, Updater } from '@tanstack/react-table';
import { useEffect, useRef } from 'react';
import type { View } from '@/modules/data-table/features/views/types';
import { getStoredNumber, setStoredNumber } from '@/modules/data-table/infra/persistence/storage';

interface UsePaginationPersistenceOptions {
  tableId: string;
  pagination: PaginationState;
  setPagination: (updater: Updater<PaginationState>) => void;
  currentView: View | null;
  globalFilter: string;
  columnFiltersLength: number;
}

const PAGE_SIZE_KEY_PREFIX = 'data-table-page-size:';
const PAGE_INDEX_KEY_PREFIX = 'data-table-page-index:';

function getPageSizeKey(tableId: string): string {
  return `${PAGE_SIZE_KEY_PREFIX}${tableId}`;
}

function getPageIndexKey(tableId: string): string {
  return `${PAGE_INDEX_KEY_PREFIX}${tableId}`;
}

export function usePaginationPersistence({
  tableId,
  pagination,
  setPagination,
  currentView,
  globalFilter,
  columnFiltersLength,
}: UsePaginationPersistenceOptions): void {
  const pageSizeKey = getPageSizeKey(tableId);
  const pageIndexKey = getPageIndexKey(tableId);

  // Persist page size and index per table to restore across refresh.
  useEffect(() => {
    if (pagination?.pageSize) {
      setStoredNumber(pageSizeKey, pagination.pageSize);
    }
    if (pagination?.pageIndex !== undefined) {
      setStoredNumber(pageIndexKey, pagination.pageIndex);
    }
  }, [pagination?.pageSize, pagination?.pageIndex, pageSizeKey, pageIndexKey]);

  const pageIndexHydratedRef = useRef(false);

  useEffect(() => {
    const storedSize = getStoredNumber(pageSizeKey);
    if (storedSize === null || storedSize <= 0) return;
    // Only apply if no active view or view doesn't specify page size
    if (!currentView || !currentView.pageSize) {
      setPagination((prev) =>
        prev.pageSize === storedSize ? prev : { ...prev, pageSize: storedSize }
      );
    }
  }, [pageSizeKey, currentView, setPagination]);

  useEffect(() => {
    if (pageIndexHydratedRef.current) return;
    if (globalFilter || columnFiltersLength > 0) return;
    const storedIndex = getStoredNumber(pageIndexKey);
    if (storedIndex === null || storedIndex < 0) return;
    setPagination((prev) =>
      prev.pageIndex === storedIndex ? prev : { ...prev, pageIndex: storedIndex }
    );
    pageIndexHydratedRef.current = true;
  }, [pageIndexKey, setPagination, globalFilter, columnFiltersLength]);
}
