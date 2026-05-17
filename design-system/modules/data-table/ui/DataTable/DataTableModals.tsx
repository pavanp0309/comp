import type { ColumnDef, Table } from '@tanstack/react-table';
import type { ReactElement } from 'react';
import { lazy, memo, Suspense, useMemo } from 'react';
import type { DataTableState } from '@/modules/data-table/types';
import type { FilterPresetSaveOptions, TableDensity, ViewCreateData } from './featureBoundary';

const EMPTY_COLUMN_LABELS: Record<string, string> = {};
const LazySaveFilterPresetModal = lazy(async () => {
  const mod = await import('@/modules/data-table/features/filters');
  return { default: mod.SaveFilterPresetModal };
});
const LazySaveViewModal = lazy(async () => {
  const mod = await import('@/modules/data-table/features/views');
  return { default: mod.SaveViewModal };
});

function buildColumnLabelMap<TData>(columns: ColumnDef<TData, unknown>[]): Record<string, string> {
  const labelMap: Record<string, string> = {};

  for (const column of columns) {
    const columnId =
      column.id ??
      ('accessorKey' in column && column.accessorKey ? String(column.accessorKey) : undefined);
    if (!columnId) {
      continue;
    }

    labelMap[columnId] = typeof column.header === 'string' ? column.header : columnId;
  }

  return labelMap;
}

interface DataTableModalsProps<TData> extends DataTableState<TData> {
  table: Table<TData>;
}

export const DataTableModals = memo(function DataTableModals<TData>(
  props: DataTableModalsProps<TData>
) {
  const {
    showViews,
    showSaveViewModal,
    setShowSaveViewModal,
    saveView,
    activeFilters,
    table,
    config,
    tableGlobalFilter: globalFilter,
    showFilterManager,
    showSavePresetModal,
    setShowSavePresetModal,
    columns,
    saveAsPreset,
  } = props;
  const saveViewDensity = config?.layout?.density as TableDensity | undefined;
  const shouldShowSavePresetModal = showFilterManager && showSavePresetModal;
  const shouldShowSaveViewModal = showViews && showSaveViewModal;

  const columnLabels = useMemo(() => {
    if (!shouldShowSavePresetModal) {
      return EMPTY_COLUMN_LABELS;
    }

    return buildColumnLabelMap(columns);
  }, [shouldShowSavePresetModal, columns]);

  const saveViewState = useMemo(() => {
    if (!shouldShowSaveViewModal) {
      return null;
    }

    const tableState = table.getState();
    return {
      filters: activeFilters,
      columnVisibility: tableState.columnVisibility,
      columnOrder: tableState.columnOrder,
      columnWidths: tableState.columnSizing,
      columnPinning: tableState.columnPinning,
      sorting: tableState.sorting,
      pageSize: tableState.pagination.pageSize,
      density: saveViewDensity,
      searchTerm: globalFilter ?? '',
    };
  }, [shouldShowSaveViewModal, table, activeFilters, saveViewDensity, globalFilter]);

  const handleSavePreset = (name: string, options?: FilterPresetSaveOptions) => {
    saveAsPreset(name, options);
    setShowSavePresetModal(false);
  };

  const handleSaveView = (viewData: ViewCreateData) => {
    saveView(viewData);
    setShowSaveViewModal(false);
  };

  const handleCloseSaveViewModal = () => {
    setShowSaveViewModal(false);
  };

  const handleCancelSavePreset = () => {
    setShowSavePresetModal(false);
  };

  if (!shouldShowSavePresetModal && !shouldShowSaveViewModal) {
    return null;
  }

  return (
    <>
      {/* Save Filter Preset Modal */}
      {shouldShowSavePresetModal && (
        <Suspense fallback={null}>
          <LazySaveFilterPresetModal
            isOpen
            filters={activeFilters}
            // Convert column definitions into stable id -> label map for modal display.
            columnLabels={columnLabels}
            onSave={handleSavePreset}
            onCancel={handleCancelSavePreset}
          />
        </Suspense>
      )}

      {/* Save View Modal */}
      {shouldShowSaveViewModal && saveViewState && (
        <Suspense fallback={null}>
          <LazySaveViewModal
            isOpen
            onClose={handleCloseSaveViewModal}
            onSave={handleSaveView}
            // Capture full table surface state used to create a reusable view.
            currentState={saveViewState}
          />
        </Suspense>
      )}
    </>
  );
}) as <TData>(props: DataTableModalsProps<TData>) => ReactElement;
