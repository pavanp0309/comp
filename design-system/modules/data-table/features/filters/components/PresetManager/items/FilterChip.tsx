/**
 * FilterChip Component
 *
 * Displays an individual filter as a removable chip/pill
 * Example: "Revenue > 1000"
 */

import { Eye, EyeOff, X } from 'lucide-react';
import type { ReactElement } from 'react';
import { useEffect, useState, useTransition } from 'react';
import type { FilterRule } from '@/modules/data-table/features/filters/types';
import { getFilterDescription } from '@/modules/data-table/features/filters/utils';
import { cn } from '@/utils';

const CHIP_ICON_BUTTON_CLASS = 'p-1 rounded-full hover:bg-muted transition-colors';

export interface FilterChipProps {
  filter: FilterRule;
  columnLabel: string;
  onRemove: (filterId: string) => void;
  onUpdate: (filterId: string, updates: Partial<FilterRule>) => void;
  className?: string;
}

export function FilterChip({
  filter,
  columnLabel,
  onRemove,
  onUpdate,
  className,
}: FilterChipProps): ReactElement {
  const filterId = filter.id;
  const description = getFilterDescription(filter, columnLabel);
  const isEnabled = filter.isEnabled !== false;
  const [optimisticEnabled, setOptimisticEnabled] = useState(isEnabled);
  const [, startTransition] = useTransition();

  useEffect(() => {
    setOptimisticEnabled(isEnabled);
  }, [isEnabled]);

  const handleToggle = () => {
    const nextEnabled = !optimisticEnabled;
    setOptimisticEnabled(nextEnabled);
    startTransition(() => {
      onUpdate(filterId, { isEnabled: nextEnabled });
    });
  };

  const handleRemove = () => {
    onRemove(filterId);
  };
  const toggleLabel = optimisticEnabled ? 'Disable filter' : 'Enable filter';

  return (
    <div
      className={cn(
        'inline-flex items-center gap-2 h-8 pl-3 pr-2 rounded-full text-sm font-medium',
        'bg-muted text-soft',
        !optimisticEnabled && 'opacity-60 line-through',
        className
      )}
    >
      <span>{description}</span>
      <button
        type="button"
        onClick={handleToggle}
        className={CHIP_ICON_BUTTON_CLASS}
        aria-label={toggleLabel}
      >
        {optimisticEnabled ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
      </button>
      <button
        type="button"
        onClick={handleRemove}
        className={CHIP_ICON_BUTTON_CLASS}
        aria-label="Remove filter"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}
