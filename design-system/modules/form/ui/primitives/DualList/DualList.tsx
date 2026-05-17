import {
  ArrowDown,
  ArrowLeft,
  ArrowLeftRight,
  ArrowRight,
  ArrowUp,
  ArrowUpDown,
  Search,
  X,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  Button as AriaButton,
  Input as AriaInput,
  ListBox as AriaListBox,
  ListBoxItem as AriaListBoxItem,
  SearchField as AriaSearchField,
  type DropItem,
  isTextDropItem,
  useDragAndDrop,
  useFilter,
} from 'react-aria-components';
import { cn } from '@/utils';

export interface DualListItem {
  id: string;
  label: string;
  disabled?: boolean;
}

export interface DualListProps {
  items: DualListItem[];
  value?: string[];
  defaultValue?: string[];
  leftLabel?: string;
  rightLabel?: string;
  enableSearch?: boolean;
  searchPlaceholder?: string;
  autoMove?: boolean;
  disabled?: boolean;
  className?: string;
  errorMessage?: string;
  onChange?: (selectedIds: string[]) => void;
  onBlur?: () => void;
  'aria-label'?: string;
  'aria-describedby'?: string;
  'aria-invalid'?: boolean;
}

const DRAG_TYPE = 'application/x-duallist-item';

interface ListColumnProps {
  'aria-label': string;
  items: DualListItem[];
  selectedKeys?: Set<string>;
  onSelectionChange?: (keys: Set<string>) => void;
  onAction?: (key: string) => void;
  autoMove?: boolean;
  dragAndDropHooks: ReturnType<typeof useDragAndDrop>['dragAndDropHooks'];
  disabled?: boolean;
  emptyText: string;
}

function ListColumn({
  'aria-label': ariaLabel,
  items,
  selectedKeys,
  onSelectionChange,
  onAction,
  autoMove,
  dragAndDropHooks,
  disabled,
  emptyText,
}: ListColumnProps) {
  return (
    <fieldset
      className="m-0 border-0 p-0"
      onKeyDown={
        !autoMove
          ? (e) => {
              if ((e.ctrlKey || e.metaKey) && e.key === 'a') {
                e.preventDefault();
                onSelectionChange?.(new Set(items.filter((i) => !i.disabled).map((i) => i.id)));
              }
            }
          : undefined
      }
    >
      <AriaListBox
        aria-label={ariaLabel}
        selectionMode={autoMove ? 'none' : 'multiple'}
        selectedKeys={autoMove ? undefined : selectedKeys}
        onSelectionChange={
          autoMove ? undefined : (keys) => onSelectionChange?.(new Set(keys as Set<string>))
        }
        onAction={autoMove ? (key) => onAction?.(String(key)) : undefined}
        disabledKeys={
          disabled ? items.map((i) => i.id) : items.filter((i) => i.disabled).map((i) => i.id)
        }
        dragAndDropHooks={dragAndDropHooks}
        renderEmptyState={() => (
          <div className="flex h-full items-center justify-center p-6 text-sm text-subtle">
            {emptyText}
          </div>
        )}
        className={cn(
          'h-56 overflow-y-auto rounded-md border border-input bg-background p-1 outline-none',
          'focus-visible:border-ring'
        )}
      >
        {items.map((item) => (
          <AriaListBoxItem
            key={item.id}
            id={item.id}
            textValue={item.label}
            className={cn(
              'cursor-pointer select-none px-3 py-1.5 text-sm outline-none transition-colors',
              'hover:bg-accent',
              !autoMove && 'data-focused:bg-muted',
              'data-selected:bg-primary data-selected:text-primary-foreground',
              'data-disabled:cursor-not-allowed data-disabled:opacity-50',
              'data-dragging:opacity-50'
            )}
          >
            {item.label}
          </AriaListBoxItem>
        ))}
      </AriaListBox>
    </fieldset>
  );
}

interface ListSearchProps {
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  ariaLabel: string;
}

