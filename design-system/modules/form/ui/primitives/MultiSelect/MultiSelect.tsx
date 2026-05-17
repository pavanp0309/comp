import { Check, ChevronDown, Loader2, Minus, X } from 'lucide-react';
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import {
  Button,
  DialogTrigger,
  Group,
  Input,
  Label,
  ListBox,
  ListBoxItem,
  Popover,
  type Selection,
} from 'react-aria-components';
import { cn } from '@/utils';

// ─── Types ───────────────────────────────────────────────────────────────────

export interface MultiSelectItem {
  id: string;
  name: string;
}

export interface MultiSelectProps {
  id?: string;
  label?: string;
  items?: MultiSelectItem[];
  placeholder?: string;
  allowSelectAll?: boolean;
  enableSearch?: boolean;
  disabled?: boolean;
  className?: string;
  onValueChange?: (selectedItems: MultiSelectItem[]) => void;
  onBlur?: () => void;
  isInvalid?: boolean;
  errorMessage?: string;
  'aria-label'?: string;
  'aria-describedby'?: string;
  asyncConfig?: {
    fetchOptions: (query: string) => Promise<MultiSelectItem[]>;
    initialSelected?: MultiSelectItem[];
    debounceMs?: number;
    minChars?: number;
  };
}

// ─── Component ───────────────────────────────────────────────────────────────

