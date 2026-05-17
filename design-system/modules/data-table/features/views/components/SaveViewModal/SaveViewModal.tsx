/**
 * SaveViewModal Component
 *
 * Modal for saving the current table state as a view
 */

import type { ChangeEvent, ReactElement } from 'react';
import { useState } from 'react';
import { Button } from '@/components/core';
import { Dialog } from '@/components/overlays';
import type { ViewCreateData } from '@/modules/data-table/features/views/types';
import { cn } from '@/utils';

const INPUT_BASE_CLASS =
  'w-full px-3 py-2 border rounded-lg bg-background text-default placeholder:text-subtle focus:outline-none focus:ring-2 focus:ring-primary';
const SAVE_VIEW_MODAL_TITLE = 'Save View';

function formatCountLabel(count: number, singular: string, plural: string): string {
  return `${count} ${count === 1 ? singular : plural}`;
}

export interface SaveViewModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (viewData: ViewCreateData) => void;
  currentState: Omit<ViewCreateData, 'name' | 'description' | 'tags'>;
}

export function SaveViewModal({
  isOpen,
  onClose,
  onSave,
  currentState,
}: SaveViewModalProps): ReactElement {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');
  const { filters, sorting, pageSize, density, searchTerm } = currentState;

  const resetForm = () => {
    setName('');
    setDescription('');
    setError('');
  };

  const getValidationError = (trimmedName: string): string | null => {
    if (!trimmedName) {
      return 'View name is required';
    }

    if (trimmedName.length < 3) {
      return 'View name must be at least 3 characters';
    }

    if (trimmedName.length > 50) {
      return 'View name must be less than 50 characters';
    }

    return null;
  };

  const handleSave = (close: () => void) => {
    const trimmedName = name.trim();
    const trimmedDescription = description.trim();
    const validationError = getValidationError(trimmedName);
    if (validationError) {
      setError(validationError);
      return;
    }

    const viewData: ViewCreateData = {
      name: trimmedName,
      description: trimmedDescription || undefined,
      ...currentState,
    };

    onSave(viewData);
    resetForm();
    close();
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };
  const handleOpenChange = (open: boolean) => {
    if (!open) {
      handleClose();
    }
  };
  const handleNameChange = (event: ChangeEvent<HTMLInputElement>) => {
    setName(event.target.value);
    setError('');
  };
  const handleDescriptionChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
    setDescription(event.target.value);
  };

  const handleCancel = (close: () => void) => {
    close();
    handleClose();
  };

  return (
    <Dialog isOpen={isOpen} onOpenChange={handleOpenChange} title={SAVE_VIEW_MODAL_TITLE} size="md">
      {(close) => {
        const handleCancelClick = () => handleCancel(close);
        const handleSaveClick = () => handleSave(close);

        return (
          <div className="p-6 space-y-4">
            <div>
              <label htmlFor="view-name" className="block text-sm font-medium text-default mb-1">
                View Name <span className="text-error">*</span>
              </label>
              <input
                id="view-name"
                type="text"
                value={name}
                onChange={handleNameChange}
                className={cn(INPUT_BASE_CLASS, error ? 'border-error' : 'border-input')}
                autoFocus
              />
              {error && <p className="text-sm text-error mt-1">{error}</p>}
            </div>

            <div>
              <label
                htmlFor="view-description"
                className="block text-sm font-medium text-default mb-1"
              >
                Description (Optional)
              </label>
              <textarea
                id="view-description"
                value={description}
                onChange={handleDescriptionChange}
                placeholder="Describe what this view is for..."
                rows={3}
                className={cn(INPUT_BASE_CLASS, 'border-input')}
              />
            </div>

            <div className="bg-accent rounded-lg p-3 text-xs text-subtle">
              <p className="font-medium mb-1">This view will save:</p>
              <ul className="list-disc list-inside space-y-0.5">
                <li>{formatCountLabel(filters.length, 'filter', 'filters')}</li>
                <li>Column visibility & order</li>
                <li>{formatCountLabel(sorting.length, 'sort rule', 'sort rules')}</li>
                <li>Page size: {pageSize}</li>
                {density && <li>Density: {density}</li>}
                {searchTerm && <li>Search term: "{searchTerm}"</li>}
              </ul>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <Button variant="outline" onClick={handleCancelClick}>
                Cancel
              </Button>
              <Button variant="primary" onClick={handleSaveClick}>
                Save View
              </Button>
            </div>
          </div>
        );
      }}
    </Dialog>
  );
}
