import { GripVertical } from 'lucide-react';
import { memo, useCallback } from 'react';
import { Button } from 'react-aria-components';
import { Checkbox } from '@/modules/form/primitives';

const DRAG_HANDLE_CLASS =
  'cursor-grab active:cursor-grabbing touch-none focus:outline-none flex-shrink-0';

export interface SortableColumnItemData {
  id: string;
  label: string;
  visible: boolean;
  canHide: boolean;
}

interface SortableColumnItemProps {
  column: SortableColumnItemData;
  onToggleVisibility: (columnId: string) => void;
  enableReordering?: boolean;
  enableVisibilityToggle?: boolean;
}

function areSortableColumnItemPropsEqual(
  prev: SortableColumnItemProps,
  next: SortableColumnItemProps
): boolean {
  return (
    prev.column.id === next.column.id &&
    prev.column.visible === next.column.visible &&
    prev.column.label === next.column.label &&
    prev.column.canHide === next.column.canHide &&
    prev.enableReordering === next.enableReordering &&
    prev.enableVisibilityToggle === next.enableVisibilityToggle &&
    prev.onToggleVisibility === next.onToggleVisibility
  );
}

export const SortableColumnItem = memo(function SortableColumnItem({
  column,
  onToggleVisibility,
  enableReordering = true,
  enableVisibilityToggle = true,
}: SortableColumnItemProps) {
  const handleToggle = useCallback(() => {
    onToggleVisibility(column.id);
  }, [onToggleVisibility, column.id]);

  return (
    <>
      {enableReordering && (
        <Button slot="drag" className={DRAG_HANDLE_CLASS} aria-label={`Drag ${column.label}`}>
          <GripVertical className="h-4 w-4 text-dim" />
        </Button>
      )}
      <span className="flex-1 text-sm text-soft">{column.label}</span>
      {enableVisibilityToggle && column.canHide && (
        <Checkbox
          checked={column.visible}
          onCheckedChange={handleToggle}
          aria-label={`Toggle ${column.label} visibility`}
        />
      )}
    </>
  );
}, areSortableColumnItemPropsEqual);
