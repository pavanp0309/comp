import { index, type RouteConfig, route } from '@react-router/dev/routes';

export default [
  index('routes/home.tsx'),
  route('multi-table/:deptId?', 'routes/multi-table.tsx'),
  route('components', 'routes/components.tsx'),
  route('datatable', 'routes/showcaseDataTable.tsx'),
  route('form', 'routes/form.tsx'),
  route('full-datatable', 'routes/fullDataTable.tsx'),
  route('simpledatatable', 'routes/simpleDataTable.tsx'),
  route('layout', 'routes/layout.tsx', [
    index('routes/layout/start.tsx'),
    route('dashboard', 'routes/layout/dashboard.tsx'),
    route('resellers', 'routes/layout/resellers.tsx'),
    route('forms', 'routes/layout/forms.tsx'),
    route('rooftops', 'routes/layout/rooftops.tsx'),
    route('stores', 'routes/layout/stores.tsx'),
    route('catalog', 'routes/layout/catalog.tsx'),
    route('v13-resellers', 'routes/layout/v13-resellers.tsx'),
    route('v13-rooftops', 'routes/layout/v13-rooftops.tsx'),
    route('v13-stores', 'routes/layout/v13-stores.tsx'),
    route('v13-forms', 'routes/layout/v13-forms.tsx'),
    route('v13-billing', 'routes/layout/v13-billing.tsx'),
    route('v13-search', 'routes/layout/v13-search.tsx'),
  ]),
] satisfies RouteConfig;
