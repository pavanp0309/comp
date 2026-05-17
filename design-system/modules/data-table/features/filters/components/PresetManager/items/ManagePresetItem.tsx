/**
 * ManagePresetItem Component
 *
 * Displays a single filter preset item in management mode with inline editing
 */

import { Check, Pencil, Trash2, X } from 'lucide-react';
import type { ChangeEvent, KeyboardEventHandler, ReactElement } from 'react';

const ROW_CLASS = 'group flex items-center gap-2 px-3 py-2 rounded-md hover:bg-accent';
const ICON_BUTTON_CLASS = 'p-1 rounded hover:bg-muted transition-colors';

interface ManagePresetItemProps {
  presetId: string;
  presetName: string;
  isEditing: boolean;
  editingName: string;
  onStartEdit: (presetId: string, currentName: string) => void;
  onSaveEdit: (presetId: string) => void;
  onCancelEdit: () => void;
  onEditingNameChange: (name: string) => void;
  onDelete: (presetId: string) => void;
}

export function ManagePresetItem({
  presetId,
  presetName,
  isEditing,
  editingName,
  onStartEdit,
  onSaveEdit,
  onCancelEdit,
  onEditingNameChange,
  onDelete,
}: ManagePresetItemProps): ReactElement {
  const handleInputKeyDown: KeyboardEventHandler<HTMLInputElement> = (event) => {
    if (event.key === 'Enter') {
      onSaveEdit(presetId);
    } else if (event.key === 'Escape') {
      onCancelEdit();
    }
  };
  const handleSave = () => onSaveEdit(presetId);
  const handleStartEdit = () => onStartEdit(presetId, presetName);
  const handleDelete = () => onDelete(presetId);
  const handleEditingNameChange = (event: ChangeEvent<HTMLInputElement>) => {
    onEditingNameChange(event.target.value);
  };

  if (isEditing) {
    return (
      <div className={ROW_CLASS}>
        <input
          type="text"
          value={editingName}
          onChange={handleEditingNameChange}
          onKeyDown={handleInputKeyDown}
          className="flex-1 px-2 py-1 text-sm border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
          // biome-ignore lint/a11y/noAutofocus: intentional focus when renaming preset
          autoFocus
        />
        <button
          type="button"
          onClick={handleSave}
          className="p-1 rounded hover:bg-muted text-success-600"
          aria-label="Save"
        >
          <Check className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={onCancelEdit}
          className="p-1 rounded hover:bg-muted"
          aria-label="Cancel"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    );
  }

  return (
    <div className={ROW_CLASS}>
      <span className="flex-1 text-sm truncate">{presetName}</span>
      <button
        type="button"
        onClick={handleStartEdit}
        className={ICON_BUTTON_CLASS}
        aria-label="Rename"
      >
        <Pencil className="h-3.5 w-3.5" />
      </button>
      <button
        type="button"
        onClick={handleDelete}
        className={`${ICON_BUTTON_CLASS} hover:bg-error-100 text-error-600`}
        aria-label="Delete"
      >
        <Trash2 className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
