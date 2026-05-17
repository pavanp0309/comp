import type { Meta, StoryObj } from '@storybook/react-vite';
import { FileText, ShieldCheck } from 'lucide-react';
import { RowActions } from '@/components/data-display';
import type {
  ColumnSchema,
  CustomCellRenderer,
  DataTableConfig,
  TableDataResponse,
} from '@/modules/data-table';
import { DataTable } from '@/modules/data-table';

type VehicleSpecRow = {
  id: number;
  name: string;
  mileage: number;
  price: number;
  dealerDiscount: number;
  brochureSize: number;
  certified: boolean;
  actions: string;
};

const vehicleSpecData: VehicleSpecRow[] = [
  {
    id: 1,
    name: '2023 Toyota Camry XSE',
    mileage: 12400,
    price: 32500,
    dealerDiscount: 8.5,
    brochureSize: 2097152,
    certified: true,
    actions: 'row-actions',
  },
  {
    id: 2,
    name: '2023 Ford F-150 Lariat',
    mileage: 8200,
    price: 58900,
    dealerDiscount: 5.0,
    brochureSize: 3145728,
    certified: true,
    actions: 'row-actions',
  },
  {
    id: 3,
    name: '2022 Honda CR-V Sport',
    mileage: 31500,
    price: 24900,
    dealerDiscount: 12.0,
    brochureSize: 1572864,
    certified: false,
    actions: 'row-actions',
  },
  {
    id: 4,
    name: '2024 BMW 3 Series 330i',
    mileage: 3100,
    price: 47200,
    dealerDiscount: 2.5,
    brochureSize: 4194304,
    certified: true,
    actions: 'row-actions',
  },
  {
    id: 5,
    name: '2023 Tesla Model Y LR',
    mileage: 9800,
    price: 52990,
    dealerDiscount: 0.0,
    brochureSize: 5242880,
    certified: false,
    actions: 'row-actions',
  },
];

const vehicleSpecColumns: ColumnSchema[] = [
  { key: 'id', label: 'Hidden ID', type: 'number', hidden: true },
  { key: 'name', label: 'Text', type: 'string', sortable: true },
  {
    key: 'mileage',
    label: 'Number (Suffix)',
    type: 'number',
    sortable: true,
    options: { suffix: ' mi' },
  },
  {
    key: 'price',
    label: 'Currency',
    type: 'currency',
    sortable: true,
    align: 'right',
    options: { decimals: 1 },
  },
  {
    key: 'dealerDiscount',
    label: 'Percentage',
    type: 'percentage',
    sortable: true,
    options: { decimals: 1 },
  },
  {
    key: 'brochureSize',
    label: 'File Size',
    type: 'filesize',
    sortable: true,
    options: { decimals: 1 },
  },
  { key: 'certified', label: 'Boolean', type: 'boolean', sortable: true },
  {
    key: 'actions',
    label: 'Actions',
    type: 'string',
    sortable: false,
    filterable: false,
    width: 180,
  },
];

type ListingStatusRow = {
  id: number;
  vehicle: string;
  email: string;
  listingStatus: string;
  condition: string;
  downloads: number;
  exteriorHex: string;
  exteriorName: string;
  actions: string;
};

const listingStatusData: ListingStatusRow[] = [
  {
    id: 1,
    vehicle: '2024 Mercedes-Benz C300',
    email: 'c300@patterns.dev',
    listingStatus: 'available',
    condition: 'excellent',
    downloads: 342,
    exteriorHex: '#1e293b',
    exteriorName: 'obsidian',
    actions: 'row-actions',
  },
  {
    id: 2,
    vehicle: '2023 Audi Q5 Premium',
    email: 'audi-q5@patterns.dev',
    listingStatus: 'reserved',
    condition: 'good',
    downloads: 91,
    exteriorHex: '#dc2626',
    exteriorName: 'red',
    actions: 'row-actions',
  },
  {
    id: 3,
    vehicle: '2022 Porsche Macan S',
    email: 'macan-s@patterns.dev',
    listingStatus: 'sold',
    condition: 'good',
    downloads: 615,
    exteriorHex: '#f5f5f5',
    exteriorName: 'white',
    actions: 'row-actions',
  },
  {
    id: 4,
    vehicle: '2023 Jeep Wrangler Rubicon',
    email: 'wrangler@patterns.dev',
    listingStatus: 'incoming',
    condition: 'excellent',
    downloads: 0,
    exteriorHex: '#15803d',
    exteriorName: 'green',
    actions: 'row-actions',
  },
  {
    id: 5,
    vehicle: '2024 Rivian R1T',
    email: 'rivian-r1t@patterns.dev',
    listingStatus: 'on-hold',
    condition: 'fair',
    downloads: 28,
    exteriorHex: '#2563eb',
    exteriorName: 'blue',
    actions: 'row-actions',
  },
  {
    id: 6,
    vehicle: '2023 Lexus RX 350',
    email: 'lexus-rx@patterns.dev',
    listingStatus: 'available',
    condition: 'excellent',
    downloads: 487,
    exteriorHex: '#92400e',
    exteriorName: 'bronze',
    actions: 'row-actions',
  },
];

