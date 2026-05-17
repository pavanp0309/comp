import { afterEach, describe, expect, it, vi } from 'vitest';
import { create } from 'zustand';
import type { StateStorage } from 'zustand/middleware';
import { debouncedPersist } from './debouncedPersist';

interface TestState {
  n: number;
  inc: () => void;
}

function makeStorage() {
  return {
    getItem: vi.fn((_name: string) => null as string | null),
    setItem: vi.fn((_name: string, _value: string) => {}),
    removeItem: vi.fn((_name: string) => {}),
  };
}

function makeStore(storage: StateStorage, debounceMs = 100) {
  return create<TestState>()(
    debouncedPersist((set) => ({ n: 0, inc: () => set((s) => ({ n: s.n + 1 })) }), {
      name: 'debounce-test',
      storage,
      debounceMs,
    })
  );
}

describe('debouncedPersist', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  // ── Debounce batching ─────────────────────────────────────────────────────────

  it('does not write to storage before the debounce window', () => {
    const storage = makeStorage();
    vi.useFakeTimers();
    const store = makeStore(storage, 150);

    store.getState().inc();
    store.getState().inc();

    vi.advanceTimersByTime(100); // halfway
    expect(storage.setItem).not.toHaveBeenCalled();
  });

  it('batches multiple rapid mutations into one storage write after debounce', () => {
    const storage = makeStorage();
    vi.useFakeTimers();
    const store = makeStore(storage, 100);

    store.getState().inc();
    store.getState().inc();
    store.getState().inc();

    vi.advanceTimersByTime(100);
    expect(storage.setItem).toHaveBeenCalledTimes(1);
  });

  it('resets the debounce timer when a new mutation arrives mid-window', () => {
    const storage = makeStorage();
    vi.useFakeTimers();
    const store = makeStore(storage, 100);

    store.getState().inc();
    vi.advanceTimersByTime(80);
    store.getState().inc(); // resets the clock

    vi.advanceTimersByTime(80); // 160ms total, but only 80ms since last write
    expect(storage.setItem).not.toHaveBeenCalled();

    vi.advanceTimersByTime(20); // now 100ms since the last mutation
    expect(storage.setItem).toHaveBeenCalledTimes(1);
  });

  // ── removeItem cancels pending write ─────────────────────────────────────────

  it('cancels a pending write when the store is cleared', () => {
    const storage = makeStorage();
    vi.useFakeTimers();
    const store = makeStore(storage, 100);

    store.getState().inc();

    // Clear storage (goes through debouncedStorage.removeItem which cancels pending timeout)
    (
      store as ReturnType<typeof makeStore> & { persist: { clearStorage: () => void } }
    ).persist.clearStorage();

    vi.advanceTimersByTime(100);
    // The pending write should have been cancelled
    expect(storage.setItem).not.toHaveBeenCalled();
    expect(storage.removeItem).toHaveBeenCalledWith('debounce-test');
  });

  // ── pagehide flush ────────────────────────────────────────────────────────────

  it('flushes pending write immediately on pagehide before debounce fires', () => {
    const storage = makeStorage();
    vi.useFakeTimers();
    makeStore(storage, 200);

    // Manually invoke the debouncedStorage path by triggering a state change,
    // then fire pagehide before the 200ms window closes.
    // Because debouncedPersist registers a pagehide listener on window, we can
    // simulate a page unload and expect the pending state to flush.
    makeStore(storage, 200).getState().inc();

    window.dispatchEvent(new Event('pagehide'));

    // Should have written immediately without waiting for the timer
    expect(storage.setItem).toHaveBeenCalledTimes(1);

    // Timer should now be a no-op (nothing pending left)
    vi.advanceTimersByTime(200);
    expect(storage.setItem).toHaveBeenCalledTimes(1);
  });
});
