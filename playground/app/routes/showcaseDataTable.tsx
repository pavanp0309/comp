import { RowActions } from '@d4ai/x1compoenents/data-display';
import {
  DataTable,
  type DataTableConfig,
  type TableDataResponse,
} from '@d4ai/x1compoenents/data-table';
import { FileText, Plus, Star } from 'lucide-react';
import { type Product, productColumns, products } from '../data/products';
import {
  type DealerStaffRow,
  dealerStaffColumns,
  dealerStaffData,
  type ListingStatusRow,
  listingStatusColumns,
  listingStatusData,
  type ServiceDateRow,
  serviceDateColumns,
  serviceDateData,
  type VehicleSpecRow,
  vehicleSpecColumns,
  vehicleSpecData,
} from '../data/showcase';
import type { Route } from './+types/datatable';

export function meta(_args: Route.MetaArgs) {
  return [
    { title: 'DataTable - Column Types Showcase' },
    {
      name: 'description',
      content: 'Showcase of DataTable column patterns and metadata options',
    },
  ];
}

export async function loader() {
  return {
    inventory: { data: products, columns: productColumns } as TableDataResponse<Product>,
    listings: {
      data: listingStatusData,
      columns: listingStatusColumns,
    } as TableDataResponse<ListingStatusRow>,
    vehicleSpecs: {
      data: vehicleSpecData,
      columns: vehicleSpecColumns,
    } as TableDataResponse<VehicleSpecRow>,
    services: {
      data: serviceDateData,
      columns: serviceDateColumns,
    } as TableDataResponse<ServiceDateRow>,
    staff: {
      data: dealerStaffData,
      columns: dealerStaffColumns,
    } as TableDataResponse<DealerStaffRow>,
  };
}

const handleListingStatusUpdate = async ({
  row,
  columnId,
  oldValue,
  newValue,
}: {
  row: { original: ListingStatusRow; index: number };
  tableId: string;
  columnId: string;
  oldValue: unknown;
  newValue: unknown;
}) => {
  console.log('Listing cell updated', { id: row.original.id, columnId, oldValue, newValue });
};

const listingsConfig: DataTableConfig<ListingStatusRow> = {
  features: {
    sorting: true,
    pagination: { pageSize: 10, pageSizeOptions: [5, 10, 20] },
    search: { placeholder: 'Search badge and color patterns...' },
    views: {
      enabled: true,
      activeViewId: 'all-patterns',
      initialViews: [
        {
          id: 'all-patterns',
          name: 'All Patterns',
          search: '',
          sorting: [],
          filters: [],
          columnVisibility: {},
          columnOrder: [
            'vehicle',
            'email',
            'listingStatus',
            'condition',
            'downloads',
            'exteriorHex',
            'exteriorName',
            'actions',
          ],
          pageSize: 10,
          createdAt: '12/12/2026',
          updatedAt: '12/12/2026',
        },
        {
          id: 'available-patterns',
          name: 'Available Patterns',
          search: '',
          sorting: [{ id: 'listingStatus', desc: false }],
          filters: [
            {
              id: 'listingStatus-available',
              columnId: 'listingStatus',
              operator: 'equals',
              value: 'available',
            },
          ],
          columnVisibility: {},
          columnOrder: [
            'vehicle',
            'email',
            'listingStatus',
            'condition',
            'downloads',
            'exteriorHex',
            'exteriorName',
            'actions',
          ],
          pageSize: 10,
          createdAt: new Date('2026-04-22T00:00:00.000Z').toISOString(),
          updatedAt: new Date('2026-04-22T00:00:00.000Z').toISOString(),
        },
      ],
      onViewSave: async (view, tableId) => {
        console.log('View saved', { tableId, view });
        return view;
      },
      onViewUpdate: async (viewId, updates, tableId) => {
        console.log('View updated', { tableId, viewId, updates });
      },
      onViewDelete: async (viewId, tableId) => {
        console.log('View deleted', { tableId, viewId });
      },
      onViewLoad: async (tableId) => {
        console.log('Views loaded', { tableId });
        return [];
      },
    },
    columnManager: {
      enabled: true,
      title: 'Columns',
      excludeColumnIds: ['actions'],
      enableReordering: true,
      enableVisibilityToggle: true,
      enableReset: true,
    },
    filterManager: {
      enabled: true,
      excludeColumnIds: ['actions'],
      enableQuickFilters: true,
      filterPresets: [
        {
          id: 'available-only',
          name: 'Available',
          description: 'Only rows with an available status',
          filters: [
            {
              id: 'listingStatus-available',
              columnId: 'listingStatus',
              operator: 'equals',
              value: 'available',
            },
          ],
          createdAt: new Date('2026-04-22T00:00:00.000Z').getTime(),
          updatedAt: new Date('2026-04-22T00:00:00.000Z').getTime(),
        },
        {
          id: 'high-downloads',
          name: 'High Downloads',
          description: 'Patterns with stronger engagement',
          filters: [
            {
              columnId: 'downloads',
              operator: 'greaterThan',
              value: 300,
            },
          ],
          createdAt: new Date('2026-04-22T00:00:00.000Z').getTime(),
          updatedAt: new Date('2026-04-22T00:00:00.000Z').getTime(),
        },
      ],
    },
  },
  layout: {
    density: 'comfortable',
    striped: true,
    hoverable: true,
  },
};

