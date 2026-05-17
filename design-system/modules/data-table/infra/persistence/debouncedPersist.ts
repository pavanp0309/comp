/**
 * Debounced Persist Middleware for Zustand
 *
 * Prevents performance issues from synchronous storage writes on every state change.
 * Batches writes with configurable delay (default 300ms).
 */

import type { StateCreator } from 'zustand';
import {
  createJSONStorage,
  type PersistOptions,
  persist,
  type StateStorage,
} from 'zustand/middleware';
import { storageAdapter } from './storageAdapter';

const NOOP_STORAGE: StateStorage = {
  getItem: () => null,
  setItem: () => {},
  removeItem: () => {},
};

interface DebouncedPersistOptions<S> extends Omit<PersistOptions<S, Partial<S>>, 'storage'> {
  debounceMs?: number;
  storage?: StateStorage;
}

export function debouncedPersist<S>(config: StateCreator<S>, options: DebouncedPersistOptions<S>) {
  const { debounceMs = 300, storage: customStorage, ...persistOptions } = options;
  const canUseWindow = typeof window !== 'undefined';
  const defaultStorage = customStorage
    ? customStorage
    : canUseWindow
      ? {
          getItem: storageAdapter.getRaw,
          setItem: storageAdapter.setRaw,
          removeItem: storageAdapter.remove,
        }
      : undefined;

  const getBaseStorage = (): StateStorage | undefined => {
    return defaultStorage;
  };

  // Track pending writes
  let writeTimeout: ReturnType<typeof setTimeout> | null = null;
  let pendingState: string | null = null;
  let pendingName: string | null = null;

  // Create custom storage wrapper with debouncing
  const debouncedStorage: StateStorage = {
    getItem: (name: string) => {
      const baseStorage = getBaseStorage();
      if (!baseStorage) return null;
      return baseStorage.getItem(name);
    },

    setItem: (name: string, value: string) => {
      const baseStorage = getBaseStorage();
      if (!baseStorage) return;

      // Store pending value
      pendingState = value;
      pendingName = name;

      // Clear existing timeout
      if (writeTimeout !== null) {
        clearTimeout(writeTimeout);
      }

      // Schedule write after debounce delay
      writeTimeout = setTimeout(() => {
        const latestStorage = getBaseStorage();
        if (latestStorage && pendingState !== null && pendingName !== null) {
          latestStorage.setItem(pendingName, pendingState);
          pendingState = null;
          pendingName = null;
        }
        writeTimeout = null;
      }, debounceMs);
    },

    removeItem: (name: string) => {
      const baseStorage = getBaseStorage();
      if (!baseStorage) return;

      // Clear pending writes
      if (writeTimeout !== null) {
        clearTimeout(writeTimeout);
        writeTimeout = null;
        pendingState = null;
        pendingName = null;
      }

      // Remove immediately (not a frequent operation)
      baseStorage.removeItem(name);
    },
  };

  // Flush pending writes on page hide/unload to avoid losing state on refresh
  if (canUseWindow) {
    const flush = () => {
      const baseStorage = getBaseStorage();
      if (!baseStorage) return;
      if (pendingState !== null && pendingName !== null) {
        baseStorage.setItem(pendingName, pendingState);
        pendingState = null;
        pendingName = null;
      }
      if (writeTimeout !== null) {
        clearTimeout(writeTimeout);
        writeTimeout = null;
      }
    };

    window.addEventListener('pagehide', flush);
    window.addEventListener('beforeunload', flush);
  }

  const jsonStorage = createJSONStorage(() => {
    // If storage is unavailable (SSR), fall back to no-op storage.
    const baseStorage = getBaseStorage();
    if (!baseStorage) {
      return NOOP_STORAGE;
    }
    return debouncedStorage;
  });

  // Apply standard persist middleware with debounced storage
  return persist(config, {
    ...persistOptions,
    storage: jsonStorage,
  });
}