export function MultiSelect({
  label,
  items = [],
  placeholder = 'Select items...',
  allowSelectAll = false,
  enableSearch = false,
  disabled,
  className,
  onValueChange,
  onBlur,
  isInvalid,
  errorMessage,
  'aria-label': ariaLabel,
  'aria-describedby': ariaDescribedBy,
  asyncConfig,
}: MultiSelectProps) {
  const [filterText, setFilterText] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [asyncItems, setAsyncItems] = useState<MultiSelectItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [triggerWidth, setTriggerWidth] = useState<number | null>(null);

  const inputRef = useRef<HTMLInputElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);
  const popoverRef = useRef<HTMLDivElement>(null);
  // Sync width of popover to trigger
  useLayoutEffect(() => {
    const element = triggerRef.current;
    if (!element) return;

    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        setTriggerWidth(entry.contentRect.width + 20);
      }
    });

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  // handle close on outside popover
  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;

      if (
        triggerRef.current &&
        popoverRef.current &&
        !triggerRef.current.contains(target) &&
        !popoverRef.current.contains(target)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const [itemsCache, setItemsCache] = useState<Record<string, MultiSelectItem>>(() => {
    const initial = asyncConfig?.initialSelected || items || [];
    return Object.fromEntries(initial.map((i) => [i.id, i]));
  });

  const [selectedKeys, setSelectedKeys] = useState<Selection>(() => {
    const initial =
      asyncConfig?.initialSelected ||
      (items as (MultiSelectItem & { selected?: boolean })[]).filter((i) => i.selected) ||
      [];
    return new Set(initial.map((i) => i.id));
  });

  // Async Fetch Logic
  useEffect(() => {
    if (!asyncConfig || !isOpen) return;
    const minLength = asyncConfig.minChars ?? 0;
    if (filterText.length < minLength) {
      setAsyncItems([]);
      return;
    }

    const timeoutId = setTimeout(async () => {
      setIsLoading(true);
      try {
        const results = await asyncConfig.fetchOptions(filterText);
        setAsyncItems(results);
        setItemsCache((prev) => {
          const next = { ...prev };
          for (const item of results) next[item.id] = item;
          return next;
        });
      } catch (error) {
        console.error('MultiSelect fetch error:', error);
      } finally {
        setIsLoading(false);
      }
    }, asyncConfig.debounceMs ?? 300);

    return () => clearTimeout(timeoutId);
  }, [filterText, asyncConfig, isOpen]);

  const filteredItems = useMemo(() => {
    if (asyncConfig) return asyncItems;
    if (!enableSearch || !filterText) return items;
    const lower = filterText.toLowerCase();
    return items.filter((item) => item.name.toLowerCase().includes(lower));
  }, [items, filterText, enableSearch, asyncConfig, asyncItems]);

  const selectedItems = useMemo(() => {
    const set =
      selectedKeys === 'all'
        ? new Set(filteredItems.map((i) => i.id))
        : (selectedKeys as Set<string>);

    return Array.from(set)
      .map((id) => itemsCache[id])
      .filter((item): item is MultiSelectItem => Boolean(item));
  }, [selectedKeys, itemsCache, filteredItems]);

  const isAllFilteredSelected = useMemo(() => {
    if (filteredItems.length === 0) return false;
    const set =
      selectedKeys === 'all'
        ? new Set(filteredItems.map((i) => i.id))
        : (selectedKeys as Set<string>);
    return filteredItems.every((item) => set.has(item.id));
  }, [filteredItems, selectedKeys]);

  const isSomeFilteredSelected = useMemo(
    () =>
      !isAllFilteredSelected &&
      filteredItems.some(
        (item) => selectedKeys === 'all' || (selectedKeys as Set<string>).has(item.id)
      ),
    [filteredItems, selectedKeys, isAllFilteredSelected]
  );

  const handleSelectionChange = (next: Selection) => {
    setSelectedKeys(next);
    if (onValueChange) {
      const set = next === 'all' ? new Set(filteredItems.map((i) => i.id)) : (next as Set<string>);
      const values = Array.from(set)
        .map((id) => itemsCache[id])
        .filter((item): item is MultiSelectItem => item !== undefined);
      onValueChange(values);
    }
    // Refocus input after selection to allow continuous typing
    setTimeout(() => inputRef.current?.focus(), 0);
  };

  const removeItem = (itemId: string) => {
    const current =
      selectedKeys === 'all'
        ? new Set(filteredItems.map((i) => i.id))
        : new Set(selectedKeys as Set<string>);
    current.delete(itemId);
    handleSelectionChange(new Set(current));
  };

  const toggleSelectAll = () => {
    const current =
      selectedKeys === 'all'
        ? new Set(filteredItems.map((i) => i.id))
        : new Set(selectedKeys as Set<string>);

    if (isAllFilteredSelected) {
      filteredItems.forEach((item) => {
        current.delete(item.id);
      });
    } else {
      filteredItems.forEach((item) => {
        current.add(item.id);
      });
    }
    handleSelectionChange(new Set(current));
  };

  return (
    <div className={cn('w-full flex flex-col gap-1.5', className)}>
      {label && <Label className="text-sm font-medium text-foreground">{label}</Label>}

      <DialogTrigger
        isOpen={isOpen}
        onOpenChange={(open) => {
          setIsOpen(open);
          if (!open) {
            setFilterText('');
            onBlur?.();
          }
        }}
      >
        <Group
          ref={triggerRef}
          aria-invalid={isInvalid}
          aria-describedby={ariaDescribedBy}
          onClick={(e) => {
            if (disabled || e.target === inputRef.current) return;
            setIsOpen(true);
            inputRef.current?.focus();
          }}
          className={cn(
            'inline-flex min-h-10 w-full items-center gap-1.5 rounded-md border bg-background px-2 py-1.5 text-left shadow-sm outline-none transition',
            isInvalid ? 'border-destructive' : 'border-input',
            'focus-within:border-ring focus-within:ring-1 focus-within:ring-ring',
            disabled && 'cursor-not-allowed opacity-50'
          )}
        >
          <div className="flex min-w-0 flex-1 flex-wrap gap-1.5 py-0.5">
            {selectedItems.map((item) => (
              <span
                key={item.id}
                className="inline-flex items-center gap-1 rounded-md border border-primary-100 bg-primary-50 px-2 py-0.5 text-sm font-medium text-primary"
              >
                {item.name}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    removeItem(item.id);
                  }}
                  className="cursor-pointer rounded-full p-0.5 outline-none transition-colors hover:bg-primary-100"
                >
                  <X className="h-3 w-3" />
                </button>
              </span>
            ))}

            <Input
              ref={inputRef}
              readOnly={!enableSearch}
              placeholder={selectedItems.length === 0 ? placeholder : ''}
              value={filterText}
              disabled={disabled}
              onChange={(e) => setFilterText(e.target.value)}
              onFocus={() => !disabled && setIsOpen(true)}
              onClick={(e) => e.stopPropagation()}
              onKeyDown={(e) => {
                if (
                  enableSearch &&
                  e.key === 'Backspace' &&
                  filterText === '' &&
                  selectedItems.length > 0
                ) {
                  const lastItem = selectedItems[selectedItems.length - 1];
                  if (lastItem) removeItem(lastItem.id);
                }
                if (e.key === 'Escape') setIsOpen(false);
                if (e.key === 'ArrowDown' && !isOpen) setIsOpen(true);
              }}
              className={cn(
                'flex-1 min-w-[80px] bg-transparent text-sm outline-none placeholder:text-dim border-none',
                !enableSearch ? 'cursor-default caret-transparent' : 'cursor-text'
              )}
            />
          </div>

          <div className="flex items-center gap-1 ml-auto shrink-0">
            {isLoading && <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />}
            <Button
              onPress={() => setIsOpen(!isOpen)}
              className="outline-none p-0.5 text-muted-foreground hover:text-foreground transition-colors"
            >
              <ChevronDown className={cn('h-4 w-4 transition-transform', isOpen && 'rotate-180')} />
            </Button>
          </div>
        </Group>

        <Popover
          ref={popoverRef}
          placement="bottom start"
          triggerRef={triggerRef}
          isNonModal
          className="z-50 flex flex-col overflow-hidden rounded-lg border border-border bg-popover shadow-lg outline-none"
          style={{ width: triggerWidth ? `${triggerWidth}px` : 'auto' }}
        >
          <div className="flex items-center justify-between border-b border-border bg-accent px-3 py-2">
            <div className="flex items-center gap-3">
              {allowSelectAll && !asyncConfig && (
                <button
                  type="button"
                  onClick={toggleSelectAll}
                  className="flex items-center gap-2 text-xs font-semibold text-muted-foreground outline-none transition-colors hover:text-foreground"
                >
                  <div
                    className={cn(
                      'flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors',
                      isAllFilteredSelected || isSomeFilteredSelected
                        ? 'border-primary bg-primary'
                        : 'border-input bg-background'
                    )}
                  >
                    {isAllFilteredSelected && (
                      <Check className="h-3 w-3 text-primary-foreground" strokeWidth={4} />
                    )}
                    {isSomeFilteredSelected && (
                      <Minus className="h-3 w-3 text-primary-foreground" strokeWidth={4} />
                    )}
                  </div>
                  <span>Select {filterText ? 'Filtered' : 'All'}</span>
                </button>
              )}
              <span className="text-xs font-medium text-muted-foreground">
                {selectedItems.length} selected
              </span>
            </div>
            <button
              type="button"
              onClick={() => handleSelectionChange(new Set([]))}
              className="text-xs font-medium text-destructive outline-none transition-colors hover:text-error"
            >
              Clear all
            </button>
          </div>

          <ListBox
            aria-label={ariaLabel || 'Options'}
            items={filteredItems}
            selectionMode="multiple"
            selectedKeys={selectedKeys}
            onSelectionChange={handleSelectionChange}
            shouldFocusOnHover
            autoFocus={false}
            renderEmptyState={() => (
              <div className="p-6 text-center text-sm text-muted-foreground">
                {isLoading ? 'Searching...' : 'No results found.'}
              </div>
            )}
            className="max-h-64 overflow-y-auto p-1 outline-none"
          >
            {(item) => (
              <ListBoxItem
                id={item.id}
                textValue={item.name}
                className="flex cursor-default items-center gap-3 rounded-md px-3 py-2 outline-none data-[focused]:bg-muted data-[selected]:bg-primary-50"
              >
                {({ isSelected }) => (
                  <>
                    <div
                      className={cn(
                        'flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors',
                        isSelected ? 'border-primary bg-primary' : 'border-input bg-background'
                      )}
                    >
                      {isSelected && (
                        <Check className="h-3 w-3 text-primary-foreground" strokeWidth={4} />
                      )}
                    </div>
                    <span
                      className={cn(
                        'text-sm',
                        isSelected ? 'font-semibold text-foreground' : 'text-foreground'
                      )}
                    >
                      {item.name}
                    </span>
                  </>
                )}
              </ListBoxItem>
            )}
          </ListBox>
        </Popover>
      </DialogTrigger>

      {isInvalid && errorMessage && (
        <p role="alert" className="mt-1 text-xs text-destructive">
          {errorMessage}
        </p>
      )}
    </div>
  );
}
