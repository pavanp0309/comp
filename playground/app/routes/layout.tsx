import { AppContent, AppShell, AppSidebar, AppTopbar } from '@d4ai/x1compoenents/app-shell';
import { Flex, ScrollArea } from '@d4ai/x1compoenents/layout';
import { Breadcrumb, type SidebarNavSection } from '@d4ai/x1compoenents/navigation';
import { Outlet, useLocation, useNavigate } from 'react-router';
import { TopbarContent } from '~/components/TopbarContent';
import { useAppNav } from '~/utils/useAppNav';

const navData: SidebarNavSection[] = [
  {
    id: 'main',
    items: [
      {
        id: 'dashboard',
        label: 'Dashboard',
        icon: 'LayoutDashboard',
        expanded: true,
        children: [
          { id: 'dashboard-resellers', label: 'Resellers', route: '/layout/resellers' },
          { id: 'dashboard-rooftops', label: 'Rooftops', route: '/layout/rooftops' },
          { id: 'dashboard-stores', label: 'Stores', route: '/layout/stores' },
          { id: 'dashboard-forms', label: 'Forms', route: '/layout/forms' },
          { id: 'dashboard-billing', label: 'Billing' },
          { id: 'dashboard-search', label: 'Search' },
        ],
      },
    ],
  },

  {
    id: 'resellers',
    label: 'V13',
    items: [
      {
        id: 'v13-reseller',
        label: 'Reseller',
        icon: 'Users',
        children: [
          { id: 'v13-resellers', label: 'Resellers', route: '/layout/v13-resellers' },
          { id: 'v13-rooftops', label: 'Rooftops', route: '/layout/v13-rooftops' },
          { id: 'v13-stores', label: 'Stores', route: '/layout/v13-stores' },
          { id: 'v13-forms', label: 'Forms', route: '/layout/v13-forms' },
          { id: 'v13-billing', label: 'Billing', route: '/layout/v13-billing' },
          { id: 'v13-search', label: 'Search', route: '/layout/v13-search' },
        ],
      },
    ],
  },

  {
    id: 'admin',
    label: 'Admin',
    items: [
      {
        id: 'application-config',
        label: 'Application Config',
        icon: 'PanelsTopLeft',
        children: [
          { id: 'app-imports', label: 'Imports' },
          { id: 'app-exports', label: 'Exports' },
          { id: 'app-domain-data', label: 'Domain Data' },
          { id: 'app-profiles', label: 'Profiles' },
          { id: 'app-rules', label: 'Rules' },
        ],
      },
      {
        id: 'system-config',
        label: 'System Config',
        icon: 'Settings',
        children: [
          { id: 'system-app-definitions', label: 'App Definitions' },
          { id: 'system-user-roles', label: 'User Roles' },
        ],
      },
    ],
  },
];

export default function Layout() {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const { selectedKey, onSelectionChange, breadcrumbs, pageTitle } = useAppNav({
    navData,
    pathname,
    navigate,
    homeCrumb: { id: 'home', label: 'Home', href: '/layout' },
  });

  return (
    <AppShell>
      <AppSidebar
        logo={<img src="/evs.png" alt="EVS" className="h-6 w-auto" />}
        logoCollapsed={<img src="/evs_mobile.svg" alt="EVS" className="h-6 w-auto" />}
        navData={navData}
        selectedKey={selectedKey}
        onSelectionChange={onSelectionChange}
      />
      <AppContent>
        <AppTopbar>
          <TopbarContent user={{ name: 'John Doe', role: 'Admin' }} />
        </AppTopbar>

        <Flex justify="between" align="center" className="px-4 py-4">
          <h2 className="text-sm font-semibold text-default">{pageTitle}</h2>
          <Breadcrumb items={breadcrumbs} onNavigate={navigate} />
        </Flex>
        <ScrollArea className="flex-1">
          <div className="mx-2 mb-2 rounded-lg bg-card p-2">
            <Outlet />
          </div>
        </ScrollArea>
      </AppContent>
    </AppShell>
  );
}
