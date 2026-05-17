import { LayoutGrid, Plus, Settings2, Star } from 'lucide-react';
import type { ReactElement } from 'react';
import { useCallback, useContext, useState } from 'react';
import { OverlayTriggerStateContext } from 'react-aria-components';
import { Button } from '@/components/core';
import { Popover } from '@/components/overlays';
import type { ViewListItem } from '@/modules/data-table/features/views/types';
import { cn } from '@/utils';
import { ManageViewsMode } from './ManageViewsMode';

const MENU_ITEM_BASE_CLASS =
  'views-dropdown__item w-full flex items-center gap-2 px-3 py-2 text-sm rounded-md text-left transition-colors cursor-pointer';

const SAVE_BUTTON_BASE_CLASS =
  'px-3 py-1.5 inline-flex items-center justify-center gap-1.5 rounded-md text-sm font-medium transition-colors';
const MANAGE_BUTTON_CLASS =
  'h-7 w-7 inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring';
const DEFAULT_VIEW_ID = 'default';
const FALLBACK_VIEW_LABEL = 'View';

export interface ViewsDropdownProps {
  views: ViewListItem[];
  currentView?: ViewListItem | null;
  onViewSelect: (viewId: string) => void;
  onSaveClick?: () => void;
  hasActiveFilters?: boolean;
  className?: string;
  onRename?: (viewId: string, newName: string) => void;
  onDelete?: (viewId: string) => void;
}

interface ViewsDropdownContentProps {
  views: ViewListItem[];
  currentView?: ViewListItem | null;
  onViewSelect: (viewId: string) => void;
  onSaveClick?: () => void;
  hasActiveFilters?: boolean;
  onRename?: (viewId: string, newName: string) => void;
  onDelete?: (viewId: string) => void;
}

function ViewsDropdownContent({
  views,
  currentView,
  onViewSelect,
  onSaveClick,
  hasActiveFilters,
  onRename,
  onDelete,
}: ViewsDropdownContentProps): ReactElement {
  const state = useContext(OverlayTriggerStateContext);
  const [manageMode, setManageMode] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingName, setEditingName] = useState('');
  const canManageViews = views.length > 0 && Boolean(onRename) && Boolean(onDelete);
  const showSaveButton = Boolean(onSaveClick);
  const isDefaultViewActive = !currentView;
  const closePopover = useCallback(() => {
    state?.close();
  }, [state]);

  const resetEditingState = useCallback(() => {
    setEditingId(null);
    setEditingName('');
  }, []);

  const handleViewSelect = useCallback(
    (viewId: string) => {
      onViewSelect(viewId);
      closePopover();
    },
    [onViewSelect, closePopover]
  );

  const handleSaveClick = useCallback(() => {
    onSaveClick?.();
    closePopover();
  }, [onSaveClick, closePopover]);

  const handleRename = useCallback(
    (viewId: string) => {
      const trimmedName = editingName.trim();
      if (trimmedName && onRename) {
        onRename(viewId, trimmedName);
        resetEditingState();
      }
    },
    [editingName, onRename, resetEditingState]
  );

  const handleDelete = useCallback(
    (viewId: string) => {
      onDelete?.(viewId);
    },
    [onDelete]
  );

  const startEditing = useCallback((viewId: string, currentName: string) => {
    setEditingId(viewId);
    setEditingName(currentName);
  }, []);

  const openManageMode = useCallback(() => {
    setManageMode(true);
  }, []);

  const closeManageMode = useCallback(() => {
    setManageMode(false);
    resetEditingState();
  }, [resetEditingState]);

  const handleSelectDefaultView = useCallback(() => {
    handleViewSelect(DEFAULT_VIEW_ID);
  }, [handleViewSelect]);

  if (manageMode) {
    return (
      <ManageViewsMode
        views={views}
        editingId={editingId}
        editingName={editingName}
        onStartEdit={startEditing}
        onSaveEdit={handleRename}
        onCancelEdit={resetEditingState}
        onEditingNameChange={setEditingName}
        onDelete={handleDelete}
        onClose={closeManageMode}
      />
    );
  }

  return (
    <div className="views-dropdown__menu min-w-[260px] max-w-[320px]">
      <div className="px-3 py-2 border-b border-border flex justify-between items-center">
        <h3 className="text-sm font-semibold text-subtle">Views</h3>
        <div className="flex items-center gap-2">
          {canManageViews && (
            <button
              type="button"
              onClick={openManageMode}
              className={MANAGE_BUTTON_CLASS}
              aria-label="Manage views"
            >
              <Settings2 className="h-4 w-4" />
            </button>
          )}
          {showSaveButton && (
            <button
              type="button"
              onClick={handleSaveClick}
              disabled={!hasActiveFilters}
              className={cn(
                SAVE_BUTTON_BASE_CLASS,
                hasActiveFilters
                  ? 'bg-muted hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer'
                  : 'opacity-50 cursor-not-allowed'
              )}
              aria-label="Save view"
            >
              <Plus className="h-4 w-4" />
              <span>Save View</span>
            </button>
          )}
        </div>
      </div>

      <div className="views-dropdown__menu-content p-2">
        <button
          type="button"
          onClick={handleSelectDefaultView}
          className={cn(
            MENU_ITEM_BASE_CLASS,
            isDefaultViewActive
              ? 'views-dropdown__item--active bg-primary-100 text-primary-700'
              : 'hover:bg-muted'
          )}
        >
          <LayoutGrid className="views-dropdown__item-icon w-4 h-4" />
          <span className="views-dropdown__item-label">Default View</span>
        </button>

        {views.length > 0 && (
          <>
            <div className="views-dropdown__divider my-2 border-t border-border" />
            {views.map((view) => (
              <button
                type="button"
                key={view.id}
                onClick={() => handleViewSelect(view.id)}
                className={cn(
                  MENU_ITEM_BASE_CLASS,
                  currentView?.id === view.id
                    ? 'views-dropdown__item--active bg-primary-100 text-primary-700'
                    : 'hover:bg-muted'
                )}
              >
                {view.isDefault && (
                  <Star className="views-dropdown__item-star w-4 h-4 fill-current" />
                )}
                <span className="views-dropdown__item-label flex-1">{view.name}</span>
              </button>
            ))}
          </>
        )}
      </div>
    </div>
  );
}

export function ViewsDropdown({
  views,
  currentView,
  onViewSelect,
  onSaveClick,
  hasActiveFilters = false,
  className,
  onRename,
  onDelete,
}: ViewsDropdownProps): ReactElement {
  return (
    <Popover
      isNonModal
      placement="bottom end"
      trigger={
        <Button
          variant="outline"
          size="sm"
          className={cn('views-dropdown__trigger gap-2', className)}
        >
          <LayoutGrid className="views-dropdown__icon w-4 h-4" />
          <span className="views-dropdown__label hidden lg:inline">
            {currentView?.name || FALLBACK_VIEW_LABEL}
          </span>
          {views.length > 0 && (
            <span className="hidden lg:inline-flex ml-1.5 px-1.5 py-0.5 bg-muted text-subtle text-xs font-semibold rounded border border-border">
              {views.length}
            </span>
          )}
        </Button>
      }
    >
      <ViewsDropdownContent
        views={views}
        currentView={currentView}
        onViewSelect={onViewSelect}
        onSaveClick={onSaveClick}
        hasActiveFilters={hasActiveFilters}
        onRename={onRename}
        onDelete={onDelete}
      />
    </Popover>
  );
}