const listingStatusColumns: ColumnSchema[] = [
  {
    key: 'vehicle',
    label: 'Text',
    type: 'string',
    sortable: true,
    edit: {
      type: 'text',
      validation: [{ kind: 'required', message: 'Text is required' }],
    },
  },
  {
    key: 'email',
    label: 'Email',
    type: 'string',
    sortable: true,
    edit: {
      type: 'email',
      validation: [
        { kind: 'required', message: 'Email is required' },
        { kind: 'email', message: 'Enter a valid email address' },
      ],
      inputProps: {
        placeholder: 'name@example.com',
        maxLength: 80,
      },
    },
  },
  {
    key: 'listingStatus',
    label: 'Badge (Variants)',
    type: 'badge',
    sortable: true,
    edit: {
      type: 'select',
      options: [
        { label: 'Available', value: 'available' },
        { label: 'Reserved', value: 'reserved' },
        { label: 'Sold', value: 'sold' },
        { label: 'Incoming', value: 'incoming' },
        { label: 'On Hold', value: 'on-hold' },
      ],
    },
    options: {
      badges: {
        available: 'success',
        reserved: 'warning',
        sold: 'error',
        incoming: 'info',
        'on-hold': 'secondary',
      },
      uppercase: true,
    },
  },
  {
    key: 'condition',
    label: 'Badge (Custom Styles)',
    type: 'badge',
    sortable: true,
    options: {
      badgeStyles: {
        excellent: {
          label: 'Excellent',
          className: 'bg-emerald-100 text-emerald-700 font-semibold',
        },
        good: { label: 'Good', className: 'bg-blue-100 text-blue-700' },
        fair: { label: 'Fair', className: 'bg-yellow-100 text-yellow-700' },
        poor: { label: 'Poor', className: 'bg-red-100 text-destructive' },
      },
    },
  },
  {
    key: 'downloads',
    label: 'Number (Custom Renderer)',
    type: 'number',
    sortable: true,
  },
  {
    key: 'exteriorHex',
    label: 'Color (Raw Value)',
    type: 'color',
    options: { showLabel: true },
  },
  {
    key: 'exteriorName',
    label: 'Color (Mapped)',
    type: 'color',
    options: {
      showLabel: true,
      colors: {
        obsidian: '#1e293b',
        red: '#dc2626',
        white: '#f5f5f5',
        green: '#15803d',
        blue: '#2563eb',
        bronze: '#92400e',
      },
    },
  },
  {
    key: 'actions',
    label: 'Actions',
    type: 'string',
    sortable: false,
    filterable: false,
    width: 180,
  },
];

const meta = {
  title: 'DataTable/DataTable',
  component: DataTable,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
  },
} satisfies Meta<typeof DataTable>;

export default meta;
type Story = StoryObj<typeof DataTable>;

