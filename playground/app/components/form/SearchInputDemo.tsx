import { SearchInput } from '@d4ai/x1compoenents/form';
import { useState } from 'react';
import { Section } from '../shared';

export function SearchInputDemo() {
  const [query, setQuery] = useState('');

  const GLOBAL_SEARCH_CONFIG = {
    placeholder: 'Search products...',
    value: query,
    onChange: setQuery,
  };

  return (
    <div className="p-8 bg-white rounded-2xl shadow-sm flex flex-col gap-12">
      <Section
        title="Global Search"
        description="A specialized input driven by an isolated state config."
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
              Active Search
            </span>
            <SearchInput {...GLOBAL_SEARCH_CONFIG} />
            <p className="text-[10px] text-slate-500 italic">
              Current query: <span className="text-indigo-600 font-mono">{query || 'none'}</span>
            </p>
          </div>
        </div>
      </Section>
    </div>
  );
}
