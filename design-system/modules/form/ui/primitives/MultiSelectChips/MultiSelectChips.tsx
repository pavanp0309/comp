import { X } from 'lucide-react';
import type React from 'react';
import { useEffect, useId, useRef, useState } from 'react';
import {
  Button,
  Group,
  Input,
  Label,
  Tag,
  TagGroup,
  TagList,
  TextField,
} from 'react-aria-components';
import { cn } from '@/utils';

interface Item {
  id: string;
  name: string;
}

export interface MultiSelectChipProps {
  label?: string;
  initialItems?: Item[];
  displayMode?: 'inline' | 'popover';
  placeholder?: string;
  onUpdate?: (items: Item[]) => void;
  maxHeight?: string;
  popoverMaxHeight?: string;
}

export function MultiSelectChips({
  label = 'Select Items',
  initialItems = [],
  displayMode = 'inline',
  placeholder = 'Add tag...',
  onUpdate,
  maxHeight = 'max-h-40',
  popoverMaxHeight = 'max-h-36',
}: MultiSelectChipProps) {
  const [items, setItems] = useState<Item[]>(initialItems);
  const [isOpen, setOpen] = useState(false);
  const [inputValue, setInputValue] = useState('');

  const baseId = useId();
  const counterRef = useRef(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const updateItems = (newItems: Item[]) => {
    setItems(newItems);
    onUpdate?.(newItems);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      const value = inputValue.trim();
      if (value) {
        if (!items.find((item) => item.name.toLowerCase() === value.toLowerCase())) {
          const newId = `${baseId}-${counterRef.current++}`;
          updateItems([...items, { id: newId, name: value }]);
        }
        setInputValue('');
        if (displayMode === 'popover') setOpen(true);
      }
    }
  };

  const tagListContent = (
    <TagList items={items} className="flex flex-wrap gap-2">
      {(item) => (
        <Tag
          textValue={item.name}
          className="bg-primary flex items-center rounded-lg pl-3 pr-1 text-xs font-semibold text-card outline-hidden select-none"
        >
          <span className="py-1.5">{item.name}</span>
          <div className="ml-2 h-4 w-px bg-dim" />

          <Button
            slot="remove"
            className="
              ml-1 flex h-5 w-5 items-center justify-center 
              rounded-full text-card transition-colors 
              hover:bg-card hover:text-dim 
              cursor-pointer outline-hidden
              pressed:bg-dim
            "
          >
            <X size={14} strokeWidth={3} />
          </Button>
        </Tag>
      )}
    </TagList>
  );
  return (
    <div className="w-full relative" ref={containerRef}>
      <TagGroup
        onRemove={(keys) => {
          const remaining = items.filter((i) => !keys.has(i.id));
          updateItems(remaining);
          if (remaining.length === 0) setOpen(false);
        }}
      >
        <Label className="mb-2 block text-sm font-bold text-soft select-none">{label}</Label>

        <Group
          onClick={() => {
            inputRef.current?.focus();
            if (displayMode === 'popover' && items.length > 0) setOpen(true);
          }}
          className={cn(
            'flex flex-wrap items-start content-start gap-2 rounded-xl border border-border bg-card px-3 py-2',
            'transition-all duration-200 cursor-text overflow-y-auto min-h-[3rem]',
            'focus-within:ring-2 focus-within:ring-info-500 focus-within:border-transparent',
            maxHeight
          )}
        >
          {displayMode === 'inline' && tagListContent}

          <TextField aria-label={label} className="flex-1 min-w-[120px]">
            <Input
              ref={inputRef}
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={placeholder}
              className="w-full border-none bg-transparent h-8 text-sm text-foreground outline-none placeholder:text-dim"
            />
          </TextField>
        </Group>

        {displayMode === 'popover' && isOpen && items.length > 0 && (
          <div
            className={`
              absolute z-50 left-0 right-0 mt-2 p-4 
              bg-card border border-muted rounded-2xl shadow-2xl 
              overflow-y-auto ring-1 ring-black/5 animate-in fade-in zoom-in-95 duration-100
              ${popoverMaxHeight}
            `}
          >
            {tagListContent}
          </div>
        )}
      </TagGroup>
    </div>
  );
}
