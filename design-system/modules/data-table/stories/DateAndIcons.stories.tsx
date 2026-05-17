import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ColumnSchema, DataTableConfig, TableDataResponse } from '@/modules/data-table';
import { DataTable } from '@/modules/data-table';

type ServiceDateRow = {
  id: number;
  vehicle: string;
  serviceDate: string;
  certified: boolean;
  serviceState: string;
};

const serviceDateData: ServiceDateRow[] = [
  {
    id: 1,
    vehicle: 'Toyota Camry — Oil Change',
    serviceDate: '2024-01-15T09:00:00Z',
    certified: true,
    serviceState: 'completed',
  },
  {
    id: 2,
    vehicle: 'Ford F-150 — Tyre Rotation',
    serviceDate: '2024-03-22T14:30:00Z',
    certified: false,
    serviceState: 'scheduled',
  },
  {
    id: 3,
    vehicle: 'BMW 330i — Annual Inspection',
    serviceDate: '2024-06-10T08:00:00Z',
    certified: true,
    serviceState: 'completed',
  },
  {
    id: 4,
    vehicle: 'Tesla Model Y — Software Update',
    serviceDate: '2024-08-01T12:00:00Z',
    certified: false,
    serviceState: 'delayed',
  },
  {
    id: 5,
    vehicle: 'Audi Q5 — Brake Service',
    serviceDate: '2024-09-15T16:00:00Z',
    certified: true,
    serviceState: 'in-progress',
  },
];

const serviceDateColumns: ColumnSchema[] = [
  { key: 'vehicle', label: 'Text', type: 'string', sortable: true },
  {
    key: 'serviceDate',
    label: 'Date (Short)',
    type: 'date',
    sortable: true,
    options: { format: 'short' },
  },
  { key: 'serviceDate', label: 'Date (Long)', type: 'date', options: { format: 'long' } },
  { key: 'serviceDate', label: 'Date (Relative)', type: 'date', options: { format: 'relative' } },
  { key: 'serviceDate', label: 'Date (Datetime)', type: 'date', options: { format: 'datetime' } },
  {
    key: 'serviceDate',
    label: 'Date (Custom)',
    type: 'date',
    options: { format: 'custom', customFormat: 'DD/MM/YYYY' },
  },
  {
    key: 'certified',
    label: 'Icons (Icon Only)',
    type: 'string',
    sortable: true,
    width: 100,
    align: 'center',
    options: {
      icons: {
        true: { icon: 'Check', className: 'text-success' },
        false: { icon: 'X', className: 'text-destructive' },
      },
      showText: false,
      iconSize: 14,
    },
  },
  {
    key: 'serviceState',
    label: 'Icons (With Labels)',
    type: 'string',
    sortable: true,
    options: {
      icons: {
        completed: { icon: 'CheckCircle2', className: 'text-success', label: 'Done' },
        scheduled: { icon: 'CalendarClock', className: 'text-blue-500', label: 'Scheduled' },
        delayed: { icon: 'TriangleAlert', className: 'text-warning-600', label: 'Delayed' },
        'in-progress': {
          icon: 'LoaderCircle',
          className: 'text-primary-500',
          label: 'In Progress',
        },
      },
      iconSize: 16,
    },
  },
];

const meta = {
  title: 'DataTable/Date and Icons',
  component: DataTable,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
  },
} satisfies Meta<typeof DataTable>;

export default meta;
type Story = StoryObj<typeof DataTable>;

