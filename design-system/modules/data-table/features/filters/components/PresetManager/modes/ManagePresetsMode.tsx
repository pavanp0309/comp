/**
 * ManagePresetsMode Component
 *
 * Management mode UI for filter presets - allows renaming and deleting
 */

import { Filter, X } from 'lucide-react';
import type { ReactElement } from 'react';
import type { SavedFilterPreset } from '@/modules/data-table/features/filters/types';
import { ManagePresetItem } from '../items/ManagePresetItem';

const HEADER_ICON_BUTTON_CLASS =
  'h-7 w-7 inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring';

interface ManagePresetsModeProps {
  presets: SavedFilterPreset[];
  editingId: string | null;
  editingName: string;
  onStartEdit: (presetId: string, currentName: string) => void;
  onSaveEdit: (presetId: string) => void;
  onCancelEdit: () => void;
  onEditingNameChange: (name: string) => void;
  onDelete: (presetId: string) => void;
  onClose: () => void;
}

export function ManagePresetsMode({
  presets,
  editingId,
  editingName,
  onStartEdit,
  onSaveEdit,
  onCancelEdit,
  onEditingNameChange,
  onDelete,
  onClose,
}: ManagePresetsModeProps): ReactElement {
  const hasPresets = presets.length > 0;
  const presetItems = presets.map((preset) => (
    <ManagePresetItem
      key={preset.id}
      presetId={preset.id}
      presetName={preset.name}
      isEditing={editingId === preset.id}
      editingName={editingName}
      onStartEdit={onStartEdit}
      onSaveEdit={onSaveEdit}
      onCancelEdit={onCancelEdit}
      onEditingNameChange={onEditingNameChange}
      onDelete={onDelete}
    />
  ));

  return (
    <div className="min-w-[260px] max-w-[320px]">
      <div className="px-3 py-2 border-b border-border flex justify-between items-center">
        <h3 className="text-sm font-semibold text-subtle">Manage Filters</h3>
        <button
          type="button"
          onClick={onClose}
          className={HEADER_ICON_BUTTON_CLASS}
          aria-label="Close manage mode"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="max-h-[400px] overflow-y-auto p-2">
        {!hasPresets ? (
          <div className="px-3 py-6 text-center">
            <Filter className="h-8 w-8 mx-auto mb-2 text-subtle opacity-50" />
            <p className="text-sm text-subtle">No saved filters yet</p>
          </div>
        ) : (
          presetItems
        )}
      </div>
    </div>
  );
}
