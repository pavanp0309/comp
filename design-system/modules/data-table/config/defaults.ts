import type { DataTableConfig } from '@/modules/data-table/types/table';

// Default DataTable Configuration
export const DEFAULT_CONFIG: Partial<DataTableConfig<unknown>> = {
  features: {
    sorting: true,
    pagination: {
      pageSize: 10,
      pageSizeOptions: [5, 10, 20, 50, 100],
    },

    search: {
      placeholder: 'Search...',
      debounce: 200,
    },
    views: false,
    columnManager: true,
    filterManager: false,
  },
  layout: {
    density: 'comfortable',
    striped: true,
    bordered: false,
    hoverable: true,
    fullWidth: true,
  },
  behavior: {
    loading: false,
  },
};
