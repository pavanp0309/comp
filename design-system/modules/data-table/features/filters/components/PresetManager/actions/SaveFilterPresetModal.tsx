import type { ChangeEvent, ReactElement } from 'react';
import { useState } from 'react';
import { Button } from '@/components/core';
import { Dialog } from '@/components/overlays';
import type {
  FilterPresetSaveOptions,
  FilterRule,
} from '@/modules/data-table/features/filters/types';
import { getFilterDescription } from '@/modules/data-table/features/filters/utils';
import { cn } from '@/utils';

const INPUT_BASE_CLASS =
  'w-full px-3 py-2 bg-background border border-input rounded-md text-sm placeholder:text-subtle focus:outline-none focus:ring-2 focus:ring-primary-200';
const EMPTY_COLUMN_LABELS: Record<string, string> = {};

export interface SaveFilterPresetModalProps {
  isOpen: boolean;
  filters: FilterRule[];
  columnLabels?: Record<string, string>;
  onSave: (name: string, options?: FilterPresetSaveOptions) => void;
  onCancel: () => void;
}

/**
 * SaveFilterPresetModal - Save filters as a preset
 */
export function SaveFilterPresetModal({
  isOpen,
  filters,
  columnLabels = EMPTY_COLUMN_LABELS,
  onSave,
  onCancel,
}: SaveFilterPresetModalProps): ReactElement {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');

  const resetForm = () => {
    setName('');
    setDescription('');
    setError('');
  };

  const handleSave = (): boolean => {
    const trimmedName = name.trim();
    const trimmedDescription = description.trim();
    if (!trimmedName) {
      setError('Please enter a name for this filter preset');
      return false;
    }

    onSave(trimmedName, {
      description: trimmedDescription || undefined,
    });

    resetForm();
    return true;
  };

  const handleCancel = () => {
    resetForm();
    onCancel();
  };

  const handleOpenChange = (open: boolean) => {
    if (!open) {
      handleCancel();
    }
  };

  const handleNameChange = (event: ChangeEvent<HTMLInputElement>) => {
    setName(event.target.value);
    setError('');
  };

  const handleDescriptionChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
    setDescription(event.target.value);
  };

  return (
    <Dialog isOpen={isOpen} onOpenChange={handleOpenChange} title="Save Filter Preset" size="md">
      {(close) => {
        const handleCancelClick = () => {
          close();
          handleCancel();
        };
        const handleSaveClick = () => {
          if (handleSave()) {
            close();
          }
        };

        return (
          <div className="p-6 space-y-4">
            <div>
              <label htmlFor="preset-name" className="block text-sm font-medium mb-1.5">
                Name <span className="text-error">*</span>
              </label>
              <input
                id="preset-name"
                type="text"
                value={name}
                onChange={handleNameChange}
                placeholder="e.g., High Revenue Orders"
                className={INPUT_BASE_CLASS}
                autoFocus
              />
              {error && <p className="mt-1.5 text-sm text-error">{error}</p>}
            </div>

            <div>
              <label htmlFor="preset-description" className="block text-sm font-medium mb-1.5">
                Description <span className="text-subtle">(optional)</span>
              </label>
              <textarea
                id="preset-description"
                value={description}
                onChange={handleDescriptionChange}
                placeholder="Brief description of this filter preset..."
                rows={3}
                className={cn(INPUT_BASE_CLASS, 'resize-none')}
              />
            </div>

            <div>
              <div className="block text-sm font-medium mb-1.5">Preview</div>
              <div className="p-3 bg-accent border border-border rounded-md">
                {filters.length === 0 ? (
                  <p className="text-sm text-subtle">No filters to save</p>
                ) : (
                  <ul className="space-y-1.5">
                    {filters.map((filter) => {
                      const columnLabel = columnLabels[filter.columnId] ?? filter.columnId;
                      const description = getFilterDescription(filter, columnLabel);

                      return (
                        <li key={filter.id} className="text-sm flex items-start gap-2">
                          <span className="text-subtle">-</span>
                          <span>{description}</span>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <Button variant="outline" onClick={handleCancelClick}>
                Cancel
              </Button>
              <Button variant="primary" onClick={handleSaveClick} isDisabled={filters.length === 0}>
                Save Preset
              </Button>
            </div>
          </div>
        );
      }}
    </Dialog>
  );
}
