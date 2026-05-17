import type { LucideIcon } from 'lucide-react';
import {
  Archive,
  Ban,
  Copy,
  Download,
  EllipsisVertical,
  ExternalLink,
  Eye,
  SquarePen,
  Trash2,
} from 'lucide-react';
import type { ReactNode } from 'react';
import { IconButton } from '@/components/core';
import { Popover, PopoverContent, Tooltip } from '@/components/overlays';
import { cn } from '@/utils';

export type RowActionPreset =
  | 'archive'
  | 'clone'
  | 'copy'
  | 'delete'
  | 'download'
  | 'edit'
  | 'open'
  | 'suspend'
  | 'view';

export type RowActionType = RowActionPreset | (string & {});

type RowActionIdentity =
  | {
      type: RowActionType;
      key?: string;
    }
  | {
      type?: RowActionType;
      key: string;
    };

type RowActionBase<TRow = unknown> = {
  label?: string;
  icon?: LucideIcon;
  onClick: (row: TRow) => void;
  variant?: 'default' | 'destructive';
  disabled?: boolean | ((row: TRow) => boolean);
  className?: string;
};

export type RowAction<TRow = unknown> = RowActionBase<TRow> & RowActionIdentity;

export interface RowActionsProps<TRow = unknown> {
  row: TRow;
  items: RowAction<TRow>[];
  visibleCount?: number;
}

type NormalizedRowAction<TRow> = RowAction<TRow> & {
  key: string;
  type: RowActionType;
  icon: LucideIcon;
  label: string;
  variant: NonNullable<RowAction<TRow>['variant']>;
};

type RowActionPresetDefaults = {
  icon: LucideIcon;
  label: string;
  variant?: RowAction['variant'];
};

const ROW_ACTION_PRESETS: Record<RowActionPreset, RowActionPresetDefaults> = {
  archive: { icon: Archive, label: 'Archive' },
  clone: { icon: Copy, label: 'Clone' },
  copy: { icon: Copy, label: 'Copy' },
  delete: { icon: Trash2, label: 'Delete' },
  download: { icon: Download, label: 'Download' },
  edit: { icon: SquarePen, label: 'Edit' },
  open: { icon: ExternalLink, label: 'Open' },
  suspend: { icon: Ban, label: 'Suspend' },
  view: { icon: Eye, label: 'View' },
};

function toActionLabel(key: string): string {
  return key
    .split(/[-_\s]+/)
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

function normalizeRowAction<TRow>(action: RowAction<TRow>): NormalizedRowAction<TRow> {
  const actionType = action.type ?? action.key ?? 'action';
  const preset = ROW_ACTION_PRESETS[actionType as RowActionPreset];

  return {
    ...action,
    key: action.key ?? actionType,
    type: actionType,
    icon: action.icon ?? preset?.icon ?? EllipsisVertical,
    label: action.label ?? preset?.label ?? toActionLabel(actionType),
    variant: action.variant ?? preset?.variant ?? 'default',
  };
}

export function RowActions<TRow = unknown>({
  row,
  items,
  visibleCount = 2,
}: RowActionsProps<TRow>): ReactNode {
  const normalizedItems = items.map(normalizeRowAction);
  const inlineActions = normalizedItems.slice(0, visibleCount);
  const overflowActions = normalizedItems.slice(visibleCount);

  const isDisabled = (action: NormalizedRowAction<TRow>) =>
    typeof action.disabled === 'function' ? action.disabled(row) : (action.disabled ?? false);

  const standardOverflow = overflowActions.filter((a) => a.variant !== 'destructive');
  const destructiveOverflow = overflowActions.filter((a) => a.variant === 'destructive');

  return (
    <div className="flex items-center gap-1">
      {inlineActions.map((action) => {
        const Icon = action.icon;
        const disabled = isDisabled(action);

        return (
          <Tooltip
            key={action.key}
            content={action.label}
            placement="top"
            delay={100}
            element={
              <IconButton
                icon={<Icon size={14} />}
                aria-label={action.label}
                size="sm"
                variant={action.variant === 'destructive' ? 'destructive' : 'ghost'}
                isDisabled={disabled}
                onPress={() => !disabled && action.onClick(row)}
                className={cn(
                  'h-7 w-7 rounded-xl border border-border p-2 hover:border-dim',
                  action.variant === 'destructive' && 'text-error-600 hover:bg-error-50',
                  action.className
                )}
              />
            }
          />
        );
      })}

      {overflowActions.length > 0 && (
        <Popover
          isNonModal
          placement="bottom end"
          trigger={
            <IconButton
              icon={<EllipsisVertical size={14} />}
              aria-label="More actions"
              size="sm"
              variant="ghost"
              className="h-7 w-7"
            />
          }
        >
          <PopoverContent padding="none">
            <div className="min-w-32 py-0.5">
              {/* Standard actions */}
              {standardOverflow.map((action) => {
                const Icon = action.icon;
                const disabled = isDisabled(action);

                return (
                  <button
                    key={action.key}
                    type="button"
                    disabled={disabled}
                    onClick={() => action.onClick(row)}
                    className={cn(
                      'w-full flex items-center gap-2 px-2.5 py-1.5 text-xs text-left',
                      'hover:bg-muted transition-colors cursor-pointer',
                      'disabled:opacity-50 disabled:cursor-not-allowed',
                      'text-soft'
                    )}
                  >
                    <Icon size={12} className="shrink-0 text-subtle" />
                    {action.label}
                  </button>
                );
              })}

              {standardOverflow.length > 0 && destructiveOverflow.length > 0 && (
                <div className="border-t border-border" />
              )}

              {destructiveOverflow.map((action) => {
                const Icon = action.icon;
                const disabled = isDisabled(action);

                return (
                  <button
                    key={action.key}
                    type="button"
                    disabled={disabled}
                    onClick={() => action.onClick(row)}
                    className={cn(
                      'w-full flex items-center gap-2 px-2.5 py-1.5 text-xs text-left',
                      'hover:bg-error-50 transition-colors cursor-pointer',
                      'disabled:opacity-50 disabled:cursor-not-allowed',
                      'text-error-600'
                    )}
                  >
                    <Icon size={12} className="shrink-0" />
                    {action.label}
                  </button>
                );
              })}
            </div>
          </PopoverContent>
        </Popover>
      )}
    </div>
  );
}

RowActions.displayName = 'RowActions';
