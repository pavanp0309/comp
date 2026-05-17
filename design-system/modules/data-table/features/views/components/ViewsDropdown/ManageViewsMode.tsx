/**
 * ManageViewsMode Component
 *
 * Management mode UI for views - allows renaming and deleting
 */

import { LayoutGrid, X } from 'lucide-react';
import type { ReactElement } from 'react';
import type { ViewListItem } from '@/modules/data-table/features/views/types';
import { ManageViewItem } from './ManageViewItem';

const HEADER_ICON_BUTTON_CLASS =
  'h-7 w-7 inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring';

interface ManageViewsModeProps {
  views: ViewListItem[];
  editingId: string | null;
  editingName: string;
  onStartEdit: (viewId: string, currentName: string) => void;
  onSaveEdit: (viewId: string) => void;
  onCancelEdit: () => void;
  onEditingNameChange: (name: string) => void;
  onDelete: (viewId: string) => void;
  onClose: () => void;
}

export function ManageViewsMode({
  views,
  editingId,
  editingName,
  onStartEdit,
  onSaveEdit,
  onCancelEdit,
  onEditingNameChange,
  onDelete,
  onClose,
}: ManageViewsModeProps): ReactElement {
  const hasViews = views.length > 0;
  const viewItems = views.map((view) => (
    <ManageViewItem
      key={view.id}
      viewId={view.id}
      viewName={view.name}
      isEditing={editingId === view.id}
      editingName={editingName}
      onStartEdit={onStartEdit}
      onSaveEdit={onSaveEdit}
      onCancelEdit={onCancelEdit}
      onEditingNameChange={onEditingNameChange}
      onDelete={onDelete}
    />
  ));

  return (
    <div className="views-dropdown__menu min-w-[260px] max-w-[320px]">
      <div className="px-3 py-2 border-b border-border flex justify-between items-center">
        <h3 className="text-sm font-semibold text-subtle">Manage Views</h3>
        <button
          type="button"
          onClick={onClose}
          className={HEADER_ICON_BUTTON_CLASS}
          aria-label="Close manage mode"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="views-dropdown__menu-content p-2">
        {!hasViews ? (
          <div className="px-3 py-6 text-center">
            <LayoutGrid className="h-8 w-8 mx-auto mb-2 text-subtle opacity-50" />
            <p className="text-sm text-subtle">No saved views yet</p>
          </div>
        ) : (
          viewItems
        )}
      </div>
    </div>
  );
}
