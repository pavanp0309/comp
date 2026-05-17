import type { View } from '../types';

// Stable empty array to prevent unnecessary downstream allocations.
export const EMPTY_VIEWS: View[] = [];

export function mergeViewsWithInitial(
  storeViewsData: View[] | undefined,
  initialViews?: View[]
): View[] {
  const storeViews = storeViewsData ?? EMPTY_VIEWS;
  if (!initialViews?.length) return storeViews;
  if (storeViews.length === 0) return initialViews;

  const serverViewIds = new Set(initialViews.map((view) => view.id));
  const localOnlyViews = storeViews.filter((view) => !serverViewIds.has(view.id));
  if (localOnlyViews.length === 0) return initialViews;
  return [...initialViews, ...localOnlyViews];
}