export const VehicleSpecs: Story = {
  parameters: {
    docs: {
      source: {
        code: `import { RowActions } from '@d4ai/x1compoenents/data-display';
import { DataTable, type TableDataResponse, type ColumnSchema } from '@d4ai/x1compoenents/data-table';
import { FileText, ShieldCheck } from 'lucide-react';

type VehicleSpecRow = {
  id: number;
  name: string;
  mileage: number;
  price: number;
  dealerDiscount: number;
  brochureSize: number;
  certified: boolean;
  actions: string;
};

const vehicleSpecData: VehicleSpecRow[] = [
  { id: 1, name: '2023 Toyota Camry XSE', mileage: 12400, price: 32500, dealerDiscount: 8.5, brochureSize: 2097152, certified: true },
  { id: 2, name: '2023 Ford F-150 Lariat', mileage: 8200, price: 58900, dealerDiscount: 5.0, brochureSize: 3145728, certified: true },
  { id: 3, name: '2022 Honda CR-V Sport', mileage: 31500, price: 24900, dealerDiscount: 12.0, brochureSize: 1572864, certified: false },
  { id: 4, name: '2024 BMW 3 Series 330i', mileage: 3100, price: 47200, dealerDiscount: 2.5, brochureSize: 4194304, certified: true },
  { id: 5, name: '2023 Tesla Model Y LR', mileage: 9800, price: 52990, dealerDiscount: 0.0, brochureSize: 5242880, certified: false },
];

const vehicleSpecColumns: ColumnSchema[] = [
  { key: 'id', label: 'Hidden ID', type: 'number', hidden: true },
  { key: 'name', label: 'Text', type: 'string', sortable: true },
  { key: 'mileage', label: 'Number (Suffix)', type: 'number', sortable: true, options: { suffix: ' mi' } },
  { key: 'price', label: 'Currency', type: 'currency', sortable: true, align: 'right', options: { decimals: 1 } },
  { key: 'dealerDiscount', label: 'Percentage', type: 'percentage', sortable: true, options: { decimals: 1 } },
  { key: 'brochureSize', label: 'File Size', type: 'filesize', sortable: true, options: { decimals: 1 } },
  { key: 'certified', label: 'Boolean', type: 'boolean', sortable: true },
];

export function VehicleSpecsTable() {
  const data: TableDataResponse<VehicleSpecRow> = {
    data: vehicleSpecData,
    columns: vehicleSpecColumns,
  };

  const config = {
    features: {
      sorting: true,
      pagination: { pageSize: 10, pageSizeOptions: [5, 10, 20] },
      columnManager: { enableVisibilityToggle: true },
    },
  };

  return (
    <DataTable
      data={data}
      tableId="vehicle-specs"
      title="Vehicle Specs"
      config={config}
      customRenderers={{
        actions: (_value, row) => (
          <RowActions
            row={row}
            visibleCount={3}
            items={[
              // Built-in RowActions types: view, edit, delete, clone, copy, open, suspend, archive, download.
              // Use any other type with icon + label for a fully custom action.
              { type: 'edit', onClick: (r) => console.log('Edit', r.id) },
              { type: 'view', onClick: (r) => console.log('View', r.id) },
              { type: 'clone', onClick: (r) => console.log('Clone', r.id) },
              { type: 'open', onClick: (r) => console.log('Open', r.id) },
              {
                type: 'certify-vehicle',
                icon: ShieldCheck,
                label: 'Certify vehicle',
                onClick: (r) => console.log('Certify vehicle', r.id),
                disabled: (r) => r.certified,
                className: 'text-success-700 hover:bg-success-100',
              },
              {
                type: 'brochure',
                icon: FileText,
                label: 'Brochure',
                onClick: (r) => console.log('Brochure', r.id),
                className: 'text-info-700 hover:bg-info-100',
              },
              { type: 'suspend', onClick: (r) => console.log('Suspend', r.id) },
              { type: 'delete', onClick: (r) => console.log('Delete', r.id) },
            ]}
          />
        ),
      }}
    />
  );
}`,
      },
    },
  },
  render: () => {
    const config: DataTableConfig<VehicleSpecRow> = {
      features: {
        sorting: true,
        pagination: { pageSize: 10, pageSizeOptions: [5, 10, 20] },
        columnManager: { enableVisibilityToggle: true },
      },
    };

    const data: TableDataResponse<VehicleSpecRow> = {
      data: vehicleSpecData,
      columns: vehicleSpecColumns,
    };

    const customRenderers: Record<string, CustomCellRenderer<VehicleSpecRow>> = {
      actions: (_value, row) => (
        <RowActions
          row={row}
          visibleCount={3}
          items={[
            // Built-in RowActions types: view, edit, delete, clone, copy, open, suspend, archive, download.
            // Use any other type with icon + label for a fully custom action.
            {
              type: 'edit',
              onClick: (r: VehicleSpecRow) => console.log('Edit', r.id),
            },
            {
              type: 'view',
              onClick: (r: VehicleSpecRow) => console.log('View', r.id),
            },
            {
              type: 'clone',
              onClick: (r: VehicleSpecRow) => console.log('Clone', r.id),
            },
            {
              type: 'open',
              onClick: (r: VehicleSpecRow) => console.log('Open', r.id),
            },
            {
              type: 'certify-vehicle',
              icon: ShieldCheck,
              label: 'Certify vehicle',
              onClick: (r: VehicleSpecRow) => console.log('Certify vehicle', r.id),
              disabled: (r: VehicleSpecRow) => r.certified,
              className: 'text-success-700 hover:bg-success-100',
            },
            {
              type: 'brochure',
              icon: FileText,
              label: 'Brochure',
              onClick: (r: VehicleSpecRow) => console.log('Brochure', r.id),
              className: 'text-info-700 hover:bg-info-100',
            },
            {
              type: 'suspend',
              onClick: (r: VehicleSpecRow) => console.log('Suspend', r.id),
            },
            {
              type: 'delete',
              onClick: (r: VehicleSpecRow) => console.log('Delete', r.id),
            },
          ]}
        />
      ),
    };

    return (
      <DataTable
        data={data}
        tableId="vehicle-specs"
        title="Vehicle Specs"
        description="Number with suffix, currency, percentages, file sizes, and boolean values"
        config={config}
        customRenderers={customRenderers}
      />
    );
  },
};

