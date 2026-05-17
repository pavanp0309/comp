/**
 * PresetsList Component
 *
 * Displays list of filter presets as chips in AddFilterButton popover
 * Framework-agnostic, professional design
 */

import type { MouseEvent, ReactElement } from 'react';
import { useCallback } from 'react';
import type { FilterPreset } from '@/modules/data-table/features/filters/types';
import { cn } from '@/utils';

const QUICK_FILTER_LABEL = 'Quick Filters';

export interface PresetsListProps {
  presets: FilterPreset[];
  onSelectPreset: (preset: FilterPreset) => void;
  className?: string;
}

/**
 * PresetsList - Shows available filter presets as chips
 */
export function PresetsList({
  presets,
  onSelectPreset,
  className,
}: PresetsListProps): ReactElement | null {
  const hasPresets = presets.length > 0;
  const handlePresetSelect = useCallback(
    (preset: FilterPreset) => (_event: MouseEvent<HTMLButtonElement>) => {
      onSelectPreset(preset);
    },
    [onSelectPreset]
  );

  if (!hasPresets) {
    return null;
  }

  return (
    <div className={cn(className)}>
      <div className="mb-1.5">
        <p className="text-xs font-medium text-subtle uppercase tracking-wide">
          {QUICK_FILTER_LABEL}
        </p>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {presets.map((preset) => (
          <button
            type="button"
            key={preset.id}
            onClick={handlePresetSelect(preset)}
            className={cn(
              'px-2.5 py-1 rounded-full',
              'text-xs font-semibold',
              'bg-accent hover:bg-muted',
              'text-soft',
              'border border-dim',
              'transition-colors duration-150',
              'focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-1'
            )}
          >
            {preset.name}
          </button>
        ))}
      </div>
    </div>
  );
}
