import { MultiSelectChips } from '@d4ai/x1compoenents/form';
import { ListFilter, Tags } from 'lucide-react';
import { Section } from '../shared';

export function MultiSelectChipsDemo() {
  const INLINE_TECH_STACK_CONFIG = {
    label: 'Project Tech Stack',
    initialItems: [
      { id: '1', name: 'React' },
      { id: '2', name: 'TypeScript' },
      { id: '3', name: 'Tailwind CSS' },
    ],
  };

  const POPOVER_FILTER_CONFIG = {
    label: 'Filter by Category',
    displayMode: 'popover' as const,
    initialItems: [{ id: '4', name: 'Design' }],
  };

  return (
    <div className="p-8 bg-white rounded-2xl shadow-sm flex flex-col gap-12">
      <Section
        title="Tag Management"
        description="Dynamic chip creation and removal driven by isolated configs."
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Inline Mode */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Tags className="w-4 h-4 text-indigo-500" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                Inline Input
              </span>
            </div>
            <MultiSelectChips {...INLINE_TECH_STACK_CONFIG} />
          </div>

          {/* Popover Mode */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <ListFilter className="w-4 h-4 text-indigo-500" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                Popover Selection
              </span>
            </div>
            <MultiSelectChips {...POPOVER_FILTER_CONFIG} />
          </div>
        </div>
      </Section>
    </div>
  );
}
