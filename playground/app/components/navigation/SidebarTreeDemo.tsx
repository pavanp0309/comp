import { SidebarTree } from '@d4ai/x1compoenents/navigation';
import { LayoutDashboard, Settings, ShieldCheck, ShoppingCart, Users } from 'lucide-react';
import { Section } from '../shared';

export function SidebarTreeDemo() {
  const sections = [
    {
      id: 'mgmt',
      label: 'Management',
      items: [
        {
          id: 'dash',
          label: 'Dashboard',
          icon: <LayoutDashboard className="w-4 h-4" />,
          children: [
            { id: 'dash-analytics', label: 'Real-time Analytics' },
            { id: 'dash-reports', label: 'Weekly Reports' },
          ],
        },
        { id: 'orders', label: 'Orders', icon: <ShoppingCart className="w-4 h-4" /> },
      ],
    },
    {
      id: 'sys',
      label: 'System',
      items: [
        { id: 'users', label: 'Team Members', icon: <Users className="w-4 h-4" /> },
        {
          id: 'security',
          label: 'Security',
          icon: <ShieldCheck className="w-4 h-4" />,
          children: [
            { id: 'sec-roles', label: 'Role Permissions' },
            { id: 'sec-logs', label: 'Audit Trail' },
          ],
        },
        { id: 'settings', label: 'Preferences', icon: <Settings className="w-4 h-4" /> },
      ],
    },
  ];

  return (
    <Section
      title="Sidebar Tree"
      description="Hierarchical navigation with section grouping and collapsible folders."
    >
      <div className="flex gap-8">
        <div className="w-72 border rounded-2xl bg-card shadow-xl overflow-hidden">
          <div className="p-4 border-b bg-slate-50/50">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-bold">
                A
              </div>
              <span className="font-bold text-slate-900">Admin Panel</span>
            </div>
          </div>
          <SidebarTree
            sections={sections}
            defaultExpandedKeys={['dash', 'security']}
            className="p-2"
          />
        </div>

        <div className="flex-1 p-8 border-2 border-dashed rounded-2xl flex items-center justify-center text-slate-400 italic text-sm">
          Select an item from the sidebar to view content
        </div>
      </div>
    </Section>
  );
}
