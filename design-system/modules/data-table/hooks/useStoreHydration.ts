import { useSyncExternalStore } from 'react';
import type { StoreApi, UseBoundStore } from 'zustand';

interface PersistApi {
  hasHydrated: () => boolean;
  onFinishHydration: (fn: () => void) => () => void;
}

/**
 * Shared hook to track if a Zustand store has finished reading from localStorage.
 *
 * @param store The Zustand store to track
 * @returns boolean indicating if hydration is complete
 */
export function useStoreHydration(store: UseBoundStore<StoreApi<unknown>>): boolean {
  return useSyncExternalStore(
    (onStoreChange) => {
      const persist = (store as unknown as { persist?: PersistApi }).persist;
      if (!persist) {
        return () => {};
      }

      return persist.onFinishHydration(onStoreChange);
    },
    () => {
      const persist = (store as unknown as { persist?: PersistApi }).persist;
      return persist ? persist.hasHydrated() : true;
    },
    () => false
  );
}