function ListSearch({ value, onChange, placeholder, ariaLabel }: ListSearchProps) {
  return (
    <AriaSearchField value={value} onChange={onChange} aria-label={ariaLabel}>
      <div className="relative">
        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-subtle" />
        <AriaInput
          placeholder={placeholder}
          className="w-full rounded-md border border-input bg-background py-2 pl-9 pr-8 text-sm outline-none transition placeholder:text-dim focus:border-ring [&::-webkit-search-cancel-button]:hidden"
        />
        {value && (
          <AriaButton className="absolute right-2 top-2 rounded p-0.5 text-subtle outline-none transition-colors hover:text-default focus-visible:ring-1 focus-visible:ring-ring">
            <X className="h-3.5 w-3.5" />
          </AriaButton>
        )}
      </div>
    </AriaSearchField>
  );
}

function countLabel(filtered: number, total: number) {
  if (filtered !== total) return `${filtered} of ${total} item${total !== 1 ? 's' : ''}`;
  return `${total} item${total !== 1 ? 's' : ''}`;
}

export function DualList({
  items,
  value,
  defaultValue,
  leftLabel = 'Available',
  rightLabel = 'Selected',
  enableSearch = true,
  searchPlaceholder = 'Search...',
  autoMove = true,
  disabled,
  className,
  errorMessage,
  onChange,
  onBlur,
  'aria-label': ariaLabel,
  'aria-describedby': ariaDescribedBy,
  'aria-invalid': ariaInvalid,
}: DualListProps) {
  const { contains } = useFilter({ sensitivity: 'base' });

  const [internalSelected, setInternalSelected] = useState<Set<string>>(
    () => new Set(defaultValue ?? [])
  );
  const selectedIds = useMemo(
    () => (value !== undefined ? new Set(value) : internalSelected),
    [value, internalSelected]
  );

  const [leftHighlight, setLeftHighlight] = useState<Set<string>>(new Set());
  const [rightHighlight, setRightHighlight] = useState<Set<string>>(new Set());
  const [leftSearch, setLeftSearch] = useState('');
  const [rightSearch, setRightSearch] = useState('');

  const leftItems = useMemo(
    () => items.filter((item) => !selectedIds.has(item.id)),
    [items, selectedIds]
  );
  const rightItems = useMemo(
    () => items.filter((item) => selectedIds.has(item.id)),
    [items, selectedIds]
  );

  const filteredLeft = useMemo(
    () => (leftSearch ? leftItems.filter((i) => contains(i.label, leftSearch)) : leftItems),
    [leftItems, leftSearch, contains]
  );
  const filteredRight = useMemo(
    () => (rightSearch ? rightItems.filter((i) => contains(i.label, rightSearch)) : rightItems),
    [rightItems, rightSearch, contains]
  );

  function commit(next: Set<string>) {
    if (value === undefined) setInternalSelected(next);
    onChange?.(Array.from(next));
  }

  function moveRight(keys: Set<string> = leftHighlight) {
    if (!keys.size) return;
    commit(new Set([...selectedIds, ...keys]));
    setLeftHighlight(new Set());
    setLeftSearch('');
  }

  function moveLeft(keys: Set<string> = rightHighlight) {
    if (!keys.size) return;
    const next = new Set(selectedIds);
    for (const k of keys) next.delete(k);
    commit(next);
    setRightHighlight(new Set());
    setRightSearch('');
  }

  function handleLeftHighlight(keys: Set<string>) {
    if (autoMove) {
      moveRight(keys);
      return;
    }
    setLeftHighlight(keys);
  }

  function handleRightHighlight(keys: Set<string>) {
    if (autoMove) {
      moveLeft(keys);
      return;
    }
    setRightHighlight(keys);
  }

  const { dragAndDropHooks: leftDnD } = useDragAndDrop({
    getItems: (keys) => [...keys].map((key) => ({ [DRAG_TYPE]: String(key) })),
    async onInsert(e) {
      const ids = await extractIds(e.items);
      moveLeft(new Set(ids));
    },
    async onRootDrop(e) {
      const ids = await extractIds(e.items);
      moveLeft(new Set(ids));
    },
    acceptedDragTypes: [DRAG_TYPE],
    isDisabled: disabled,
  });

  const { dragAndDropHooks: rightDnD } = useDragAndDrop({
    getItems: (keys) => [...keys].map((key) => ({ [DRAG_TYPE]: String(key) })),
    async onInsert(e) {
      const ids = await extractIds(e.items);
      moveRight(new Set(ids));
    },
    async onRootDrop(e) {
      const ids = await extractIds(e.items);
      moveRight(new Set(ids));
    },
    acceptedDragTypes: [DRAG_TYPE],
    isDisabled: disabled,
  });

  return (
    <div className="space-y-1 pt-2">
      <fieldset
        aria-label={ariaLabel}
        aria-describedby={ariaDescribedBy}
        aria-invalid={ariaInvalid}
        className={cn(
          'border-0 p-0 m-0 flex flex-col gap-4 sm:flex-row sm:items-stretch sm:gap-3',
          className
        )}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node)) onBlur?.();
        }}
      >
        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <p className="text-xs font-semibold uppercase tracking-wide text-subtle">{leftLabel}</p>
          {enableSearch && (
            <ListSearch
              value={leftSearch}
              onChange={setLeftSearch}
              placeholder={searchPlaceholder}
              ariaLabel={`Search ${leftLabel}`}
            />
          )}
          <ListColumn
            aria-label={leftLabel}
            items={filteredLeft}
            autoMove={autoMove}
            selectedKeys={leftHighlight}
            onSelectionChange={handleLeftHighlight}
            onAction={(key) => moveRight(new Set([key]))}
            dragAndDropHooks={leftDnD}
            disabled={disabled}
            emptyText="No available items"
          />
          <p className="text-xs text-subtle">{countLabel(filteredLeft.length, leftItems.length)}</p>
        </div>

        <div className="flex flex-row items-center justify-center gap-2 sm:flex-col sm:self-stretch sm:justify-center">
          {autoMove ? (
            <div
              className="flex h-9 w-9 items-center justify-center rounded-md border border-dashed border-border text-subtle"
              aria-hidden="true"
            >
              <ArrowLeftRight className="hidden h-4 w-4 sm:block" />
              <ArrowUpDown className="h-4 w-4 sm:hidden" />
            </div>
          ) : (
            <>
              <AriaButton
                onPress={() => moveRight()}
                isDisabled={disabled || !leftHighlight.size}
                aria-label={`Move to ${rightLabel}`}
                className={cn(
                  'flex h-9 w-9 items-center justify-center rounded-md border border-input bg-background transition',
                  'hover:border-ring hover:bg-muted',
                  'data-focus-visible:border-ring data-focus-visible:ring-2 data-focus-visible:ring-soft',
                  'data-disabled:cursor-not-allowed data-disabled:opacity-40'
                )}
              >
                <ArrowRight className="hidden h-4 w-4 sm:block" />
                <ArrowDown className="h-4 w-4 sm:hidden" />
              </AriaButton>

              <AriaButton
                onPress={() => moveLeft()}
                isDisabled={disabled || !rightHighlight.size}
                aria-label={`Move to ${leftLabel}`}
                className={cn(
                  'flex h-9 w-9 items-center justify-center rounded-md border border-input bg-background transition',
                  'hover:border-ring hover:bg-muted',
                  'data-focus-visible:border-ring data-focus-visible:ring-2 data-focus-visible:ring-soft',
                  'data-disabled:cursor-not-allowed data-disabled:opacity-40'
                )}
              >
                <ArrowLeft className="hidden h-4 w-4 sm:block" />
                <ArrowUp className="h-4 w-4 sm:hidden" />
              </AriaButton>
            </>
          )}
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <p className="text-xs font-semibold uppercase tracking-wide text-subtle">{rightLabel}</p>
          {enableSearch && (
            <ListSearch
              value={rightSearch}
              onChange={setRightSearch}
              placeholder={searchPlaceholder}
              ariaLabel={`Search ${rightLabel}`}
            />
          )}
          <ListColumn
            aria-label={rightLabel}
            items={filteredRight}
            autoMove={autoMove}
            selectedKeys={rightHighlight}
            onSelectionChange={handleRightHighlight}
            onAction={(key) => moveLeft(new Set([key]))}
            dragAndDropHooks={rightDnD}
            disabled={disabled}
            emptyText="Nothing selected yet"
          />
          <p className="text-xs text-subtle">
            {countLabel(filteredRight.length, rightItems.length)}
          </p>
        </div>
      </fieldset>
      {errorMessage ? <p className="text-xs text-destructive">{errorMessage}</p> : null}
    </div>
  );
}

async function extractIds(items: DropItem[]) {
  const ids = await Promise.all(
    items.filter(isTextDropItem).map((item) => item.getText(DRAG_TYPE))
  );
  return ids.filter(Boolean);
}
