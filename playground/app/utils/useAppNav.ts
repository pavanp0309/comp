import type {
  BreadcrumbItem,
  SidebarNavSection,
  SidebarTreeItem,
} from '@d4ai/x1compoenents/navigation';
import type { Key } from 'react-aria-components';

export interface AppNavOptions {
  navData: SidebarNavSection[];
  pathname: string;
  navigate: (route: string) => void;
  homeCrumb?: BreadcrumbItem;
}

export interface AppNavResult {
  selectedKey: Key | undefined;
  onSelectionChange: (key: Key) => void;
  breadcrumbs: BreadcrumbItem[];
  pageTitle: string;
}

function findByPathname(items: SidebarTreeItem[], pathname: string): SidebarTreeItem | undefined {
  for (const item of items) {
    if (item.route === pathname) return item;
    if (item.children) {
      const match = findByPathname(item.children, pathname);
      if (match) return match;
    }
  }
}

function findById(items: SidebarTreeItem[], id: Key): SidebarTreeItem | undefined {
  for (const item of items) {
    if (item.id === id) return item;
    if (item.children) {
      const match = findById(item.children, id);
      if (match) return match;
    }
  }
}

function findParentByPathname(
  items: SidebarTreeItem[],
  pathname: string
): SidebarTreeItem | undefined {
  for (const item of items) {
    if (item.children?.some((c) => c.route === pathname)) return item;
    if (item.children) {
      const match = findParentByPathname(item.children, pathname);
      if (match) return match;
    }
  }
}

export function useAppNav({ navData, pathname, navigate, homeCrumb }: AppNavOptions): AppNavResult {
  const allItems = navData.flatMap((s) => s.items);

  const activeItem = findByPathname(allItems, pathname);
  const activeParent = findParentByPathname(allItems, pathname);

  const selectedKey = activeItem?.id;

  function onSelectionChange(key: Key) {
    const item = findById(allItems, key);
    if (item?.route) navigate(item.route);
  }

  // Build breadcrumbs from the nav tree: [ Home, Parent, Leaf ]
  const crumbs: Array<{ label: string; href?: string }> = [];
  if (activeParent) crumbs.push({ label: activeParent.breadcrumbLabel ?? activeParent.label });
  if (activeItem)
    crumbs.push({ label: activeItem.breadcrumbLabel ?? activeItem.label, href: activeItem.route });

  const home: BreadcrumbItem = homeCrumb ?? { id: 'home', label: 'Home', href: '/' };

  const breadcrumbs: BreadcrumbItem[] = [
    home,
    ...crumbs.map((c, i) => ({
      id: `crumb-${i}`,
      label: c.label,
      href: c.href,
      isCurrent: i === crumbs.length - 1,
    })),
  ];

  const pageTitle = activeItem?.breadcrumbLabel ?? activeItem?.label ?? '';

  return { selectedKey, onSelectionChange, breadcrumbs, pageTitle };
}
