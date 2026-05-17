import type { ColumnSchema } from '@d4ai/x1compoenents/data-table';

// ─── Table 1: Listing Status & Color ─────────────────────────────────────────

export interface ListingStatusRow {
  id: number;
  vehicle: string;
  email: string;
  listingStatus: string;
  condition: string;
  downloads: number;
  exteriorHex: string;
  exteriorName: string;
  actions: string;
}

export const listingStatusData: ListingStatusRow[] = [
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

export const listingStatusColumns: ColumnSchema[] = [
  {
    key: 'vehicle',
    label: 'Text',
    type: 'string',
    sortable: true,
    width: 150,
    options: {
      truncate: true,
      tooltip: true,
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

// ─── Table 2: Vehicle Specs — Numeric & Boolean ───────────────────────────────

export interface VehicleSpecRow {
  id: number;
  name: string;
  mileage: number;
  price: number;
  dealerDiscount: number;
  brochureSize: number;
  certified: boolean;
}

export const vehicleSpecData: VehicleSpecRow[] = [
  {
    id: 1,
    name: '2023 Toyota Camry XSE',
    mileage: 12400,
    price: 32500,
    dealerDiscount: 8.5,
    brochureSize: 2097152,
    certified: true,
  },
  {
    id: 2,
    name: '2023 Ford F-150 Lariat',
    mileage: 8200,
    price: 58900,
    dealerDiscount: 5.0,
    brochureSize: 3145728,
    certified: true,
  },
  {
    id: 3,
    name: '2022 Honda CR-V Sport',
    mileage: 31500,
    price: 24900,
    dealerDiscount: 12.0,
    brochureSize: 1572864,
    certified: false,
  },
  {
    id: 4,
    name: '2024 BMW 3 Series 330i',
    mileage: 3100,
    price: 47200,
    dealerDiscount: 2.5,
    brochureSize: 4194304,
    certified: true,
  },
  {
    id: 5,
    name: '2023 Tesla Model Y LR',
    mileage: 9800,
    price: 52990,
    dealerDiscount: 0.0,
    brochureSize: 5242880,
    certified: false,
  },
];

export const vehicleSpecColumns: ColumnSchema[] = [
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
];

// ─── Table 3: Service & Inspection Dates ─────────────────────────────────────

export interface ServiceDateRow {
  id: number;
  vehicle: string;
  serviceDate: string;
  certified: boolean;
  serviceState: string;
}

export const serviceDateData: ServiceDateRow[] = [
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

export const serviceDateColumns: ColumnSchema[] = [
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

// ─── Table 4: Dealer Staff — String Options & Image ───────────────────────────

export interface DealerStaffRow {
  id: number;
  staffCode: string;
  name: string;
  department: string;
  email: string;
  avatar: string;
  availability: string;
}

export const dealerStaffData: DealerStaffRow[] = [
  {
    id: 1,
    staffCode: 'sal-001',
    name: 'James Holloway',
    department: 'Sales',
    email: 'j.holloway@dealership.com',
    avatar: '',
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
    avatar: '',
    availability: 'busy',
  },
];

export const dealerStaffColumns: ColumnSchema[] = [
  {
    key: 'avatar',
    label: 'Image',
    type: 'image',
    width: 56,
    options: {
      size: 'sm',
      fallbackImage: 'https://randomuser.me/api/portraits/mesdfnsdf/56.jpg',
      fallbackText: 'abc',
    },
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
  {
    key: 'name',
    label: 'Text (Formatter)',
    type: 'string',
    // options: { formatter: (v) => v.toUpperCase() },
  },
];
