import { MultiSelect } from '@d4ai/x1compoenents/form';
import { ShoppingBag, Users } from 'lucide-react';
import { Section } from '../shared';

export function MultiSelectDemo() {
  const CATEGORIES = [
    { id: 'electronics', name: 'Electronics' },
    { id: 'furniture', name: 'Furniture' },
    { id: 'sports', name: 'Sports & Outdoors' },
    { id: 'clothing', name: 'Clothing' },
    { id: 'garden', name: 'Garden & Tools' },
  ];

  const BASIC_MULTI_CONFIG = {
    items: CATEGORIES,
    allowSelectAll: true,
    placeholder: 'Choose departments...',
  };

  const SEARCH_MULTI_CONFIG = {
    ...BASIC_MULTI_CONFIG,
    enableSearch: true,
  };

  const ASYNC_TEAM_CONFIG = {
    label: 'Assign Team Members',
    placeholder: 'Search by name...',
    enableSearch: true,
    asyncConfig: {
      fetchOptions: async (query: string) => {
        const res = await fetch(`https://dummyjson.com/users/search?q=${query}`);
        const data = await res.json();
        return data.users.map((u) => ({
          id: u.id.toString(),
          name: `${u.firstName} ${u.lastName}`,
        }));
      },
    },
  };

  const INVALID_MULTI_CONFIG = {
    items: CATEGORIES,
    isInvalid: true,
    errorMessage: 'At least one category must be selected for the report.',
    placeholder: 'Selection required...',
  };

  return (
    <div className="p-8 bg-white rounded-2xl shadow-sm flex flex-col gap-12">
      <Section
        title="Standard Selection"
        description="Internal list selection with toggle capability."
      >
        <div className="max-w-md space-y-4">
          <div className="flex items-center gap-2 mb-2">
            <ShoppingBag className="w-4 h-4 text-indigo-500" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
              Departments
            </span>
          </div>
          <MultiSelect {...BASIC_MULTI_CONFIG} />
        </div>
      </Section>

      <Section
        title="Searchable Selection"
        description="Includes real-time filtering for long lists."
      >
        <div className="max-w-md space-y-4">
          <div className="flex items-center gap-2 mb-2">
            <ShoppingBag className="w-4 h-4 text-indigo-500" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
              Searchable Inventory
            </span>
          </div>
          <MultiSelect {...SEARCH_MULTI_CONFIG} />
        </div>
      </Section>

      <Section title="Async Search" description="Remote data fetching config.">
        <div className="max-w-md space-y-4">
          <div className="flex items-center gap-2 mb-2">
            <Users className="w-4 h-4 text-indigo-500" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
              Employee Directory
            </span>
          </div>
          <MultiSelect {...ASYNC_TEAM_CONFIG} />
        </div>
      </Section>

      <Section title="Validation" description="Invalid state spread from config.">
        <div className="max-w-md">
          <MultiSelect {...INVALID_MULTI_CONFIG} />
        </div>
      </Section>
    </div>
  );
}
