import { SimpleDataTable, type SimpleDataTableConfig } from '@d4ai/x1compoenents/data-table/simple';
import type { ColumnDef } from '@tanstack/react-table';
import { type Product, products } from '../data/products';
import type { Route } from './+types/simpledatatable';

export function meta(_args: Route.MetaArgs) {
  return [
    { title: 'SimpleDataTable Demo' },
    {
      name: 'description',
      content: 'Lightweight SimpleDataTable with search, sorting, and pagination.',
    },
  ];
}

export async function loader() {
  return { rows: products };
}

const simpleColumns: ColumnDef<Product, unknown>[] = [
  {
    accessorKey: 'name',
    header: 'Product Name',
    size: 280,
  },
  {
    accessorKey: 'category',
    header: 'Category',
    size: 140,
  },
  {
    accessorKey: 'price',
    header: 'Price',
    size: 120,
    cell: ({ getValue }) => {
      const value = Number(getValue());
      return Number.isFinite(value) ? `$${value.toFixed(2)}` : '-';
    },
  },
  {
    accessorKey: 'stock',
    header: 'Stock',
    size: 100,
  },
  {
    accessorKey: 'status',
    header: 'Status',
    size: 140,
  },
];

const simpleTableConfig: SimpleDataTableConfig<Product> = {
  search: {
    placeholder: 'Search simple table...',
    debounce: 150,
  },
  pagination: {
    pageSize: 10,
    pageSizeOptions: [5, 10, 20, 50],
  },
  layout: {
    density: 'comfortable',
    striped: true,
    hoverable: true,
    bordered: true,
  },
};

export default function SimpleDataTableDemo({ loaderData }: Route.ComponentProps) {
  return (
    <div className="min-h-screen bg-accent">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="bg-card rounded-lg border border-border p-6">
          <SimpleDataTable
            data={loaderData.rows}
            columns={simpleColumns}
            config={simpleTableConfig}
            title="Simple Product Table"
            description="Lightweight variant with fixed search, sorting, and pagination only."
          />
        </div>
      </div>
    </div>
  );
}