export const ListingStatus: Story = {
  parameters: {
    docs: {
      source: {
        code: `import { DataTable, type DataTableConfig, type TableDataResponse, type ColumnSchema } from '@d4ai/x1compoenents/data-table';

type ListingStatusRow = {
  id: number;
  vehicle: string;
  email: string;
  listingStatus: string;
  condition: string;
  downloads: number;
  exteriorHex: string;
  exteriorName: string;
  actions: string;
};

const listingStatusData: ListingStatusRow[] = [
  { id: 1, vehicle: '2024 Mercedes-Benz C300', email: 'c300@patterns.dev', listingStatus: 'available', condition: 'excellent', downloads: 342, exteriorHex: '#1e293b', exteriorName: 'obsidian', actions: 'row-actions' },
  { id: 2, vehicle: '2023 Audi Q5 Premium', email: 'audi-q5@patterns.dev', listingStatus: 'reserved', condition: 'good', downloads: 91, exteriorHex: '#dc2626', exteriorName: 'red', actions: 'row-actions' },
  { id: 3, vehicle: '2022 Porsche Macan S', email: 'macan-s@patterns.dev', listingStatus: 'sold', condition: 'good', downloads: 615, exteriorHex: '#f5f5f5', exteriorName: 'white', actions: 'row-actions' },
  { id: 4, vehicle: '2023 Jeep Wrangler Rubicon', email: 'wrangler@patterns.dev', listingStatus: 'incoming', condition: 'excellent', downloads: 0, exteriorHex: '#15803d', exteriorName: 'green', actions: 'row-actions' },
  { id: 5, vehicle: '2024 Rivian R1T', email: 'rivian-r1t@patterns.dev', listingStatus: 'on-hold', condition: 'fair', downloads: 28, exteriorHex: '#2563eb', exteriorName: 'blue', actions: 'row-actions' },
  { id: 6, vehicle: '2023 Lexus RX 350', email: 'lexus-rx@patterns.dev', listingStatus: 'available', condition: 'excellent', downloads: 487, exteriorHex: '#92400e', exteriorName: 'bronze', actions: 'row-actions' },
];

const listingStatusColumns: ColumnSchema[] = [
  {
    key: 'vehicle', label: 'Text', type: 'string', sortable: true,
    edit: { type: 'text', validation: [{ kind: 'required', message: 'Text is required' }] },
  },
  {
    key: 'email', label: 'Email', type: 'string', sortable: true,
    edit: {
      type: 'email',
      validation: [{ kind: 'required', message: 'Email is required' }, { kind: 'email', message: 'Enter a valid email address' }],
      inputProps: { placeholder: 'name@example.com', maxLength: 80 },
    },
  },
  {
    key: 'listingStatus', label: 'Badge (Variants)', type: 'badge', sortable: true,
    edit: {
      type: 'select',
      options: [
        { label: 'Available', value: 'available' },
        { label: 'Reserved', value: 'reserved' },
        { label: 'Sold', value: 'sold' },
        { label: 'Incoming', value: 'incoming' },
        { label: 'On Hold', value: 'on-hold' },
      ],
    },
    options: { badges: { available: 'success', reserved: 'warning', sold: 'error', incoming: 'info', 'on-hold': 'secondary' }, uppercase: true },
  },
  {
    key: 'condition', label: 'Badge (Custom Styles)', type: 'badge', sortable: true,
    options: {
      badgeStyles: {
        excellent: { label: 'Excellent', className: 'bg-emerald-100 text-emerald-700 font-semibold' },
        good: { label: 'Good', className: 'bg-blue-100 text-blue-700' },
        fair: { label: 'Fair', className: 'bg-yellow-100 text-yellow-700' },
        poor: { label: 'Poor', className: 'bg-red-100 text-destructive' },
      },
    },
  },
  { key: 'downloads', label: 'Number (Custom Renderer)', type: 'number', sortable: true },
  { key: 'exteriorHex', label: 'Color (Raw Value)', type: 'color', options: { showLabel: true } },
  {
    key: 'exteriorName', label: 'Color (Mapped)', type: 'color',
    options: { showLabel: true, colors: { obsidian: '#1e293b', red: '#dc2626', white: '#f5f5f5', green: '#15803d', blue: '#2563eb', bronze: '#92400e' } },
  },
  { key: 'actions', label: 'Actions', type: 'string', sortable: false, filterable: false, width: 180 },
];

export function ListingStatusTable() {
  const config: DataTableConfig<ListingStatusRow> = {
    features: {
      sorting: true,
      pagination: { pageSize: 10, pageSizeOptions: [5, 10, 20] },
      search: { placeholder: 'Search...' },
      filterManager: { enableQuickFilters: true },
      columnManager: { enableVisibilityToggle: true },
    },
  };

  const data: TableDataResponse<ListingStatusRow> = { data: listingStatusData, columns: listingStatusColumns };

  return (
    <DataTable
      data={data}
      tableId="listing-status"
      title="Listing Status"
      description="Badge variants, custom badge styles, raw/mapped colors, and editable fields"
      config={config}
      editing={{
        onSave: async ({ row, columnId, oldValue, newValue }) => {
          console.log('Cell updated', { id: row.original.id, columnId, oldValue, newValue });
        },
      }}
    />
  );
}`,
      },
    },
  },
  render: () => {
    const config: DataTableConfig<ListingStatusRow> = {
      features: {
        sorting: true,
        pagination: { pageSize: 10, pageSizeOptions: [5, 10, 20] },
        search: { placeholder: 'Search...' },
        filterManager: { enableQuickFilters: true },
        columnManager: { enableVisibilityToggle: true },
      },
    };

    const data: TableDataResponse<ListingStatusRow> = {
      data: listingStatusData,
      columns: listingStatusColumns,
    };

    return (
      <DataTable
        data={data}
        tableId="listing-status"
        title="Listing Status"
        description="Badge variants, custom badge styles, raw/mapped colors, and editable fields"
        config={config}
        editing={{
          onSave: async ({ row, columnId, oldValue, newValue }) => {
            console.log('Cell updated', { id: row.original.id, columnId, oldValue, newValue });
          },
        }}
      />
    );
  },
};

