import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ColumnSchema, DataTableConfig, TableDataResponse } from '@/modules/data-table';
import { DataTable } from '@/modules/data-table';

type DealerStaffRow = {
  id: number;
  staffCode: string;
  name: string;
  department: string;
  email: string;
  avatar: string;
  availability: string;
};

const dealerStaffData: DealerStaffRow[] = [
  {
    id: 1,
    staffCode: 'sal-001',
    name: 'James Holloway',
    department: 'Sales',
    email: 'j.holloway@dealership.com',
    avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
    availability: 'online',
  },
  {
    id: 2,
    staffCode: 'fin-014',
    name: 'Sarah Mitchell',
    department: 'Finance',
    email: 's.mitchell@dealership.com',
    avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
    availability: 'busy',
  },
  {
    id: 3,
    staffCode: 'srv-122',
    name: 'Carlos Reyes',
    department: 'Service',
    email: 'c.reyes@dealership.com',
    avatar: 'https://randomuser.me/api/portraits/men/56.jpg',
    availability: 'offline',
  },
  {
    id: 4,
    staffCode: 'inv-201',
    name: 'Emily Carter',
    department: 'Inventory',
    email: 'e.carter@dealership.com',
    avatar: 'https://randomuser.me/api/portraits/women/68.jpg',
    availability: 'online',
  },
  {
    id: 5,
    staffCode: 'mkt-330',
    name: 'Tom Nguyen',
    department: 'Marketing',
    email: 't.nguyen@dealership.com',
    avatar: 'https://randomuser.me/api/portraits/men/75.jpg',
    availability: 'busy',
  },
];

const dealerStaffColumns: ColumnSchema[] = [
  {
    key: 'avatar',
    label: 'Image',
    type: 'image',
    width: 56,
    options: { size: 'sm', fallbackText: 'Staff' },
  },
  {
    key: 'staffCode',
    label: 'Text (className)',
    type: 'string',
    sortable: true,
    options: { className: 'font-mono text-xs text-subtle' },
  },
  {
    key: 'name',
    label: 'Text (Route)',
    type: 'string',
    sortable: true,
    route: '/layout/resellers/{id}',
  },
  {
    key: 'department',
    label: 'Icons (Per Value)',
    type: 'string',
    sortable: true,
    options: {
      icons: {
        Sales: { icon: 'HandCoins', className: 'text-emerald-600', label: 'Sales' },
        Finance: { icon: 'BadgeDollarSign', className: 'text-blue-500', label: 'Finance' },
        Service: { icon: 'Wrench', className: 'text-orange-500', label: 'Service' },
        Inventory: { icon: 'ClipboardList', className: 'text-violet-500', label: 'Inventory' },
        Marketing: { icon: 'Megaphone', className: 'text-pink-500', label: 'Marketing' },
      },
      iconSize: 15,
    },
  },
  {
    key: 'email',
    label: 'Text (Single Icon)',
    type: 'string',
    sortable: true,
    options: { icon: 'Mail', iconClassName: 'text-dim' },
  },
  {
    key: 'availability',
    label: 'Icons (Centered)',
    type: 'string',
    sortable: true,
    align: 'center',
    options: {
      icons: {
        online: { icon: 'CircleCheckBig', className: 'text-success' },
        busy: { icon: 'Clock3', className: 'text-warning-600' },
        offline: { icon: 'CircleOff', className: 'text-subtle' },
      },
      showText: false,
      iconSize: 16,
    },
  },
];

const meta = {
  title: 'DataTable/Images and Text',
  component: DataTable,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
  },
} satisfies Meta<typeof DataTable>;

export default meta;
type Story = StoryObj<typeof DataTable>;