export const ServiceDates: Story = {
  parameters: {
    docs: {
      source: {
        code: `import { DataTable, type TableDataResponse, type ColumnSchema } from '@d4ai/x1compoenents/data-table';

type ServiceDateRow = {
  id: number;
  vehicle: string;
  serviceDate: string;
  certified: boolean;
  serviceState: string;
};

const serviceDateData: ServiceDateRow[] = [
  { id: 1, vehicle: 'Toyota Camry — Oil Change', serviceDate: '2024-01-15T09:00:00Z', certified: true, serviceState: 'completed' },
  { id: 2, vehicle: 'Ford F-150 — Tyre Rotation', serviceDate: '2024-03-22T14:30:00Z', certified: false, serviceState: 'scheduled' },
  { id: 3, vehicle: 'BMW 330i — Annual Inspection', serviceDate: '2024-06-10T08:00:00Z', certified: true, serviceState: 'completed' },
  { id: 4, vehicle: 'Tesla Model Y — Software Update', serviceDate: '2024-08-01T12:00:00Z', certified: false, serviceState: 'delayed' },
  { id: 5, vehicle: 'Audi Q5 — Brake Service', serviceDate: '2024-09-15T16:00:00Z', certified: true, serviceState: 'in-progress' },
];

const serviceDateColumns: ColumnSchema[] = [
  { key: 'vehicle', label: 'Text', type: 'string', sortable: true },
  { key: 'serviceDate', label: 'Date (Short)', type: 'date', sortable: true, options: { format: 'short' } },
  { key: 'serviceDate', label: 'Date (Long)', type: 'date', options: { format: 'long' } },
  { key: 'serviceDate', label: 'Date (Relative)', type: 'date', options: { format: 'relative' } },
  { key: 'serviceDate', label: 'Date (Datetime)', type: 'date', options: { format: 'datetime' } },
  { key: 'serviceDate', label: 'Date (Custom)', type: 'date', options: { format: 'custom', customFormat: 'DD/MM/YYYY' } },
  {
    key: 'certified',
    label: 'Icons (Icon Only)',
    type: 'string',
    sortable: true,
    width: 100,
    align: 'center',
    options: {
      icons: {
        true: { icon: 'Check', className: 'text-success' },
        false: { icon: 'X', className: 'text-destructive' },
      },
      showText: false,
      iconSize: 14,
    },
  },
  {
    key: 'serviceState',
    label: 'Icons (With Labels)',
    type: 'string',
    sortable: true,
    options: {
      icons: {
        completed: { icon: 'CheckCircle2', className: 'text-success', label: 'Done' },
        scheduled: { icon: 'CalendarClock', className: 'text-blue-500', label: 'Scheduled' },
        delayed: { icon: 'TriangleAlert', className: 'text-warning-600', label: 'Delayed' },
        'in-progress': { icon: 'LoaderCircle', className: 'text-primary-500', label: 'In Progress' },
      },
      iconSize: 16,
    },
  },
];

export function ServiceDatesTable() {
  const data: TableDataResponse<ServiceDateRow> = {
    data: serviceDateData,
    columns: serviceDateColumns,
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
      tableId="service-dates"
      title="Service History"
      config={config}
    />
  );
}`,
      },
    },
  },
  render: () => {
    const config: DataTableConfig<ServiceDateRow> = {
      features: {
        sorting: true,
        pagination: { pageSize: 10, pageSizeOptions: [5, 10, 20] },
        columnManager: { enableVisibilityToggle: true },
      },
    };

    const data: TableDataResponse<ServiceDateRow> = {
      data: serviceDateData,
      columns: serviceDateColumns,
    };

    return (
      <DataTable
        data={data}
        tableId="service-dates"
        title="Service History"
        description="Date formatting (short, long, relative, datetime, custom) and icon patterns"
        config={config}
      />
    );
  },
};

export const DateFormats: Story = {
  parameters: {
    docs: {
      source: {
        code: `import { DataTable, type TableDataResponse, type ColumnSchema } from '@d4ai/x1compoenents/data-table';

type ServiceDateRow = {
  id: number;
  vehicle: string;
  serviceDate: string;
  certified: boolean;
  serviceState: string;
};

const serviceDateData: ServiceDateRow[] = [
  { id: 1, vehicle: 'Toyota Camry — Oil Change', serviceDate: '2024-01-15T09:00:00Z', certified: true, serviceState: 'completed' },
  { id: 2, vehicle: 'Ford F-150 — Tyre Rotation', serviceDate: '2024-03-22T14:30:00Z', certified: false, serviceState: 'scheduled' },
  { id: 3, vehicle: 'BMW 330i — Annual Inspection', serviceDate: '2024-06-10T08:00:00Z', certified: true, serviceState: 'completed' },
  { id: 4, vehicle: 'Tesla Model Y — Software Update', serviceDate: '2024-08-01T12:00:00Z', certified: false, serviceState: 'delayed' },
  { id: 5, vehicle: 'Audi Q5 — Brake Service', serviceDate: '2024-09-15T16:00:00Z', certified: true, serviceState: 'in-progress' },
];

const columns: ColumnSchema[] = [
  { key: 'vehicle', label: 'Vehicle', type: 'string' },
  { key: 'serviceDate', label: 'Date (Short)', type: 'date', options: { format: 'short' } },
  { key: 'serviceDate', label: 'Date (Long)', type: 'date', options: { format: 'long' } },
  { key: 'serviceDate', label: 'Date (Relative)', type: 'date', options: { format: 'relative' } },
  { key: 'serviceDate', label: 'Date (Datetime)', type: 'date', options: { format: 'datetime' } },
];

export function DateFormatsTable() {
  const data: TableDataResponse<ServiceDateRow> = {
    data: serviceDateData,
    columns,
  };

  return (
    <DataTable
      data={data}
      tableId="date-formats"
      title="Date Formatting Examples"
      description="See different date format options side by side"
    />
  );
}`,
      },
    },
  },
  render: () => {
    const columns: ColumnSchema[] = [
      { key: 'vehicle', label: 'Vehicle', type: 'string' },
      {
        key: 'serviceDate',
        label: 'Date (Short)',
        type: 'date',
        options: { format: 'short' },
      },
      { key: 'serviceDate', label: 'Date (Long)', type: 'date', options: { format: 'long' } },
      {
        key: 'serviceDate',
        label: 'Date (Relative)',
        type: 'date',
        options: { format: 'relative' },
      },
      {
        key: 'serviceDate',
        label: 'Date (Datetime)',
        type: 'date',
        options: { format: 'datetime' },
      },
    ];

    const data: TableDataResponse<ServiceDateRow> = {
      data: serviceDateData,
      columns,
    };

    return (
      <DataTable
        data={data}
        tableId="date-formats"
        title="Date Formatting Examples"
        description="See different date format options side by side"
      />
    );
  },
};

