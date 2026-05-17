import type { Table } from '@tanstack/react-table';
import type { ReactElement } from 'react';
import { memo } from 'react';
import type { DataTableState } from '@/modules/data-table/types';
import { cn } from '@/utils';
import { FilterChipsBar } from './featureBoundary';
import { TableBody, TableFooter, TableHeader } from './tableBoundary';

export interface DataTableContentProps<TData> extends DataTableState<TData> {
  table: Table<TData>;
}

export const DataTableContent = memo(function DataTableContent<TData>(
  props: DataTableContentProps<TData>
) {
  const {
    // 1. Filtering Logic
    showFilterManager,
    activeFilters,
    addFilter,
    removeFilter,
    updateFilter,
    clearAllFilters,
    filterPresets,
    setShowSavePresetModal,

    // 2. UI & Config
    config,
    isLoading,
    isPaginationEnabled,
    table,

    // 3. Columns & Data
    columns,
  } = props;
  const bordered = config?.layout?.bordered ?? false;
  const fullWidth = config?.layout?.fullWidth ?? true;
  const showActiveFilterChips = showFilterManager && activeFilters.length > 0;
  const shouldShowLoadingBar = Boolean(isLoading);
  const tableWidth = table.getTotalSize();
  const containerClassName = cn(
    'data-table__container',
    'overflow-hidden rounded-lg relative bg-background',
    bordered && 'border border-border'
  );
  const tableClassName = cn('data-table__table table-fixed border-collapse');
  const handleOpenSavePresetModal = () => {
    setShowSavePresetModal(true);
  };

  return (
    <>
      {showActiveFilterChips && (
        <FilterChipsBar
          filters={activeFilters}
          columns={columns}
          onAdd={addFilter}
          onRemove={removeFilter}
          onUpdate={updateFilter}
          onClear={clearAllFilters}
          onSaveAsPreset={handleOpenSavePresetModal}
          filterPresets={filterPresets}
        />
      )}

      <div className={containerClassName}>
        {shouldShowLoadingBar && (
          <div className="absolute top-0 left-0 right-0 z-20 h-0.5 bg-primary-100 overflow-hidden">
            <div className="h-full bg-primary-500 w-1/3 animate-pulse" />
          </div>
        )}

        <div className="overflow-auto">
          <table
            className={tableClassName}
            style={{
              width: fullWidth ? '100%' : tableWidth,
              minWidth: tableWidth,
            }}
          >
            <colgroup>
              {table.getVisibleLeafColumns().map((column) => (
                <col key={column.id} style={{ width: column.getSize() }} />
              ))}
            </colgroup>
            <TableHeader {...props} />
            <TableBody {...props} />
          </table>
        </div>
      </div>

      {isPaginationEnabled && <TableFooter {...props} />}
    </>
  );
}) as <TData>(props: DataTableContentProps<TData>) => ReactElement;