export const DealerStaff: Story = {
  parameters: {
    docs: {
      source: {
        code: `import { DataTable, type TableDataResponse, type ColumnSchema } from '@d4ai/x1compoenents/data-table';

type DealerStaffRow = {
  id: number;
  staffCode: string;
  name: string;
  department: string;
  email: string;
  avatar: string;
  availability: string;
};

const dealerStaffData: DealerStaffRow[] = [
  { id: 1, staffCode: 'sal-001', name: 'James Holloway', department: 'Sales', email: 'j.holloway@dealership.com', avatar: 'https://randomuser.me/api/portraits/men/32.jpg', availability: 'online' },
  { id: 2, staffCode: 'fin-014', name: 'Sarah Mitchell', department: 'Finance', email: 's.mitchell@dealership.com', avatar: 'https://randomuser.me/api/portraits/women/44.jpg', availability: 'busy' },
  { id: 3, staffCode: 'srv-122', name: 'Carlos Reyes', department: 'Service', email: 'c.reyes@dealership.com', avatar: 'https://randomuser.me/api/portraits/men/56.jpg', availability: 'offline' },
  { id: 4, staffCode: 'inv-201', name: 'Emily Carter', department: 'Inventory', email: 'e.carter@dealership.com', avatar: 'https://randomuser.me/api/portraits/women/68.jpg', availability: 'online' },
  { id: 5, staffCode: 'mkt-330', name: 'Tom Nguyen', department: 'Marketing', email: 't.nguyen@dealership.com', avatar: 'https://randomuser.me/api/portraits/men/75.jpg', availability: 'busy' },
];

const dealerStaffColumns: ColumnSchema[] = [
  {
    key: 'avatar',
    label: 'Image',
    type: 'image',
    width: 56,
    options: { size: 'sm', fallbackText: 'Staff' },
  },
  {
    key: 'staffCode',
    label: 'Text (className)',
    type: 'string',
    sortable: true,
    options: { className: 'font-mono text-xs text-subtle' },
  },
  {
    key: 'name',
    label: 'Text (Route)',
    type: 'string',
    sortable: true,
    route: '/layout/resellers/{id}',
  },
  {
    key: 'department',
    label: 'Icons (Per Value)',
    type: 'string',
    sortable: true,
    options: {
      icons: {
        Sales: { icon: 'HandCoins', className: 'text-emerald-600', label: 'Sales' },
        Finance: { icon: 'BadgeDollarSign', className: 'text-blue-500', label: 'Finance' },
        Service: { icon: 'Wrench', className: 'text-orange-500', label: 'Service' },
        Inventory: { icon: 'ClipboardList', className: 'text-violet-500', label: 'Inventory' },
        Marketing: { icon: 'Megaphone', className: 'text-pink-500', label: 'Marketing' },
      },
      iconSize: 15,
    },
  },
  {
    key: 'email',
    label: 'Text (Single Icon)',
    type: 'string',
    sortable: true,
    options: { icon: 'Mail', iconClassName: 'text-dim' },
  },
  {
    key: 'availability',
    label: 'Icons (Centered)',
    type: 'string',
    sortable: true,
    align: 'center',
    options: {
      icons: {
        online: { icon: 'CircleCheckBig', className: 'text-success' },
        busy: { icon: 'Clock3', className: 'text-warning-600' },
        offline: { icon: 'CircleOff', className: 'text-subtle' },
      },
      showText: false,
      iconSize: 16,
    },
  },
];

export function DealerStaffTable() {
  const config = {
    features: {
      sorting: true,
      pagination: { pageSize: 10, pageSizeOptions: [5, 10, 20] },
      columnManager: { enableVisibilityToggle: true },
    },
  };

  const data: TableDataResponse<DealerStaffRow> = {
    data: dealerStaffData,
    columns: dealerStaffColumns,
  };

  return (
    <DataTable
      data={data}
      tableId="dealer-staff"
      title="Dealer Staff"
      config={config}
    />
  );
}`,
      },
    },
  },
  render: () => {
    const config: DataTableConfig<DealerStaffRow> = {
      features: {
        sorting: true,
        pagination: { pageSize: 10, pageSizeOptions: [5, 10, 20] },
        columnManager: { enableVisibilityToggle: true },
      },
    };

    const data: TableDataResponse<DealerStaffRow> = {
      data: dealerStaffData,
      columns: dealerStaffColumns,
    };

    return (
      <DataTable
        data={data}
        tableId="dealer-staff"
        title="Dealer Staff"
        description="Images, text with className, routes, per-value icons, single icons, and centered icons"
        config={config}
      />
    );
  },
};

