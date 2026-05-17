import { beforeEach, describe, expect, it, vi } from 'vitest';
import { getStoredNumber, getStoredString, setStoredNumber, setStoredString } from './storage';
import { storageAdapter } from './storageAdapter';

describe('data-table persistence/storage', () => {
  beforeEach(() => {
    // Keep each test isolated from previous localStorage writes.
    window.localStorage.clear();
    vi.restoreAllMocks();
  });

  it('reads a finite number and rejects invalid number input', () => {
    // Arrange: valid number string + invalid number string in storage.
    window.localStorage.setItem('page-size', '25');
    window.localStorage.setItem('invalid-number', 'abc');

    // Assert: valid values are parsed, invalid values become null.
    expect(getStoredNumber('page-size')).toBe(25);
    expect(getStoredNumber('invalid-number')).toBeNull();
    expect(getStoredNumber('missing')).toBeNull();
  });

  it('writes number values and ignores nullish updates', () => {
    // Arrange: spy to verify adapter writes are only called for valid values.
    const setRawSpy = vi.spyOn(storageAdapter, 'setRaw');

    // Act: write a number, then nullish values.
    setStoredNumber('page-size', 50);
    setStoredNumber('page-size', null);
    setStoredNumber('page-size', undefined);

    // Assert: only the finite number was persisted.
    expect(setRawSpy).toHaveBeenCalledTimes(1);
    expect(setRawSpy).toHaveBeenCalledWith('page-size', '50');
  });

  it('reads strings and removes empty/nullish values', () => {
    // Arrange: seed a string and spy on remove/write paths.
    window.localStorage.setItem('search', 'laptop');
    const removeSpy = vi.spyOn(storageAdapter, 'remove');
    const setRawSpy = vi.spyOn(storageAdapter, 'setRaw');

    // Assert: normal read path works.
    expect(getStoredString('search')).toBe('laptop');
    expect(getStoredString('missing')).toBeNull();

    // Act: write a non-empty string, then empty/nullish values.
    setStoredString('search', 'keyboard');
    setStoredString('search', '');
    setStoredString('search', null);
    setStoredString('search', undefined);

    // Assert: non-empty writes use setRaw, empty/nullish use remove.
    expect(setRawSpy).toHaveBeenCalledWith('search', 'keyboard');
    expect(removeSpy).toHaveBeenCalledTimes(3);
    expect(removeSpy).toHaveBeenCalledWith('search');
  });
});
