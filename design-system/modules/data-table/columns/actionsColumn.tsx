/**
 * Action column factory
 */

import type { ColumnDef } from '@tanstack/react-table';
import { Edit, Eye, type LucideIcon, Trash } from 'lucide-react';
import { Button } from '@/components/core';

const ACTION_ICON_SIZE = 16;
const DEFAULT_ACTION_VARIANT = 'ghost' as const;
const EMPTY_CUSTOM_ACTIONS: NonNullable<ActionConfig<unknown>['customActions']> = [];

function getCustomActionKey(label: string, index: number): string {
  return `${label}-${index}`;
}

/**
 * Configuration for action buttons in a table row
 */
export interface ActionConfig<T> {
  onView?: (row: T) => void;
  onEdit?: (row: T) => void;
  onDelete?: (row: T) => void;
  customActions?: Array<{
    icon: LucideIcon;
    label: string;
    onClick: (row: T) => void;
    variant?: 'ghost' | 'primary' | 'destructive';
    isDisabled?: (row: T) => boolean;
  }>;
  showView?: boolean;
  showEdit?: boolean;
  showDelete?: boolean;
}

/**
 * Creates an actions column with configurable buttons
 *
 * @example
 * ```tsx
 * createActionsColumn<Vehicle>({
 *   onView: (vehicle) => navigate(`/vehicles/${vehicle.id}`),
 *   onEdit: (vehicle) => openEditModal(vehicle),
 *   onDelete: (vehicle) => confirmDelete(vehicle),
 *   showView: true,
 *   showEdit: true,
 *   showDelete: true,
 * })
 * ```
 */
export function createActionsColumn<T>(config: ActionConfig<T>): ColumnDef<T> {
  const {
    onView,
    onEdit,
    onDelete,
    customActions = EMPTY_CUSTOM_ACTIONS as NonNullable<ActionConfig<T>['customActions']>,
    showView = true,
    showEdit = true,
    showDelete = true,
  } = config;

  return {
    id: 'actions',
    header: 'Actions',
    cell: ({ row }) => {
      const rowData = row.original;
      const handleViewPress = onView ? () => onView(rowData) : undefined;
      const handleEditPress = onEdit ? () => onEdit(rowData) : undefined;
      const handleDeletePress = onDelete ? () => onDelete(rowData) : undefined;

      return (
        <div className="flex gap-1">
          {showView && handleViewPress && (
            <Button
              size="sm"
              variant={DEFAULT_ACTION_VARIANT}
              onPress={handleViewPress}
              aria-label="View details"
            >
              <Eye size={ACTION_ICON_SIZE} />
            </Button>
          )}
          {showEdit && handleEditPress && (
            <Button
              size="sm"
              variant={DEFAULT_ACTION_VARIANT}
              onPress={handleEditPress}
              aria-label="Edit"
            >
              <Edit size={ACTION_ICON_SIZE} />
            </Button>
          )}
          {showDelete && handleDeletePress && (
            <Button
              size="sm"
              variant={DEFAULT_ACTION_VARIANT}
              onPress={handleDeletePress}
              aria-label="Delete"
            >
              <Trash size={ACTION_ICON_SIZE} className="text-error-600" />
            </Button>
          )}
          {customActions.map((action, index) => {
            const Icon = action.icon;
            const isDisabled = action.isDisabled?.(rowData) ?? false;
            const handleCustomActionPress = () => action.onClick(rowData);

            return (
              <Button
                key={getCustomActionKey(action.label, index)}
                size="sm"
                variant={action.variant ?? DEFAULT_ACTION_VARIANT}
                onPress={handleCustomActionPress}
                aria-label={action.label}
                isDisabled={isDisabled}
              >
                <Icon size={ACTION_ICON_SIZE} />
              </Button>
            );
          })}
        </div>
      );
    },
    enableSorting: false,
  };
}
