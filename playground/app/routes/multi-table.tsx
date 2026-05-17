import { Button } from '@d4ai/x1compoenents/core';
import {
  DataTable,
  type DataTableConfig,
  type TableDataResponse,
} from '@d4ai/x1compoenents/data-table';
import { ChevronLeft, Users } from 'lucide-react';
import { Link, useNavigate, useParams } from 'react-router';
import {
  type Department,
  departmentColumns,
  departments,
  type Employee,
  employeeColumns,
  employees,
} from '../data/multiTableData';

export async function loader() {
  return {};
}

export function meta() {
  return [
    { title: 'Multi-Table Showcase - X1 Design System' },
    {
      name: 'description',
      content: 'Demonstration of multiple tables with navigation between parent and child data',
    },
  ];
}

const departmentConfig: DataTableConfig<Department> = {
  features: {
    sorting: true,
    search: true,
    columnManager: true,
  },
  layout: {
    density: 'comfortable',
    hoverable: true,
  },
};

const employeeConfig: DataTableConfig<Employee> = {
  features: {
    sorting: true,
    search: true,
    columnManager: true,
    filterManager: true,
  },
  layout: {
    density: 'comfortable',
    hoverable: true,
  },
};

export default function MultiTablePage() {
  const { deptId } = useParams();
  const navigate = useNavigate();

  if (deptId) {
    const department = departments.find((d) => d.id === deptId);
    const filteredEmployees = employees.filter((e) => e.departmentId === deptId);

    return (
      <div className="min-h-screen bg-accent p-8">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="flex items-center gap-4">
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigate('/multi-table')}
              className="gap-2"
            >
              <ChevronLeft className="h-4 w-4" />
              Back to Departments
            </Button>
            <h1 className="text-2xl font-bold text-default">
              Employees in {department?.name || 'Department'}
            </h1>
          </div>

          <div className="bg-card rounded-lg border border-border p-6 shadow-sm">
            <DataTable
              key={`dt-employees-${deptId}`}
              tableId={`dt-employees-${deptId}`}
              data={{ data: filteredEmployees, columns: employeeColumns }}
              config={employeeConfig}
              title="Employee List"
              description={`Detailed list of staff members belonging to the ${department?.name} team.`}
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-accent p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        <h1 className="text-2xl font-bold text-default">Company Departments</h1>

        <div className="bg-card rounded-lg border border-border p-6 shadow-sm">
          <DataTable
            key="dt-departments-parent"
            tableId="dt-departments-parent"
            data={{ data: departments, columns: departmentColumns }}
            config={departmentConfig}
            title="Departments Overview"
            description="Manage and explore different company divisions."
            customRenderers={{
              employeeCount: (value, row: Department) => (
                <Link
                  to={`/multi-table/${row.id}`}
                  className="text-primary-600 hover:underline flex items-center gap-2"
                >
                  <Users className="h-4 w-4" />
                  {value as React.ReactNode} Members
                </Link>
              ),
            }}
          />
        </div>
      </div>
    </div>
  );
}