export const IconPatterns: Story = {
  parameters: {
    docs: {
      source: {
        code: `import { DataTable, type TableDataResponse, type ColumnSchema } from '@d4ai/x1compoenents/data-table';

type ServiceDateRow = {
  id: number;
  vehicle: string;
  serviceDate: string;
  certified: boolean;
  serviceState: string;
};

const serviceDateData: ServiceDateRow[] = [
  { id: 1, vehicle: 'Toyota Camry — Oil Change', serviceDate: '2024-01-15T09:00:00Z', certified: true, serviceState: 'completed' },
  { id: 2, vehicle: 'Ford F-150 — Tyre Rotation', serviceDate: '2024-03-22T14:30:00Z', certified: false, serviceState: 'scheduled' },
  { id: 3, vehicle: 'BMW 330i — Annual Inspection', serviceDate: '2024-06-10T08:00:00Z', certified: true, serviceState: 'completed' },
  { id: 4, vehicle: 'Tesla Model Y — Software Update', serviceDate: '2024-08-01T12:00:00Z', certified: false, serviceState: 'delayed' },
  { id: 5, vehicle: 'Audi Q5 — Brake Service', serviceDate: '2024-09-15T16:00:00Z', certified: true, serviceState: 'in-progress' },
];

const columns: ColumnSchema[] = [
  { key: 'vehicle', label: 'Vehicle', type: 'string', sortable: true },
  {
    key: 'certified',
    label: 'Icon Only (Centered)',
    type: 'string',
    sortable: true,
    width: 100,
    align: 'center',
    options: {
      icons: {
        true: { icon: 'Check', className: 'text-success' },
        false: { icon: 'X', className: 'text-destructive' },
      },
      showText: false,
      iconSize: 16,
    },
  },
  {
    key: 'serviceState',
    label: 'Icon with Label',
    type: 'string',
    sortable: true,
    options: {
      icons: {
        completed: { icon: 'CheckCircle2', className: 'text-success', label: 'Done' },
        scheduled: { icon: 'CalendarClock', className: 'text-blue-500', label: 'Scheduled' },
        delayed: { icon: 'TriangleAlert', className: 'text-warning-600', label: 'Delayed' },
        'in-progress': { icon: 'LoaderCircle', className: 'text-primary-500', label: 'In Progress' },
      },
      iconSize: 16,
    },
  },
];

export function IconPatternsTable() {
  const data: TableDataResponse<ServiceDateRow> = {
    data: serviceDateData,
    columns,
  };

  return (
    <DataTable
      data={data}
      tableId="icon-patterns"
      title="Icon Patterns"
      description="Icon-only (centered) and icon with label patterns"
    />
  );
}`,
      },
    },
  },
  render: () => {
    const columns: ColumnSchema[] = [
      { key: 'vehicle', label: 'Vehicle', type: 'string', sortable: true },
      {
        key: 'certified',
        label: 'Icon Only (Centered)',
        type: 'string',
        sortable: true,
        width: 100,
        align: 'center',
        options: {
          icons: {
            true: { icon: 'Check', className: 'text-success' },
            false: { icon: 'X', className: 'text-destructive' },
          },
          showText: false,
          iconSize: 16,
        },
      },
      {
        key: 'serviceState',
        label: 'Icon with Label',
        type: 'string',
        sortable: true,
        options: {
          icons: {
            completed: { icon: 'CheckCircle2', className: 'text-success', label: 'Done' },
            scheduled: { icon: 'CalendarClock', className: 'text-blue-500', label: 'Scheduled' },
            delayed: { icon: 'TriangleAlert', className: 'text-warning-600', label: 'Delayed' },
            'in-progress': {
              icon: 'LoaderCircle',
              className: 'text-primary-500',
              label: 'In Progress',
            },
          },
          iconSize: 16,
        },
      },
    ];

    const data: TableDataResponse<ServiceDateRow> = {
      data: serviceDateData,
      columns,
    };

    return (
      <DataTable
        data={data}
        tableId="icon-patterns"
        title="Icon Patterns"
        description="Icon-only (centered) and icon with label patterns"
      />
    );
  },
};
