type StorageLike = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>;
const isBrowser = typeof window !== 'undefined';

const getStorage = (): StorageLike | null => {
  // This centralizes access and guards against SSR (no window).
  if (!isBrowser) return null;
  return window.localStorage;
};

export const storageAdapter = {
  getRaw(key: string): string | null {
    try {
      // Safe read: returns null if storage is unavailable or throws.
      const storage = getStorage();
      if (!storage) return null;
      return storage.getItem(key);
    } catch {
      return null;
    }
  },
  setRaw(key: string, value: string): void {
    try {
      // Safe write: no-op on SSR and ignores quota errors.
      const storage = getStorage();
      if (!storage) return;
      storage.setItem(key, value);
    } catch {}
  },
  remove(key: string): void {
    try {
      // Safe remove: keeps behavior consistent across features.
      const storage = getStorage();
      if (!storage) return;
      storage.removeItem(key);
    } catch {}
  },
};
