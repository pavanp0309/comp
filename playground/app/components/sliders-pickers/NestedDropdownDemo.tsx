import { NestedDropdown } from '@d4ai/x1compoenents/form';
import { FolderTree } from 'lucide-react';
import { Section } from '../shared';

export function NestedDropdownDemo() {
  const departmentData = [
    {
      id: '1',
      name: 'Engineering',
      children: [
        { id: '1-1', name: 'Frontend' },
        {
          id: '1-2',
          name: 'Backend',
          children: [
            { id: '1-2-1', name: 'Node.js' },
            { id: '1-2-2', name: 'Python' },
          ],
        },
      ],
    },
    {
      id: '2',
      name: 'Design',
      children: [
        { id: '2-1', name: 'UI/UX' },
        { id: '2-2', name: 'Graphics' },
      ],
    },
  ];

  return (
    <div className="p-8 bg-white border border-slate-200 rounded-2xl shadow-sm flex flex-col gap-12">
      <Section
        title="Menu Style"
        description="Displays the tree inside a popover, ideal for space-constrained layouts."
      >
        <div className="w-fit">
          <NestedDropdown
            data={departmentData}
            showInPopover={true}
            triggerLabel="Select Department"
            selectionMode="multiple"
            showCheckbox={true}
          />
        </div>
      </Section>

      <Section
        title="Inline Tree"
        description="Standard tree view with checkboxes for bulk selection."
      >
        <div className="max-w-sm p-4 border border-slate-100 rounded-xl bg-slate-50/50">
          <div className="flex items-center gap-2 mb-4">
            <FolderTree className="w-4 h-4 text-slate-400" />
            <span className="text-xs font-medium text-slate-600">Resource Hierarchy</span>
          </div>
          <NestedDropdown data={departmentData} selectionMode="multiple" showCheckbox={true} />
        </div>
      </Section>
      <Section title="Navigation Links" description="Tree nodes acting as external links.">
        <div className="max-w-sm">
          <NestedDropdown
            data={[
              { id: '1', name: 'Cloud Dashboard', href: 'https://google.com' },
              {
                id: '2',
                name: 'Documentation',
                children: [
                  { id: '2-1', name: 'API Reference', href: '#' },
                  { id: '2-2', name: 'CLI Guide', href: '#' },
                ],
              },
            ]}
          />
        </div>
      </Section>
    </div>
  );
}
