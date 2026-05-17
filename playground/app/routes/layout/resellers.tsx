import { type RowAction, RowActions } from '@d4ai/x1compoenents/data-display';
import {
  type CustomCellRenderer,
  DataTable,
  type DataTableConfig,
  type TableDataResponse,
} from '@d4ai/x1compoenents/data-table';
import { FileText, ShieldCheck } from 'lucide-react';

export const handle = {
  crumbs: [{ label: 'Dashboard' }, { label: 'Resellers' }],
};

import { type Reseller, resellerColumns, resellers } from '~/data/resellers';

const tableData: TableDataResponse<Reseller> = {
  data: resellers,
  columns: resellerColumns,
};

const handleCellUpdate = async ({
  row,
  columnId,
  oldValue,
  newValue,
}: {
  row: { original: Reseller; index: number };
  tableId: string;
  columnId: string;
  oldValue: unknown;
  newValue: unknown;
}) => {
  console.log('Cell updated', { id: row.original.id, columnId, oldValue, newValue });
};

const tableConfig: DataTableConfig<Reseller> = {
  features: {
    search: {
      placeholder: 'Search resellers...',
    },
    views: true,
    filterManager: true,
    sorting: {
      defaultSorting: [{ id: 'name', desc: true }],
    },
  },
  layout: {
    density: 'compact',
    hoverable: true,
  },
};

export default function ResellersPage() {
  const rowActions: RowAction<Reseller>[] = [
    {
      type: 'delete',
      onClick: (r: Reseller) => console.log('Edit', r),
    },
    {
      type: 'view',
      onClick: (r: Reseller) => console.log('View', r),
    },
    {
      type: 'clone',
      onClick: (r: Reseller) => console.log('Clone', r),
    },
    {
      type: 'verify-partner',
      icon: ShieldCheck,
      label: 'Verify partner',
      onClick: (r: Reseller) => console.log('Verify partner', r),
      disabled: (r: Reseller) => r.verified,
      className: 'text-success-700 hover:bg-success-100',
    },
    {
      type: 'contract-review',
      icon: FileText,
      label: 'Review contract',
      onClick: (r: Reseller) => console.log('Review contract', r),
      className: 'text-info-700 hover:bg-info-100',
    },
    {
      type: 'suspend',
      onClick: (r: Reseller) => console.log('Suspend', r),
    },
    {
      type: 'delete',
      onClick: (r: Reseller) => console.log('Delete', r),
    },
  ];

  const actionsRenderer: CustomCellRenderer<Reseller> = (_value, row) => (
    <RowActions row={row} visibleCount={3} items={rowActions} />
  );

  return (
    <DataTable
      data={tableData}
      tableId="resellers-table"
      config={tableConfig}
      editing={{
        onSave: handleCellUpdate,
        onError: (error: Error) => console.error('Save failed:', error),
        onCancel: ({ columnId, value }) => console.log('Edit cancelled', { columnId, value }),
        highlightChanged: true,
      }}
      customRenderers={{
        actions: actionsRenderer,
      }}
    />
  );
}
