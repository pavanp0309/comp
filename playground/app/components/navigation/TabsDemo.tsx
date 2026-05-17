import { Tabs, type TabsItemData } from '@d4ai/x1compoenents/navigation';
import { Section } from '../shared';

export function TabsDemo() {
  const standardData: TabsItemData[] = [
    {
      title: 'Dashboard',
      titleIcon: 'LayoutDashboard',
      content: (
        <div className="p-6 bg-slate-50 rounded-xl border border-slate-200 animate-in fade-in slide-in-from-bottom-2">
          <h4 className="text-sm font-medium mb-2">System Overview</h4>
          <p className="text-sm text-slate-600 leading-relaxed">
            This dashboard provides a quick overview of your recent activity, performance metrics,
            and system status. Monitor key indicators and pending tasks at a glance.
          </p>
        </div>
      ),
    },
    {
      title: 'Activity',
      titleIcon: 'Activity',
      content: (
        <div className="p-6 bg-slate-50 rounded-xl border border-slate-200 animate-in fade-in slide-in-from-bottom-2">
          <h4 className="text-sm font-medium mb-2">Recent Logs</h4>
          <p className="text-sm text-slate-600 leading-relaxed">
            View your latest interactions and actions taken across the platform. Includes recent
            file uploads, comments, and status updates.
          </p>
        </div>
      ),
    },
    {
      title: 'Settings',
      titleIcon: 'Settings',
      disabled: true,
      content: <p>Account preferences and privacy controls.</p>,
    },
  ];

  const iconOnlyData: TabsItemData[] = [
    { title: '', titleIcon: 'Twitter', content: 'Connect with Twitter' },
    { title: '', titleIcon: 'Instagram', content: 'Sync Instagram Feed' },
    { title: '', titleIcon: 'Info', content: 'Platform Documentation' },
  ];

  return (
    <div className="p-8 bg-white rounded-2xl shadow-sm flex flex-col gap-16">
      <Section
        title="Horizontal Tabs"
        description="The default tabbed interface with text and icons, using standard font weights."
      >
        <div className="max-w-4xl  rounded-2xl overflow-hidden bg-white shadow-sm">
          <Tabs data={standardData} orientation="horizontal" />
        </div>
      </Section>

      <Section
        title="Vertical Orientation"
        description="Ideal for navigation within settings pages or side-panel inspectors."
      >
        <div className="max-w-4xl rounded-2xl overflow-hidden bg-white shadow-sm min-h-[300px]">
          <Tabs data={standardData} orientation="vertical" />
        </div>
      </Section>

      <Section
        title="Icon-Only Tabs"
        description="A compact variant for toolbars or social integration panels."
      >
        <div className="max-w-md rounded-2xl overflow-hidden bg-white shadow-sm">
          <Tabs data={iconOnlyData} className="p-6" />
        </div>
      </Section>
    </div>
  );
}
