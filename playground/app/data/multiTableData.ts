import type { ColumnSchema } from '@d4ai/x1compoenents/data-table';

export interface Department {
  id: string;
  name: string;
  location: string;
  employeeCount: number;
}

export interface Employee {
  id: string;
  departmentId: string;
  firstName: string;
  lastName: string;
  role: string;
  email: string;
  status: 'active' | 'on-leave' | 'inactive';
}

export const departments: Department[] = [
  { id: 'dept-1', name: 'Engineering', location: 'San Francisco', employeeCount: 12 },
  { id: 'dept-2', name: 'Product', location: 'New York', employeeCount: 5 },
  { id: 'dept-3', name: 'Design', location: 'London', employeeCount: 8 },
  { id: 'dept-4', name: 'Marketing', location: 'Tokyo', employeeCount: 15 },
];

export const employees: Employee[] = [
  // Engineering
  {
    id: 'emp-1',
    departmentId: 'dept-1',
    firstName: 'Alice',
    lastName: 'Johnson',
    role: 'Frontend Lead',
    email: 'alice@company.com',
    status: 'active',
  },
  {
    id: 'emp-2',
    departmentId: 'dept-1',
    firstName: 'Bob',
    lastName: 'Smith',
    role: 'Backend Dev',
    email: 'bob@company.com',
    status: 'active',
  },
  {
    id: 'emp-3',
    departmentId: 'dept-1',
    firstName: 'Charlie',
    lastName: 'Davis',
    role: 'DevOps Engineer',
    email: 'charlie@company.com',
    status: 'active',
  },

  // Product
  {
    id: 'emp-4',
    departmentId: 'dept-2',
    firstName: 'Diana',
    lastName: 'Prince',
    role: 'Product Manager',
    email: 'diana@company.com',
    status: 'active',
  },
  {
    id: 'emp-5',
    departmentId: 'dept-2',
    firstName: 'Edward',
    lastName: 'Norton',
    role: 'UX Researcher',
    email: 'edward@company.com',
    status: 'on-leave',
  },

  // Design
  {
    id: 'emp-6',
    departmentId: 'dept-3',
    firstName: 'Fiona',
    lastName: 'Gallagher',
    role: 'Visual Designer',
    email: 'fiona@company.com',
    status: 'active',
  },
  {
    id: 'emp-7',
    departmentId: 'dept-3',
    firstName: 'George',
    lastName: 'Lucas',
    role: 'Illustrator',
    email: 'george@company.com',
    status: 'active',
  },

  // Marketing
  {
    id: 'emp-8',
    departmentId: 'dept-4',
    firstName: 'Hannah',
    lastName: 'Montana',
    role: 'Content Strategist',
    email: 'hannah@company.com',
    status: 'active',
  },
  {
    id: 'emp-9',
    departmentId: 'dept-4',
    firstName: 'Ian',
    lastName: 'McKellen',
    role: 'SEO Specialist',
    email: 'ian@company.com',
    status: 'inactive',
  },
];

export const departmentColumns: ColumnSchema[] = [
  { key: 'name', label: 'Department Name', type: 'string', sortable: true, filterable: true },
  { key: 'location', label: 'Location', type: 'string', sortable: true, filterable: true },
  { key: 'employeeCount', label: 'Employees', type: 'number', sortable: true, filterable: false },
];

export const employeeColumns: ColumnSchema[] = [
  { key: 'firstName', label: 'First Name', type: 'string', sortable: true, filterable: true },
  { key: 'lastName', label: 'Last Name', type: 'string', sortable: true, filterable: true },
  { key: 'role', label: 'Role', type: 'string', sortable: true, filterable: true },
  { key: 'email', label: 'Email', type: 'string', sortable: true, filterable: true },
  {
    key: 'status',
    label: 'Status',
    type: 'badge',
    sortable: true,
    filterable: true,
    options: {
      badges: {
        active: 'success',
        'on-leave': 'warning',
        inactive: 'secondary',
      },
    },
  },
];
