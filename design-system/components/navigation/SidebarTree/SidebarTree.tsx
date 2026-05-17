import type { LucideIcon } from 'lucide-react';
import * as Icons from 'lucide-react';
import { ChevronDown } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import type { Key } from 'react-aria-components';
import { cn } from '@/utils';

type SidebarTreeIcon = {
  [K in keyof typeof Icons]: (typeof Icons)[K] extends LucideIcon ? K : never;
}[keyof typeof Icons];

export interface SidebarTreeItem {
  id: Key;
  label: string;
  icon?: SidebarTreeIcon;
  route?: string;
  breadcrumbLabel?: string;
  isDisabled?: boolean;
  /** Expand this group on first render. Only meaningful for items with children. */
  expanded?: boolean;
  children?: SidebarTreeItem[];
}

export interface SidebarNavSection {
  id: Key;
  label?: string;
  items: SidebarTreeItem[];
}

export type SidebarTreeSection = SidebarNavSection;

export interface SidebarTreeProps {
  items?: SidebarTreeItem[];
  navData?: SidebarNavSection[];
  sections?: SidebarTreeSection[];
  selectedKeys?: Set<Key>;
  onSelectionChange?: (keys: Set<Key>) => void;
  onAction?: (key: Key) => void;
  className?: string;
  sectionClassName?: string;
  defaultExpandedKeys?: Key[];
}

const EMPTY_ITEMS: SidebarTreeItem[] = [];

function hasChildren(item: SidebarTreeItem): boolean {
  return Boolean(item.children?.length);
}

function collectExpanded(items: SidebarTreeItem[]): Key[] {
  return items.flatMap((item) => [
    ...(hasChildren(item) && item.expanded ? [item.id] : []),
    ...(item.children ? collectExpanded(item.children) : []),
  ]);
}

function collectDeclaredExpanded(items: SidebarTreeItem[]): Map<Key, boolean> {
  const declared = new Map<Key, boolean>();

  for (const item of items) {
    if (hasChildren(item) && item.expanded !== undefined) {
      declared.set(item.id, item.expanded);
    }

    if (item.children) {
      for (const [key, value] of collectDeclaredExpanded(item.children)) {
        declared.set(key, value);
      }
    }
  }

  return declared;
}

export function SidebarTree({
  items = EMPTY_ITEMS,
  navData,
  sections,
  selectedKeys,
  onSelectionChange,
  onAction,
  className,
  sectionClassName,
  defaultExpandedKeys,
}: SidebarTreeProps) {
  const groupedSections = navData ?? sections;
  const allItems = useMemo(
    () => groupedSections?.flatMap((s) => s.items) ?? items,
    [groupedSections, items]
  );

  const [expandedKeys, setExpandedKeys] = useState<Set<Key>>(() => {
    const fromItems = collectExpanded(allItems);
    const fromProp = defaultExpandedKeys ?? [];
    return new Set([...fromItems, ...fromProp]);
  });

  // Sync declared `expanded` values from dynamic items while preserving manual
  // toggles for items that do not declare an expanded state.
  useEffect(() => {
    const declaredExpanded = collectDeclaredExpanded(allItems);
    if (declaredExpanded.size === 0) return;

    setExpandedKeys((prev) => {
      const next = new Set(prev);
      let changed = false;

      for (const [key, expanded] of declaredExpanded) {
        if (expanded && !next.has(key)) {
          next.add(key);
          changed = true;
        }

        if (!expanded && next.has(key)) {
          next.delete(key);
          changed = true;
        }
      }

      return changed ? next : prev;
    });
  }, [allItems]);

  function toggle(id: Key, siblingIds: Key[]) {
    setExpandedKeys((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        for (const sibId of siblingIds) next.delete(sibId);
        next.add(id);
      }
      return next;
    });
  }

  function handleSelect(id: Key) {
    onSelectionChange?.(new Set([id]));
    onAction?.(id);
  }

  function renderItem(item: SidebarTreeItem, level = 1, siblings: SidebarTreeItem[] = []) {
    // biome-ignore lint/performance/noDynamicNamespaceImportAccess: icon key is configured by consumers.
    const Icon = item.icon ? (Icons[item.icon] as LucideIcon) : null;
    const isGroup = Boolean(item.children?.length);
    const open = expandedKeys.has(item.id);
    const selected = selectedKeys?.has(item.id) ?? false;
    const siblingIds = siblings
      .filter((s) => s.id !== item.id && s.children?.length)
      .map((s) => s.id);

    return (
      <li key={item.id.toString()} className="flex flex-col">
        <button
          type="button"
          disabled={item.isDisabled}
          aria-expanded={isGroup ? open : undefined}
          onClick={() => (isGroup ? toggle(item.id, siblingIds) : handleSelect(item.id))}
          style={{
            paddingLeft: `${(level - 1) * 14 + 8 + (level > 1 ? 6 : 0)}px`,
            ...(!isGroup && { paddingRight: '2px' }),
          }}
          className={cn(
            'group/item flex w-full cursor-pointer items-center gap-1.5 rounded-md px-2 py-1.5 text-sm outline-none transition-colors',
            isGroup
              ? open
                ? 'bg-muted text-default'
                : 'text-subtle hover:bg-muted hover:text-soft'
              : selected
                ? 'font-medium text-default'
                : 'text-subtle hover:text-soft'
          )}
        >
          {Icon && (
            <Icon
              className={cn(
                'w-3.5 shrink-0 transition-colors',
                open || selected ? 'text-default' : 'text-subtle group-hover/item:text-soft'
              )}
            />
          )}
          <span className={cn('flex-1 truncate text-left', isGroup && open && 'font-medium')}>
            {item.label}
          </span>
          {isGroup && (
            <ChevronDown
              className={cn(
                'w-3.5 shrink-0 transition-all duration-200',
                open ? 'rotate-180 text-default' : 'text-subtle group-hover/item:text-soft'
              )}
            />
          )}
        </button>

        {isGroup && (
          <div
            className={cn(
              'grid transition-[grid-template-rows] duration-200 ease-in-out',
              open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
            )}
          >
            <ul className="overflow-hidden pt-0.5">
              {item.children?.map((child) => renderItem(child, level + 1, item.children))}
            </ul>
          </div>
        )}
      </li>
    );
  }

  function renderList(
    list: SidebarTreeItem[],
    ariaLabel: string,
    topLevelSiblings?: SidebarTreeItem[]
  ) {
    return (
      <div
        role="tree"
        aria-label={ariaLabel}
        className={cn('w-full rounded-md bg-card p-1 outline-none', className)}
      >
        {list.map((item) => renderItem(item, 1, topLevelSiblings ?? list))}
      </div>
    );
  }

  if (groupedSections?.length) {
    const allTopLevelItems = groupedSections.flatMap((s) => s.items);
    return (
      <div className={cn('flex w-full flex-col gap-4', className)}>
        {groupedSections.map((section) => (
          <section
            key={section.id.toString()}
            className={cn('flex flex-col gap-2', sectionClassName)}
          >
            {section.label && (
              <h3 className="px-4 text-[10px] font-semibold uppercase tracking-[0.14em] text-subtle">
                {section.label}
              </h3>
            )}
            {renderList(section.items, section.label ?? section.id.toString(), allTopLevelItems)}
          </section>
        ))}
      </div>
    );
  }

  return renderList(items, 'Sidebar navigation');
}
