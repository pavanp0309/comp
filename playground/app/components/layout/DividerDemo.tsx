import { Divider } from '@d4ai/x1compoenents/layout';
import { Section } from '../shared';

export function DividerDemo() {
  return (
    <div className="space-y-8">
      <Section
        title="Horizontal Dividers"
        description="The default orientation used to separate blocks of content vertically."
      >
        <div className="p-6 bg-white border rounded-lg space-y-4">
          <div className="flex items-center gap-2 text-slate-600">
            <span className="text-sm font-medium">Content Block A</span>
          </div>

          <Divider />

          <div className="flex items-center gap-2 text-slate-600">
            <span className="text-sm font-medium">Content Block B</span>
          </div>
        </div>
      </Section>

      <Section
        title="Vertical Dividers"
        description="Centered vertical separators. Use h-{value} for partial height or self-stretch for full height."
      >
        <div className="flex items-center gap-6 p-6 bg-white border rounded-lg h-24">
          <div className="flex-1 text-center">
            <p className="text-xs text-slate-500 uppercase tracking-wider">Storage</p>
            <p className="font-bold text-indigo-600">85%</p>
          </div>

          <Divider orientation="vertical" className="self-stretch bg-blue border-blue-500" />

          <div className="flex-1 text-center">
            <p className="text-xs text-slate-500 uppercase tracking-wider">Users</p>
            <p className="font-bold text-indigo-600">1.2k</p>
          </div>

          <Divider orientation="vertical" className="self-stretch" />

          <div className="flex-1 text-center">
            <p className="text-xs text-slate-500 uppercase tracking-wider">Status</p>
            <p className="font-bold text-green-600">Active</p>
          </div>
        </div>
      </Section>
    </div>
  );
}
