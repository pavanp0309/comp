import { RowActions } from '@d4ai/x1compoenents/data-display';
import {
  DataTable,
  type DataTableConfig,
  type TableDataResponse,
} from '@d4ai/x1compoenents/data-table';
import { Download, FileText, ShieldCheck, Upload } from 'lucide-react';
import { type AssetRow, assetColumns, assets } from '~/data/full-table-data';

const tableData: TableDataResponse<AssetRow> = {
  data: assets,
  columns: assetColumns,
};

const tableConfig: DataTableConfig<AssetRow> = {
  features: {
    // Available: `defaultSorting`
    sorting: {
      defaultSorting: [{ id: 'createdAtRelative', desc: true }],
    },

    // Available: `pageSize`, `pageSizeOptions`
    pagination: {
      pageSize: 5,
      pageSizeOptions: [5, 10, 20, 50],
    },

    // Available: `placeholder`, `debounce`
    search: {
      placeholder: 'Search assets…',
      // debounce: 300,
    },

    // Available: `true` or `{ enabled, initialViews, activeViewId, onViewSave, onViewUpdate, onViewDelete, onViewLoad }`
    views: true,

    // Available: `enabled`, `title`, `excludeColumnIds`, `enableReordering`, `enableVisibilityToggle`, `enableReset`
    columnManager: {
      title: 'Asset Fields',
      excludeColumnIds: ['coverUrl', 'actions'],
      enableReordering: true,
      enableVisibilityToggle: true,
      enableReset: true,
    },

    // Available: `enabled`, `excludeColumnIds`, `enableQuickFilters`, `filterPresets`
    filterManager: {
      excludeColumnIds: [
        'id',
        'coverUrl',
        'profileSlug',
        'brandColor',
        'createdAtShort',
        'createdAtLong',
        'createdAtDatetime',
        'actions',
      ],
      enableQuickFilters: true,
    },
  },

  layout: {
    // Available: `'compact'`, `'comfortable'`, `'spacious'`
    density: 'comfortable',
    // Available: `striped`, `bordered`, `hoverable`, `stickyHeader`, `fullWidth`
    striped: true,
    hoverable: true,
  },

  // Available: `loading`, `loadingRows`, `emptyState`, `onRowClick`
  behavior: {},
};

export default function FullDataTablePage() {
  return (
    <main className="min-h-screen bg-accent">
      <div className="mx-auto max-w-350 px-6 py-8">
        <div className="mb-6 border-b border-border pb-5">
          <h1 className="text-2xl font-bold text-default">Full DataTable Showcase</h1>
          <p className="mt-1 text-sm text-subtle">
            One table — 19 unique columns covering every <code>ColumnSchema.type</code> and every{' '}
            <code>options</code> variant.
          </p>
        </div>

        <DataTable
          data={tableData}
          tableId="full-dt-showcase"
          config={tableConfig}
          editing={{
            onSave: async ({ row, columnId, oldValue, newValue }) => {
              console.log('Cell updated', {
                id: (row.original as AssetRow).id,
                columnId,
                oldValue,
                newValue,
              });
              // await fetch(`/api/assets/${row.original.id}`, {
              //   method: 'PATCH',
              //   body: JSON.stringify({ [columnId]: newValue }),
              // });
            },
            onError: (error) => console.error('Save failed:', error),
            onCancel: ({ columnId, value }) => console.log('Edit cancelled', { columnId, value }),
            highlightChanged: true,
          }}
          title="Digital Asset Library"
          description="19 unique columns · all types · all options · editing · views"
          actions={[
            {
              label: 'Export CSV',
              onClick: () => alert('Export CSV'),
              variant: 'outline',
              icon: Download,
            },
            { label: 'Upload', onClick: () => alert('Upload'), variant: 'primary', icon: Upload },
          ]}
          customRenderers={{
            actions: (_value, row) => (
              <RowActions
                row={row}
                visibleCount={3}
                items={[
                  // Built-in RowActions types: view, edit, delete, clone, copy, open, suspend, archive, download.
                  // Use any other type with icon + label for a fully custom action.
                  {
                    type: 'edit',
                    onClick: (r: AssetRow) => console.log('Edit', r.id),
                  },
                  {
                    type: 'view',
                    onClick: (r: AssetRow) => console.log('View', r.id),
                  },
                  {
                    type: 'clone',
                    onClick: (r: AssetRow) => console.log('Clone', r.id),
                  },
                  {
                    type: 'open',
                    onClick: (r: AssetRow) => console.log('Open', r.id),
                  },
                  {
                    type: 'approve-asset',
                    icon: ShieldCheck,
                    label: 'Approve asset',
                    onClick: (r: AssetRow) => console.log('Approve asset', r.id),
                    disabled: (r: AssetRow) => r.status === 'active',
                    className: 'text-success-700 hover:bg-success-100',
                  },
                  {
                    type: 'license-details',
                    icon: FileText,
                    label: 'License details',
                    onClick: (r: AssetRow) => console.log('License details', r.id),
                    className: 'text-info-700 hover:bg-info-100',
                  },
                  {
                    type: 'suspend',
                    onClick: (r: AssetRow) => console.log('Suspend', r.id),
                  },
                  {
                    type: 'delete',
                    onClick: (r: AssetRow) => console.log('Delete', r.id),
                  },
                ]}
              />
            ),
            name: (value, row) => {
              const asset = row as AssetRow;
              return (
                <div className="flex flex-col">
                  <span className="font-medium text-default">{String(value)}</span>
                  <span className="font-mono text-xs text-subtle">{asset.id}</span>
                </div>
              );
            },
            downloads: (value) => {
              const count = Number(value);
              const pct = Math.min(100, (count / 700) * 100);
              return (
                <div className="flex items-center gap-2">
                  <div className="h-1.5 w-16 overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full rounded-full bg-primary-500"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <span className="text-sm">{count.toLocaleString()}</span>
                </div>
              );
            },
          }}
        />
      </div>
    </main>
  );
}