const baseConfig: DataTableConfig<unknown> = {
  features: {
    sorting: true,
    pagination: { pageSize: 10, pageSizeOptions: [5, 10, 20] },
  },
  layout: {
    density: 'comfortable',
    striped: true,
    hoverable: true,
  },
};

const inventoryConfig: DataTableConfig<Product> = {
  features: {
    sorting: true,
    pagination: { pageSize: 10, pageSizeOptions: [5, 10, 20, 50] },
    search: { placeholder: 'Search vehicles...' },
    views: true,
    columnManager: {
      excludeColumnIds: [],
      enableReordering: true,
      enableVisibilityToggle: true,
    },
    filterManager: {
      excludeColumnIds: [],
      enableQuickFilters: true,
    },
  },
  layout: {
    density: 'comfortable',
    striped: true,
    hoverable: true,
  },
};

function SectionHeading({ title, description }: { title: string; description: string }) {
  return (
    <div className="mb-4">
      <h2 className="text-lg font-semibold text-default">{title}</h2>
      <p className="text-sm text-subtle mt-0.5">{description}</p>
    </div>
  );
}

export default function DataTableDemo({ loaderData }: Route.ComponentProps) {
  const inventory = loaderData.inventory as TableDataResponse<Product>;
  const listings = loaderData.listings as TableDataResponse<ListingStatusRow>;
  const vehicleSpecs = loaderData.vehicleSpecs as TableDataResponse<VehicleSpecRow>;
  const services = loaderData.services as TableDataResponse<ServiceDateRow>;
  const staff = loaderData.staff as TableDataResponse<DealerStaffRow>;

  return (
    <div className="min-h-screen bg-accent">
      <div className="max-w-7xl mx-auto px-6 py-8 space-y-10">
        <div className="bg-card rounded-lg border border-border p-6">
          <DataTable
            data={listings}
            tableId="dt-listing-status"
            config={listingsConfig}
            editing={{
              onSave: handleListingStatusUpdate,
              onError: (error: Error) => console.error('Save failed:', error),
              onCancel: ({ columnId, value }) => console.log('Edit cancelled', { columnId, value }),
              highlightChanged: true,
            }}
            title="Badge and Color Columns"
            description="badge variants, custom badge styles, raw color values, and mapped colors"
            actions={[
              {
                label: 'Add Pattern',
                icon: Plus,
                onClick: () => console.log('Add pattern'),
              },
            ]}
            customRenderers={{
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
              actions: (_value, row) => (
                <RowActions
                  row={row}
                  visibleCount={3}
                  items={[
                    // Built-in RowActions types: view, edit, delete, clone, copy, open, suspend, archive, download.
                    // Use any other type with icon + label for a fully custom action.
                    {
                      type: 'edit',
                      onClick: (r: ListingStatusRow) => console.log('Edit', r.id),
                    },
                    {
                      type: 'view',
                      onClick: (r: ListingStatusRow) => console.log('View', r.id),
                    },
                    {
                      type: 'clone',
                      onClick: (r: ListingStatusRow) => console.log('Clone', r.id),
                    },
                    {
                      type: 'open',
                      onClick: (r: ListingStatusRow) => console.log('Open', r.id),
                    },
                    {
                      type: 'feature-listing',
                      icon: Star,
                      label: 'Feature listing',
                      onClick: (r: ListingStatusRow) => console.log('Feature listing', r.id),
                      disabled: (r: ListingStatusRow) => r.listingStatus === 'sold',
                      className: 'text-warning-700 hover:bg-warning-100',
                    },
                    {
                      type: 'inspection-report',
                      icon: FileText,
                      label: 'Inspection report',
                      onClick: (r: ListingStatusRow) => console.log('Inspection report', r.id),
                      className: 'text-info-700 hover:bg-info-100',
                    },
                    {
                      type: 'suspend',
                      onClick: (r: ListingStatusRow) => console.log('Suspend', r.id),
                    },
                    {
                      type: 'delete',
                      onClick: (r: ListingStatusRow) => console.log('Delete', r.id),
                    },
                  ]}
                />
              ),
            }}
          />
        </div>

        <div className="bg-card rounded-lg border border-border p-6">
          <DataTable
            data={inventory}
            tableId="dt-vehicle-inventory"
            config={inventoryConfig}
            title="Core Editable Columns"
            description="editable text, select badges, currency, routes, hidden fields, and table-level controls"
          />
        </div>

        <div className="bg-card rounded-lg border border-border p-6">
          <SectionHeading
            title="Number and Boolean Columns"
            description="number suffixes, currency, percentages, file sizes, and boolean values"
          />
          <DataTable
            data={vehicleSpecs}
            tableId="dt-vehicle-specs"
            config={baseConfig as DataTableConfig<VehicleSpecRow>}
          />
        </div>

        <div className="bg-card rounded-lg border border-border p-6">
          <SectionHeading
            title="Date and Icon Columns"
            description="date formats plus icon-only and labeled string icon patterns"
          />
          <DataTable
            data={services}
            tableId="dt-service-history"
            config={baseConfig as DataTableConfig<ServiceDateRow>}
          />
        </div>

        <div className="bg-card rounded-lg border border-border p-6">
          <SectionHeading
            title="Text, Image, and Route Columns"
            description="image, route links, className, single icon, per-value icons, iconSize, and formatter"
          />
          <DataTable
            data={staff}
            tableId="dt-dealer-staff"
            config={baseConfig as DataTableConfig<DealerStaffRow>}
          />
        </div>
      </div>
    </div>
  );
}