export const VehicleSpecsCompact: Story = {
  parameters: {
    docs: {
      source: {
        code: `import { DataTable, type TableDataResponse, type ColumnSchema } from '@d4ai/x1compoenents/data-table';

type VehicleSpecRow = {
  id: number;
  name: string;
  mileage: number;
  price: number;
  dealerDiscount: number;
  brochureSize: number;
  certified: boolean;
  actions: string;
};

const vehicleSpecData: VehicleSpecRow[] = [
  { id: 1, name: '2023 Toyota Camry XSE', mileage: 12400, price: 32500, dealerDiscount: 8.5, brochureSize: 2097152, certified: true },
  { id: 2, name: '2023 Ford F-150 Lariat', mileage: 8200, price: 58900, dealerDiscount: 5.0, brochureSize: 3145728, certified: true },
  { id: 3, name: '2022 Honda CR-V Sport', mileage: 31500, price: 24900, dealerDiscount: 12.0, brochureSize: 1572864, certified: false },
  { id: 4, name: '2024 BMW 3 Series 330i', mileage: 3100, price: 47200, dealerDiscount: 2.5, brochureSize: 4194304, certified: true },
  { id: 5, name: '2023 Tesla Model Y LR', mileage: 9800, price: 52990, dealerDiscount: 0.0, brochureSize: 5242880, certified: false },
];

const vehicleSpecColumns: ColumnSchema[] = [
  { key: 'id', label: 'Hidden ID', type: 'number', hidden: true },
  { key: 'name', label: 'Text', type: 'string', sortable: true },
  { key: 'mileage', label: 'Number (Suffix)', type: 'number', sortable: true, options: { suffix: ' mi' } },
  { key: 'price', label: 'Currency', type: 'currency', sortable: true, align: 'right', options: { decimals: 1 } },
  { key: 'dealerDiscount', label: 'Percentage', type: 'percentage', sortable: true, options: { decimals: 1 } },
  { key: 'brochureSize', label: 'File Size', type: 'filesize', sortable: true, options: { decimals: 1 } },
  { key: 'certified', label: 'Boolean', type: 'boolean', sortable: true },
];

export function VehicleSpecsCompactTable() {
  const data: TableDataResponse<VehicleSpecRow> = {
    data: vehicleSpecData,
    columns: vehicleSpecColumns,
  };

  const config = {
    layout: { density: 'compact', striped: false },
    features: { pagination: { pageSize: 20 } },
  };

  return (
    <DataTable
      data={data}
      tableId="specs-compact"
      title="Vehicle Specs — Compact"
      description="number with suffix, currency, percentages, file sizes, and boolean in compact density"
      config={config}
    />
  );
}`,
      },
    },
  },
  render: () => {
    const config: DataTableConfig<VehicleSpecRow> = {
      layout: { density: 'compact', striped: false },
      features: { pagination: { pageSize: 20 } },
    };

    const data: TableDataResponse<VehicleSpecRow> = {
      data: vehicleSpecData,
      columns: vehicleSpecColumns,
    };

    return (
      <DataTable
        data={data}
        tableId="specs-compact"
        title="Vehicle Specs — Compact"
        description="number with suffix, currency, percentages, file sizes, and boolean in compact density"
        config={config}
      />
    );
  },
};