export const Images: Story = {
  parameters: {
    docs: {
      source: {
        code: `import { DataTable, type TableDataResponse, type ColumnSchema } from '@d4ai/x1compoenents/data-table';

type DealerStaffRow = {
  id: number;
  staffCode: string;
  name: string;
  department: string;
  email: string;
  avatar: string;
  availability: string;
};

const dealerStaffData: DealerStaffRow[] = [
  { id: 1, staffCode: 'sal-001', name: 'James Holloway', department: 'Sales', email: 'j.holloway@dealership.com', avatar: 'https://randomuser.me/api/portraits/men/32.jpg', availability: 'online' },
  { id: 2, staffCode: 'fin-014', name: 'Sarah Mitchell', department: 'Finance', email: 's.mitchell@dealership.com', avatar: 'https://randomuser.me/api/portraits/women/44.jpg', availability: 'busy' },
  { id: 3, staffCode: 'srv-122', name: 'Carlos Reyes', department: 'Service', email: 'c.reyes@dealership.com', avatar: 'https://randomuser.me/api/portraits/men/56.jpg', availability: 'offline' },
  { id: 4, staffCode: 'inv-201', name: 'Emily Carter', department: 'Inventory', email: 'e.carter@dealership.com', avatar: 'https://randomuser.me/api/portraits/women/68.jpg', availability: 'online' },
  { id: 5, staffCode: 'mkt-330', name: 'Tom Nguyen', department: 'Marketing', email: 't.nguyen@dealership.com', avatar: 'https://randomuser.me/api/portraits/men/75.jpg', availability: 'busy' },
];

const columns: ColumnSchema[] = [
  { key: 'avatar', label: 'Avatar', type: 'image', width: 56, options: { size: 'sm', fallbackText: 'Staff' } },
  { key: 'name', label: 'Name', type: 'string', sortable: true },
  { key: 'department', label: 'Department', type: 'string' },
];

export function ImagesTable() {
  const data: TableDataResponse<DealerStaffRow> = {
    data: dealerStaffData,
    columns,
  };

  return (
    <DataTable
      data={data}
      tableId="images"
      title="Images in Cells"
      description="Image column with fallback text support"
    />
  );
}`,
      },
    },
  },
  render: () => {
    const columns: ColumnSchema[] = [
      {
        key: 'avatar',
        label: 'Avatar',
        type: 'image',
        width: 56,
        options: { size: 'sm', fallbackText: 'Staff' },
      },
      {
        key: 'name',
        label: 'Name',
        type: 'string',
        sortable: true,
      },
      {
        key: 'department',
        label: 'Department',
        type: 'string',
      },
    ];

    const data: TableDataResponse<DealerStaffRow> = {
      data: dealerStaffData,
      columns,
    };

    return (
      <DataTable
        data={data}
        tableId="images"
        title="Images in Cells"
        description="Image column with fallback text support"
      />
    );
  },
};

export const TextVariations: Story = {
  parameters: {
    docs: {
      source: {
        code: `import { DataTable, type TableDataResponse, type ColumnSchema } from '@d4ai/x1compoenents/data-table';

type DealerStaffRow = {
  id: number;
  staffCode: string;
  name: string;
  department: string;
  email: string;
  avatar: string;
  availability: string;
};

const dealerStaffData: DealerStaffRow[] = [
  { id: 1, staffCode: 'sal-001', name: 'James Holloway', department: 'Sales', email: 'j.holloway@dealership.com', avatar: 'https://randomuser.me/api/portraits/men/32.jpg', availability: 'online' },
  { id: 2, staffCode: 'fin-014', name: 'Sarah Mitchell', department: 'Finance', email: 's.mitchell@dealership.com', avatar: 'https://randomuser.me/api/portraits/women/44.jpg', availability: 'busy' },
  { id: 3, staffCode: 'srv-122', name: 'Carlos Reyes', department: 'Service', email: 'c.reyes@dealership.com', avatar: 'https://randomuser.me/api/portraits/men/56.jpg', availability: 'offline' },
  { id: 4, staffCode: 'inv-201', name: 'Emily Carter', department: 'Inventory', email: 'e.carter@dealership.com', avatar: 'https://randomuser.me/api/portraits/women/68.jpg', availability: 'online' },
  { id: 5, staffCode: 'mkt-330', name: 'Tom Nguyen', department: 'Marketing', email: 't.nguyen@dealership.com', avatar: 'https://randomuser.me/api/portraits/men/75.jpg', availability: 'busy' },
];

const columns: ColumnSchema[] = [
  { key: 'name', label: 'Full Name', type: 'string', sortable: true },
  { key: 'staffCode', label: 'Code (Monospace)', type: 'string', sortable: true, options: { className: 'font-mono text-xs text-subtle' } },
  { key: 'email', label: 'Email (With Icon)', type: 'string', sortable: true, options: { icon: 'Mail', iconClassName: 'text-dim' } },
];

export function TextVariationsTable() {
  const data: TableDataResponse<DealerStaffRow> = {
    data: dealerStaffData,
    columns,
  };

  return (
    <DataTable
      data={data}
      tableId="text-variations"
      title="Text Variations"
      description="Text with className styling and single icon"
    />
  );
}`,
      },
    },
  },
  render: () => {
    const columns: ColumnSchema[] = [
      {
        key: 'name',
        label: 'Full Name',
        type: 'string',
        sortable: true,
      },
      {
        key: 'staffCode',
        label: 'Code (Monospace)',
        type: 'string',
        sortable: true,
        options: { className: 'font-mono text-xs text-subtle' },
      },
      {
        key: 'email',
        label: 'Email (With Icon)',
        type: 'string',
        sortable: true,
        options: { icon: 'Mail', iconClassName: 'text-dim' },
      },
    ];

    const data: TableDataResponse<DealerStaffRow> = {
      data: dealerStaffData,
      columns,
    };

    return (
      <DataTable
        data={data}
        tableId="text-variations"
        title="Text Variations"
        description="Text with className styling and single icon"
      />
    );
  },
};

