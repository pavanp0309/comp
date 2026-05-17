import { SearchInput } from '@d4ai/x1compoenents/form';
import { ChevronRight, Layers } from 'lucide-react';
import { useMemo, useState } from 'react';
import { demoMap } from '../components';
import { type ComponentGroup, type ComponentMenuItem, componentMenu } from '../components/meta';

export default function ComponentsDemo() {
  const [active, setActive] = useState<ComponentMenuItem>('button');
  const [query, setQuery] = useState('');

  const ActiveDemo = demoMap[active];
  const activeMeta = componentMenu.find((item) => item.id === active);

  const groupOrder: ComponentGroup[] = [
    'Core',
    'Date Time',
    'Disclosure',
    'Feedback Status',
    'Sliders & Pickers',
    'Form',
    'Media',
    'Navigation',
    'Overlays',
    'Layout',
  ];

  const groupedMenu = useMemo(() => {
    const filtered = componentMenu.filter((item) =>
      item.label.toLowerCase().includes(query.toLowerCase())
    );

    return filtered.reduce<Record<ComponentGroup, typeof filtered>>(
      (acc, item) => {
        if (!acc[item.group]) {
          acc[item.group] = [];
        }
        acc[item.group].push(item);
        return acc;
      },
      {} as Record<ComponentGroup, typeof filtered>
    );
  }, [query]);

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      <aside className="w-80 border-r border-border bg-card flex flex-col">
        <div className="p-6 border-b border-border">
          <div className="flex items-center gap-2 mb-4">
            <Layers className="text-primary" size={20} />
            <h1 className="font-bold text-lg">Design System</h1>
          </div>
          <SearchInput placeholder="Search components..." value={query} onValueChange={setQuery} />
        </div>

        <nav className="flex-1 overflow-y-auto p-4 space-y-6">
          {groupOrder.map((group) => {
            const items = groupedMenu[group];
            if (!items || items.length === 0) return null;

            return (
              <div key={group}>
                <div className="px-3 mb-2 text-xs font-semibold uppercase tracking-wide text-subtle">
                  {group}
                </div>
                <div className="space-y-1">
                  {items.map((item) => (
                    <button
                      type="button"
                      key={item.id}
                      onClick={() => setActive(item.id)}
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-md text-sm transition-colors ${
                        active === item.id
                          ? 'bg-primary text-primary-foreground font-medium'
                          : 'text-soft hover:bg-muted hover:text-default'
                      }`}
                    >
                      {item.label}
                      {active === item.id && <ChevronRight size={14} />}
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </nav>
      </aside>

      <main className="flex-1 overflow-y-auto bg-muted/20">
        <div className="max-w-5xl mx-auto p-10 space-y-8">
          <header className="space-y-2 border-b border-border pb-8">
            <div className="text-xs font-bold uppercase tracking-widest text-primary">
              {activeMeta?.group}
            </div>
            <h2 className="text-4xl font-extrabold tracking-tight text-default">
              {activeMeta?.label}
            </h2>
            <p className="text-lg text-subtle">{activeMeta?.summary}</p>
          </header>

          <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden">
            {ActiveDemo ? <ActiveDemo key={active} /> : <p>Demo coming soon...</p>}
          </div>
        </div>
      </main>
    </div>
  );
}
