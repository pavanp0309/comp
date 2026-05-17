/**
 * TableFooter Component
 *
 * Renders the table footer with pagination controls and record counts.
 */

import type { Table as TanStackTable } from '@tanstack/react-table';
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from 'lucide-react';
import type { ChangeEvent, MouseEvent, ReactElement } from 'react';
import { memo, useCallback, useEffect, useMemo, useState, useTransition } from 'react';
import type { DataTableState } from '@/modules/data-table/types';
import { cn } from '@/utils';

interface TableFooterProps<TData> extends Partial<DataTableState<TData>> {
  table: TanStackTable<TData>;
}
const EMPTY_PAGE_NUMBERS: (number | string)[] = [];
const DEFAULT_PAGE_SIZE_OPTIONS = [10, 25, 50, 100];
const ELLIPSIS = '...';

function clampPageIndex(nextIndex: number, pageCount: number): number {
  return Math.max(0, Math.min(pageCount - 1, nextIndex));
}

export const TableFooter = memo(function TableFooter<TData>(props: TableFooterProps<TData>) {
  const { table, pagination, config } = props;
  // Compute page info before render
  const { pageIndex, pageSize } = table.getState().pagination;
  const pageCount = table.getPageCount();
  const filteredRows = table.getFilteredRowModel().rows.length;

  const paginationSummary = useMemo(() => {
    const firstRow = filteredRows === 0 ? 0 : pageIndex * pageSize + 1;
    const lastRow = Math.min((pageIndex + 1) * pageSize, filteredRows);
    return `Showing ${firstRow}-${lastRow} of ${filteredRows}`;
  }, [pageIndex, pageSize, filteredRows]);

  const [optimisticPageIndex, setOptimisticPageIndex] = useState(pageIndex);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    setOptimisticPageIndex(pageIndex);
  }, [pageIndex]);
  const canPreviousPage = optimisticPageIndex > 0;
  const canNextPage = optimisticPageIndex < pageCount - 1;

  // Compute compact page numbers with useMemo
  const pageNumbers = useMemo(() => {
    const currentPage = optimisticPageIndex;
    if (pageCount <= 1) return EMPTY_PAGE_NUMBERS;

    if (pageCount <= 3) {
      const pages: number[] = [];
      for (let i = 0; i < pageCount; i++) {
        pages.push(i);
      }
      return pages;
    }

    const lastPage = pageCount - 1;

    if (currentPage <= 1) {
      const pages: (number | string)[] = [0, 1, ELLIPSIS, lastPage];
      return pages;
    }

    if (currentPage >= lastPage - 1) {
      const pages: (number | string)[] = [0, ELLIPSIS, lastPage - 1, lastPage];
      return pages;
    }

    const pages: (number | string)[] = [0];
    if (currentPage > 2) {
      pages.push(ELLIPSIS);
    } else {
      pages.push(1);
    }

    pages.push(currentPage);

    if (currentPage < lastPage - 2) {
      pages.push(ELLIPSIS);
    } else {
      pages.push(lastPage - 1);
    }

    pages.push(lastPage);
    return pages;
  }, [optimisticPageIndex, pageCount]);

  const pageSizeOptions = useMemo(() => {
    if (
      typeof config?.features?.pagination === 'object' &&
      config.features.pagination.pageSizeOptions
    ) {
      return config.features.pagination.pageSizeOptions;
    }

    return DEFAULT_PAGE_SIZE_OPTIONS;
  }, [config?.features?.pagination]);
  const currentPageSize = pagination?.pageSize ?? pageSize;
  const handlePageSizeChange = useCallback(
    (value: string) => {
      const nextPageSize = Number(value);
      if (!Number.isFinite(nextPageSize) || nextPageSize <= 0 || nextPageSize === currentPageSize) {
        return;
      }
      table.setPageSize(nextPageSize);
    },
    [table, currentPageSize]
  );
  const handlePageSizeSelectChange = (event: ChangeEvent<HTMLSelectElement>) => {
    handlePageSizeChange(event.target.value);
  };

  const handleSetPageIndex = (nextIndex: number) => {
    const clampedIndex = clampPageIndex(nextIndex, pageCount);
    if (clampedIndex === optimisticPageIndex) {
      return;
    }

    setOptimisticPageIndex(clampedIndex);
    startTransition(() => {
      table.setPageIndex(clampedIndex);
    });
  };

  const handlePrevious = () => {
    const nextIndex = clampPageIndex(optimisticPageIndex - 1, pageCount);
    handleSetPageIndex(nextIndex);
  };

  const handleNext = () => {
    const nextIndex = clampPageIndex(optimisticPageIndex + 1, pageCount);
    handleSetPageIndex(nextIndex);
  };

  const handlePageNumberClick = (event: MouseEvent<HTMLButtonElement>) => {
    const pageNumber = Number(event.currentTarget.dataset.page);
    if (!Number.isFinite(pageNumber)) {
      return;
    }
    handleSetPageIndex(pageNumber);
  };

  return (
    <div className="table-footer grid grid-cols-1 gap-3 pt-2 lg:grid-cols-[1fr_auto] lg:items-center">
      <div className="table-footer__summary flex flex-wrap items-center gap-3">
        <div className="data-table__info shrink-0">
          <div className="inline-flex items-center gap-2 h-8 px-3 rounded-lg border border-border bg-accent text-sm text-soft shadow-sm">
            <span className="whitespace-nowrap">{paginationSummary}</span>
          </div>
        </div>

        <select
          value={currentPageSize}
          onChange={handlePageSizeSelectChange}
          className="data-table__page-size-select px-3 py-1.5 rounded-md border border-border bg-card text-subtle text-sm cursor-pointer focus:outline-none transition-colors"
          aria-label="Rows per page"
        >
          {pageSizeOptions.map((size) => (
            <option key={size} value={size}>
              Show: {size}
            </option>
          ))}
        </select>
      </div>

      <div className="table-footer__pagination flex items-center gap-1 justify-start lg:justify-end">
        <button
          type="button"
          onClick={() => handleSetPageIndex(0)}
          disabled={!canPreviousPage || isPending}
          aria-label="First page"
          className={cn(
            'h-9 w-9 rounded-lg border border-border bg-card text-subtle flex items-center justify-center transition-colors cursor-pointer',
            canPreviousPage ? 'hover:bg-accent hover:text-default' : 'opacity-50 cursor-not-allowed'
          )}
        >
          <ChevronsLeft size={18} />
        </button>

        <button
          type="button"
          onClick={handlePrevious}
          disabled={!canPreviousPage || isPending}
          aria-label="Previous page"
          className={cn(
            'h-9 w-9 rounded-lg border border-border bg-card text-subtle flex items-center justify-center transition-colors cursor-pointer',
            canPreviousPage ? 'hover:bg-accent hover:text-default' : 'opacity-50 cursor-not-allowed'
          )}
        >
          <ChevronLeft size={18} />
        </button>

        {pageNumbers.map((page, index) => {
          if (page === '...') {
            return (
              <span
                key={`ellipsis-${index}`}
                className="h-9 w-9 rounded-lg border border-border bg-card text-subtle flex items-center justify-center"
              >
                ...
              </span>
            );
          }

          const pageNumber = page as number;
          const isActive = pageNumber === optimisticPageIndex;

          return (
            <button
              key={pageNumber}
              type="button"
              data-page={pageNumber}
              onClick={handlePageNumberClick}
              className={cn(
                'h-9 w-9 rounded-lg border border-border flex items-center justify-center text-sm font-semibold transition-colors cursor-pointer',
                isActive
                  ? 'bg-primary text-primary-foreground border-primary shadow-sm'
                  : 'bg-card text-soft hover:bg-accent'
              )}
              aria-label={`Page ${pageNumber + 1}`}
              aria-current={isActive ? 'page' : undefined}
            >
              {pageNumber + 1}
            </button>
          );
        })}

        <button
          type="button"
          onClick={handleNext}
          disabled={!canNextPage || isPending}
          aria-label="Next page"
          className={cn(
            'h-9 w-9 rounded-lg border border-border bg-card text-subtle flex items-center justify-center transition-colors cursor-pointer',
            canNextPage ? 'hover:bg-accent hover:text-default' : 'opacity-50 cursor-not-allowed'
          )}
        >
          <ChevronRight size={18} />
        </button>

        <button
          type="button"
          onClick={() => handleSetPageIndex(pageCount - 1)}
          disabled={!canNextPage || isPending}
          aria-label="Last page"
          className={cn(
            'h-9 w-9 rounded-lg border border-border bg-card text-subtle flex items-center justify-center transition-colors cursor-pointer',
            canNextPage ? 'hover:bg-accent hover:text-default' : 'opacity-50 cursor-not-allowed'
          )}
        >
          <ChevronsRight size={18} />
        </button>
      </div>
    </div>
  );
}) as <TData>(props: TableFooterProps<TData>) => ReactElement;