export const DepartmentIcons: Story = {
  parameters: {
    docs: {
      source: {
        code: `import { DataTable, type TableDataResponse, type ColumnSchema } from '@d4ai/x1compoenents/data-table';

type DealerStaffRow = {
  id: number;
  staffCode: string;
  name: string;
  department: string;
  email: string;
  avatar: string;
  availability: string;
};

const dealerStaffData: DealerStaffRow[] = [
  { id: 1, staffCode: 'sal-001', name: 'James Holloway', department: 'Sales', email: 'j.holloway@dealership.com', avatar: 'https://randomuser.me/api/portraits/men/32.jpg', availability: 'online' },
  { id: 2, staffCode: 'fin-014', name: 'Sarah Mitchell', department: 'Finance', email: 's.mitchell@dealership.com', avatar: 'https://randomuser.me/api/portraits/women/44.jpg', availability: 'busy' },
  { id: 3, staffCode: 'srv-122', name: 'Carlos Reyes', department: 'Service', email: 'c.reyes@dealership.com', avatar: 'https://randomuser.me/api/portraits/men/56.jpg', availability: 'offline' },
  { id: 4, staffCode: 'inv-201', name: 'Emily Carter', department: 'Inventory', email: 'e.carter@dealership.com', avatar: 'https://randomuser.me/api/portraits/women/68.jpg', availability: 'online' },
  { id: 5, staffCode: 'mkt-330', name: 'Tom Nguyen', department: 'Marketing', email: 't.nguyen@dealership.com', avatar: 'https://randomuser.me/api/portraits/men/75.jpg', availability: 'busy' },
];

const columns: ColumnSchema[] = [
  { key: 'name', label: 'Name', type: 'string', sortable: true },
  {
    key: 'department',
    label: 'Department',
    type: 'string',
    sortable: true,
    options: {
      icons: {
        Sales: { icon: 'HandCoins', className: 'text-emerald-600', label: 'Sales' },
        Finance: { icon: 'BadgeDollarSign', className: 'text-blue-500', label: 'Finance' },
        Service: { icon: 'Wrench', className: 'text-orange-500', label: 'Service' },
        Inventory: { icon: 'ClipboardList', className: 'text-violet-500', label: 'Inventory' },
        Marketing: { icon: 'Megaphone', className: 'text-pink-500', label: 'Marketing' },
      },
      iconSize: 15,
    },
  },
  {
    key: 'availability',
    label: 'Online Status',
    type: 'string',
    align: 'center',
    options: {
      icons: {
        online: { icon: 'CircleCheckBig', className: 'text-success' },
        busy: { icon: 'Clock3', className: 'text-warning-600' },
        offline: { icon: 'CircleOff', className: 'text-subtle' },
      },
      showText: false,
      iconSize: 16,
    },
  },
];

export function DepartmentIconsTable() {
  const data: TableDataResponse<DealerStaffRow> = {
    data: dealerStaffData,
    columns,
  };

  return (
    <DataTable
      data={data}
      tableId="dept-icons"
      title="Department and Status Icons"
      description="Per-value icons for departments and centered status icons"
    />
  );
}`,
      },
    },
  },
  render: () => {
    const columns: ColumnSchema[] = [
      {
        key: 'name',
        label: 'Name',
        type: 'string',
        sortable: true,
      },
      {
        key: 'department',
        label: 'Department',
        type: 'string',
        sortable: true,
        options: {
          icons: {
            Sales: { icon: 'HandCoins', className: 'text-emerald-600', label: 'Sales' },
            Finance: { icon: 'BadgeDollarSign', className: 'text-blue-500', label: 'Finance' },
            Service: { icon: 'Wrench', className: 'text-orange-500', label: 'Service' },
            Inventory: { icon: 'ClipboardList', className: 'text-violet-500', label: 'Inventory' },
            Marketing: { icon: 'Megaphone', className: 'text-pink-500', label: 'Marketing' },
          },
          iconSize: 15,
        },
      },
      {
        key: 'availability',
        label: 'Online Status',
        type: 'string',
        align: 'center',
        options: {
          icons: {
            online: { icon: 'CircleCheckBig', className: 'text-success' },
            busy: { icon: 'Clock3', className: 'text-warning-600' },
            offline: { icon: 'CircleOff', className: 'text-subtle' },
          },
          showText: false,
          iconSize: 16,
        },
      },
    ];

    const data: TableDataResponse<DealerStaffRow> = {
      data: dealerStaffData,
      columns,
    };

    return (
      <DataTable
        data={data}
        tableId="dept-icons"
        title="Department and Status Icons"
        description="Per-value icons for departments and centered status icons"
      />
    );
  },
};