export const ListingStatusEditable: Story = {
  parameters: {
    docs: {
      source: {
        code: `import { DataTable, type DataTableConfig, type TableDataResponse, type ColumnSchema } from '@d4ai/x1compoenents/data-table';

type ListingStatusRow = {
  id: number;
  vehicle: string;
  email: string;
  listingStatus: string;
  condition: string;
  downloads: number;
  exteriorHex: string;
  exteriorName: string;
  actions: string;
};

const listingStatusData: ListingStatusRow[] = [
  { id: 1, vehicle: '2024 Mercedes-Benz C300', email: 'c300@patterns.dev', listingStatus: 'available', condition: 'excellent', downloads: 342, exteriorHex: '#1e293b', exteriorName: 'obsidian', actions: 'row-actions' },
  { id: 2, vehicle: '2023 Audi Q5 Premium', email: 'audi-q5@patterns.dev', listingStatus: 'reserved', condition: 'good', downloads: 91, exteriorHex: '#dc2626', exteriorName: 'red', actions: 'row-actions' },
  { id: 3, vehicle: '2022 Porsche Macan S', email: 'macan-s@patterns.dev', listingStatus: 'sold', condition: 'good', downloads: 615, exteriorHex: '#f5f5f5', exteriorName: 'white', actions: 'row-actions' },
  { id: 4, vehicle: '2023 Jeep Wrangler Rubicon', email: 'wrangler@patterns.dev', listingStatus: 'incoming', condition: 'excellent', downloads: 0, exteriorHex: '#15803d', exteriorName: 'green', actions: 'row-actions' },
  { id: 5, vehicle: '2024 Rivian R1T', email: 'rivian-r1t@patterns.dev', listingStatus: 'on-hold', condition: 'fair', downloads: 28, exteriorHex: '#2563eb', exteriorName: 'blue', actions: 'row-actions' },
  { id: 6, vehicle: '2023 Lexus RX 350', email: 'lexus-rx@patterns.dev', listingStatus: 'available', condition: 'excellent', downloads: 487, exteriorHex: '#92400e', exteriorName: 'bronze', actions: 'row-actions' },
];

const listingStatusColumns: ColumnSchema[] = [
  {
    key: 'vehicle', label: 'Text', type: 'string', sortable: true,
    edit: { type: 'text', validation: [{ kind: 'required', message: 'Text is required' }] },
  },
  {
    key: 'email', label: 'Email', type: 'string', sortable: true,
    edit: {
      type: 'email',
      validation: [{ kind: 'required', message: 'Email is required' }, { kind: 'email', message: 'Enter a valid email address' }],
      inputProps: { placeholder: 'name@example.com', maxLength: 80 },
    },
  },
  {
    key: 'listingStatus', label: 'Status', type: 'string', sortable: true,
    edit: {
      type: 'select',
      options: [
        { label: 'Available', value: 'available' },
        { label: 'Reserved', value: 'reserved' },
        { label: 'Sold', value: 'sold' },
        { label: 'Incoming', value: 'incoming' },
        { label: 'On Hold', value: 'on-hold' },
      ],
    },
  },
  {
    key: 'condition', label: 'Badge (Custom Styles)', type: 'badge', sortable: true,
    options: {
      badgeStyles: {
        excellent: { label: 'Excellent', className: 'bg-emerald-100 text-emerald-700 font-semibold' },
        good: { label: 'Good', className: 'bg-blue-100 text-blue-700' },
        fair: { label: 'Fair', className: 'bg-yellow-100 text-yellow-700' },
        poor: { label: 'Poor', className: 'bg-red-100 text-destructive' },
      },
    },
  },
  { key: 'downloads', label: 'Number', type: 'number', sortable: true },
  { key: 'exteriorHex', label: 'Color (Raw Value)', type: 'color', options: { showLabel: true } },
  {
    key: 'exteriorName', label: 'Color (Mapped)', type: 'color',
    options: { showLabel: true, colors: { obsidian: '#1e293b', red: '#dc2626', white: '#f5f5f5', green: '#15803d', blue: '#2563eb', bronze: '#92400e' } },
  },
  { key: 'actions', label: 'Actions', type: 'string', sortable: false, filterable: false, width: 180 },
];

export function ListingStatusEditableTable() {
  const config: DataTableConfig<ListingStatusRow> = {
    features: {
      sorting: true,
      pagination: { pageSize: 10 },
    },
  };

  const columns: ColumnSchema[] = listingStatusColumns.map((col) =>
    col.key === 'listingStatus' ? { ...col, options: undefined } : col
  );

  const data: TableDataResponse<ListingStatusRow> = { data: listingStatusData, columns };

  return (
    <DataTable
      data={data}
      tableId="listing-editable"
      title="Editable Listing Status"
      description="Click cells to edit text, email, or status"
      config={config}
      editing={{
        onSave: async ({ row, columnId, oldValue, newValue }) => {
          console.log('Cell updated', { id: row.original.id, columnId, oldValue, newValue });
        },
        highlightChanged: true,
      }}
    />
  );
}`,
      },
    },
  },
  render: () => {
    const config: DataTableConfig<ListingStatusRow> = {
      features: {
        sorting: true,
        pagination: { pageSize: 10 },
      },
    };

    const columns = listingStatusColumns.map((col) =>
      col.key === 'listingStatus'
        ? { ...col, label: 'Status', type: 'string' as const, options: undefined }
        : col
    );

    const data: TableDataResponse<ListingStatusRow> = {
      data: listingStatusData,
      columns,
    };

    return (
      <DataTable
        data={data}
        tableId="listing-editable"
        title="Editable Listing Status"
        description="Click cells to edit text, email, or status"
        config={config}
        editing={{
          onSave: async ({ columnId, oldValue, newValue }) => {
            console.log(`Updated ${columnId}: ${oldValue} → ${newValue}`);
          },
          highlightChanged: true,
        }}
      />
    );
  },
};
