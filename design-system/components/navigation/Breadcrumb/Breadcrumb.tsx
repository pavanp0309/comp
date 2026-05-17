import { ChevronRight } from 'lucide-react';
import type { MouseEvent } from 'react';
import {
  Breadcrumb as AriaBreadcrumb,
  Breadcrumbs as AriaBreadcrumbs,
  type BreadcrumbsProps as AriaBreadcrumbsProps,
  type Key,
} from 'react-aria-components';
import { cn } from '@/utils';

export interface BreadcrumbItem {
  id: Key;
  label: string;
  href?: string;
  isCurrent?: boolean;
}

export interface BreadcrumbProps
  extends Omit<AriaBreadcrumbsProps<BreadcrumbItem>, 'children' | 'items'> {
  items: BreadcrumbItem[];
  className?: string;
  /** When provided, breadcrumb links use this instead of a full-page href navigation. */
  onNavigate?: (href: string) => void;
}

function shouldUseSpaNavigation(event: MouseEvent<HTMLAnchorElement>): boolean {
  return (
    event.button === 0 &&
    !event.defaultPrevented &&
    !event.metaKey &&
    !event.altKey &&
    !event.ctrlKey &&
    !event.shiftKey
  );
}

export function Breadcrumb({ items, className, onNavigate, ...props }: BreadcrumbProps) {
  const handleLinkClick = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!onNavigate || !shouldUseSpaNavigation(event)) {
      return;
    }

    event.preventDefault();
    onNavigate(href);
  };

  return (
    <nav aria-label="Breadcrumb">
      <AriaBreadcrumbs className={cn('flex items-center gap-1', className)} {...props}>
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          const current = item.isCurrent ?? isLast;

          return (
            <AriaBreadcrumb
              key={item.id}
              id={item.id}
              className={cn('flex items-center gap-2 text-sm text-subtle')}
            >
              {item.href && !current ? (
                <a
                  href={item.href}
                  onClick={(event) => handleLinkClick(event, item.href ?? '')}
                  className={cn(
                    'cursor-pointer outline-none transition-colors hover:text-default',
                    'focus-visible:rounded-sm focus-visible:ring-2 focus-visible:ring-soft'
                  )}
                >
                  {item.label}
                </a>
              ) : (
                <span
                  className={cn(
                    'cursor-default',
                    current ? 'font-semibold text-default' : 'text-subtle'
                  )}
                >
                  {item.label}
                </span>
              )}
              {!isLast ? <ChevronRight aria-hidden className="h-3.5 w-3.5 text-default" /> : null}
            </AriaBreadcrumb>
          );
        })}
      </AriaBreadcrumbs>
    </nav>
  );
}
