import { storageAdapter } from './storageAdapter';

const ABSENT_NUMBER = null;
const ABSENT_STRING = null;

export function getStoredNumber(key: string): number | null {
  const raw = storageAdapter.getRaw(key);
  if (!raw) return ABSENT_NUMBER;
  const parsed = Number(raw);
  if (!Number.isFinite(parsed)) return ABSENT_NUMBER;
  return parsed;
}

export function setStoredNumber(key: string, value: number | null | undefined): void {
  if (value === null || value === undefined) return;
  storageAdapter.setRaw(key, String(value));
}

export function getStoredString(key: string): string | null {
  const raw = storageAdapter.getRaw(key);
  if (raw === null) return ABSENT_STRING;
  return raw;
}

export function setStoredString(key: string, value: string | null | undefined): void {
  if (value === null || value === undefined || value === '') {
    storageAdapter.remove(key);
    return;
  }
  storageAdapter.setRaw(key, value);
}
