import type { LucideIcon } from 'lucide-react';
import * as Icons from 'lucide-react';
import { type ReactNode, useRef, useState } from 'react';
import type { Key } from 'react-aria-components';
import { ScrollArea } from '@/components/layout/ScrollArea/ScrollArea';
import {
  type SidebarNavSection,
  SidebarTree,
  type SidebarTreeItem,
} from '@/components/navigation/SidebarTree/SidebarTree';
import { cn } from '@/utils';
import { useAppShell } from './context';

// Must match the `w-18.75` CSS class on <aside> and `left: RAIL_WIDTH` on the flyout.
const RAIL_WIDTH = 75;

interface FlyoutState {
  item: SidebarTreeItem;
  top: number;
}

export interface AppSidebarProps {
  logo?: ReactNode;
  /** Compact logo shown in collapsed rail mode. Falls back to `logo`. */
  logoCollapsed?: ReactNode;
  navData: SidebarNavSection[];
  /** Controlled selected key, synced with the current route. */
  selectedKey?: Key;
  /** Called when the user picks a nav item. */
  onSelectionChange?: (key: Key) => void;
  footer?: ReactNode;
}

export function AppSidebar({
  logo,
  logoCollapsed,
  navData,
  selectedKey,
  onSelectionChange,
  footer,
}: AppSidebarProps) {
  const { isOpen } = useAppShell();
  const [flyout, setFlyout] = useState<FlyoutState | null>(null);
  // Delay hiding the flyout so the cursor can travel from the rail button into the panel.
  const leaveTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const selectedKeySet = selectedKey !== undefined ? new Set([selectedKey]) : new Set<Key>();

  function scheduleClose() {
    leaveTimer.current = setTimeout(() => setFlyout(null), 120);
  }

  function cancelClose() {
    clearTimeout(leaveTimer.current);
  }

  function handleRailItemEnter(e: React.MouseEvent<HTMLButtonElement>, item: SidebarTreeItem) {
    cancelClose();
    if (!item.children?.length) {
      setFlyout(null);
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    setFlyout({ item, top: rect.top });
  }

  function handleTreeSelection(keys: Set<Key>) {
    const key = [...keys][0];
    if (key !== undefined) onSelectionChange?.(key);
  }

  return (
    <>
      <aside
        data-sidebar
        className={cn(
          'relative flex h-full shrink-0 flex-col border-r border-border bg-card',
          'transition-[width] duration-200 ease-in-out',
          isOpen ? 'w-62' : 'w-20'
        )}
      >
        <div
          className={cn(
            'flex h-14 shrink-0 items-center border-b border-border',
            isOpen ? 'px-4' : 'justify-center px-2'
          )}
        >
          {isOpen ? logo : (logoCollapsed ?? logo)}
        </div>

        {isOpen ? (
          <ScrollArea className="flex-1 pl-2">
            <SidebarTree
              navData={navData}
              selectedKeys={selectedKey !== undefined ? new Set([selectedKey]) : undefined}
              onSelectionChange={handleTreeSelection}
            />
          </ScrollArea>
        ) : (
          <nav className="flex flex-1 flex-col gap-1 overflow-y-auto p-2" aria-label="Navigation">
            {navData.map((section, si) => (
              <div key={String(section.id)}>
                {si > 0 && <hr className="my-2 border-border" />}
                <div className="flex flex-col gap-1">
                  {section.items.map((item) => {
                    // biome-ignore lint/performance/noDynamicNamespaceImportAccess: icon key is consumer-configured
                    const Icon = item.icon ? (Icons[item.icon] as LucideIcon) : null;
                    // Active if any child is selected, or the item itself is selected (leaf).
                    const isActive =
                      item.children?.some((c) => selectedKeySet.has(c.id)) ??
                      selectedKeySet.has(item.id);

                    return (
                      <button
                        key={String(item.id)}
                        type="button"
                        aria-label={item.label}
                        onMouseEnter={(e) => handleRailItemEnter(e, item)}
                        onMouseLeave={scheduleClose}
                        className={cn(
                          'flex h-10 w-full cursor-pointer items-center justify-center rounded-md',
                          'transition-colors duration-150',
                          isActive
                            ? 'bg-muted text-default'
                            : 'text-subtle hover:bg-muted hover:text-default'
                        )}
                      >
                        {Icon && <Icon className="h-5 w-5 shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </nav>
        )}

        {footer && <div className="shrink-0 border-t border-border p-2">{footer}</div>}
      </aside>

      {/* Flyout panel — position:fixed escapes overflow clipping, pinned to rail's right edge. */}
      {!isOpen && flyout && (
        <nav
          aria-label={`${flyout.item.label} submenu`}
          tabIndex={-1}
          style={{ top: flyout.top, left: RAIL_WIDTH }}
          className="fixed z-50 ml-1 outline-none"
          onMouseEnter={cancelClose}
          onMouseLeave={scheduleClose}
        >
          <div className="min-w-50 rounded-lg border border-border bg-card py-1 shadow-lg">
            <div className="border-b border-border px-3 pb-2 pt-2.5">
              <span className="text-[10px] font-semibold uppercase tracking-widest text-subtle">
                {flyout.item.label}
              </span>
            </div>
            <div className="flex flex-col gap-0.5 p-1">
              {flyout.item.children?.map((child) => {
                // biome-ignore lint/performance/noDynamicNamespaceImportAccess: icon key is consumer-configured
                const ChildIcon = child.icon ? (Icons[child.icon] as LucideIcon) : null;
                const isSelected = selectedKeySet.has(child.id);

                return (
                  <button
                    key={String(child.id)}
                    type="button"
                    onClick={() => {
                      onSelectionChange?.(child.id);
                      setFlyout(null);
                    }}
                    className={cn(
                      'flex w-full cursor-pointer items-center gap-2.5 rounded-md px-3 py-1.5 text-sm',
                      'transition-colors duration-150',
                      isSelected
                        ? 'bg-muted font-medium text-default'
                        : 'text-subtle hover:bg-muted hover:text-default'
                    )}
                  >
                    {ChildIcon && (
                      <ChildIcon
                        className={cn('h-4 w-4 shrink-0', isSelected ? 'text-default' : 'text-dim')}
                      />
                    )}
                    {child.label}
                  </button>
                );
              })}
            </div>
          </div>
        </nav>
      )}
    </>
  );
}
