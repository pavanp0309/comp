import type { Row } from '@tanstack/react-table';
import { describe, expect, it } from 'vitest';
import { createFuzzyFilter, fuzzyFilter } from './fuzzyFilter';

const makeRow = (original: Record<string, unknown>) =>
  ({ original, getValue: (id: string) => original[id] }) as unknown as Row<unknown>;

describe('fuzzyFilter', () => {
  it('returns true for empty / falsy search value', () => {
    const row = makeRow({ name: 'Alice' });
    expect(fuzzyFilter(row, 'name', '', () => {})).toBe(true);
    expect(fuzzyFilter(row, 'name', null, () => {})).toBe(true);
  });

  it('matches a single term (case-insensitive)', () => {
    const row = makeRow({ name: 'Alice Johnson' });
    expect(fuzzyFilter(row, 'name', 'alice', () => {})).toBe(true);
    expect(fuzzyFilter(row, 'name', 'ALICE', () => {})).toBe(true);
    expect(fuzzyFilter(row, 'name', 'bob', () => {})).toBe(false);
  });

  it('requires all words to match (AND logic)', () => {
    const row = makeRow({ name: 'Alice Johnson', department: 'Finance' });
    expect(fuzzyFilter(row, 'name', 'alice finance', () => {})).toBe(true);
    expect(fuzzyFilter(row, 'name', 'alice smith', () => {})).toBe(false);
  });

  it('searches across all fields in the row', () => {
    const row = makeRow({ name: 'Tom', role: 'Engineer' });
    expect(fuzzyFilter(row, 'name', 'engineer', () => {})).toBe(true);
  });

  it('handles numeric field values', () => {
    const row = makeRow({ name: 'Product A', price: 1234 });
    expect(fuzzyFilter(row, 'name', '1234', () => {})).toBe(true);
  });

  it('handles boolean field values', () => {
    const row = makeRow({ name: 'Item', active: true });
    expect(fuzzyFilter(row, 'name', 'true', () => {})).toBe(true);
  });
});

describe('createFuzzyFilter', () => {
  it('restricts search to the specified column ids', () => {
    const filter = createFuzzyFilter(['name']);
    const row = makeRow({ name: 'Alice', role: 'Engineer' });
    expect(filter(row, 'name', 'alice', () => {})).toBe(true);
    // "engineer" only exists in role, which is excluded
    expect(filter(row, 'name', 'engineer', () => {})).toBe(false);
  });

  it('returns true for empty search', () => {
    const filter = createFuzzyFilter(['name']);
    const row = makeRow({ name: 'Alice' });
    expect(filter(row, 'name', '', () => {})).toBe(true);
  });

  it('matches across multiple specified columns', () => {
    const filter = createFuzzyFilter(['name', 'department']);
    const row = makeRow({ name: 'Alice', department: 'Finance', role: 'Manager' });
    expect(filter(row, 'name', 'alice finance', () => {})).toBe(true);
    expect(filter(row, 'name', 'manager', () => {})).toBe(false);
  });
});
