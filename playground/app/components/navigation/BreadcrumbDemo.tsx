import { Breadcrumb } from '@d4ai/x1compoenents/navigation';
import { Home } from 'lucide-react';
import { Section } from '../shared';

export function BreadcrumbDemo() {
  const items = [
    { id: 'home', label: <Home className="w-4 h-4" />, href: '#' },
    { id: 'inventory', label: 'Inventory', href: '#' },
    { id: 'electronics', label: 'Electronics', href: '#' },
    { id: 'smartphones', label: 'Smartphones', isCurrent: true },
  ];

  return (
    <Section
      title="Breadcrumb"
      description="Indicates the current page's location within a navigational hierarchy."
    >
      <div className="p-6 bg-white border rounded-xl shadow-sm">
        <Breadcrumb items={items} className="text-slate-600 font-medium" />

        <div className="mt-8 p-4 bg-slate-50 rounded-lg border border-dashed border-slate-200">
          <p className="text-xs text-slate-400 uppercase font-bold mb-2">Visual Preview</p>
          <h2 className="text-2xl font-bold text-slate-800">Smartphones Catalog</h2>
        </div>
      </div>
    </Section>
  );
}
