import type { Row } from '@tanstack/react-table';
import { beforeEach, describe, expect, it } from 'vitest';
import type { FilterRule } from '../types';
import { clearFilterCache, smartFilterFn } from './smartFilterFn';

const makeRow = (data: Record<string, unknown>) =>
  ({ getValue: (id: string) => data[id] }) as unknown as Row<unknown>;

const rule = (overrides: Partial<FilterRule> = {}): FilterRule => ({
  id: 'f1',
  columnId: 'name',
  operator: 'equals',
  value: 'alice',
  dataType: 'string',
  isEnabled: true,
  ...overrides,
});

describe('smartFilterFn', () => {
  beforeEach(() => {
    clearFilterCache();
  });

  // ── Plain string (non-rule) fallback ─────────────────────────────────────────

  it('falls back to substring match when filter value is a plain string', () => {
    const row = makeRow({ name: 'Alice Johnson' });
    expect(smartFilterFn(row, 'name', 'alice', () => {})).toBe(true);
    expect(smartFilterFn(row, 'name', 'bob', () => {})).toBe(false);
  });

  it('returns true for falsy plain filter values', () => {
    const row = makeRow({ name: 'Alice' });
    expect(smartFilterFn(row, 'name', '', () => {})).toBe(true);
    expect(smartFilterFn(row, 'name', null, () => {})).toBe(true);
  });

  // ── Disabled filter ───────────────────────────────────────────────────────────

  it('returns true when filter is disabled', () => {
    const row = makeRow({ name: 'Bob' });
    expect(smartFilterFn(row, 'name', rule({ isEnabled: false }), () => {})).toBe(true);
  });

  // ── isEmpty / isNotEmpty ──────────────────────────────────────────────────────

  it('handles isEmpty correctly', () => {
    expect(
      smartFilterFn(makeRow({ name: '' }), 'name', rule({ operator: 'isEmpty' }), () => {})
    ).toBe(true);
    expect(
      smartFilterFn(makeRow({ name: null }), 'name', rule({ operator: 'isEmpty' }), () => {})
    ).toBe(true);
    expect(
      smartFilterFn(makeRow({ name: 'Alice' }), 'name', rule({ operator: 'isEmpty' }), () => {})
    ).toBe(false);
  });

  it('handles isNotEmpty correctly', () => {
    expect(
      smartFilterFn(makeRow({ name: 'Alice' }), 'name', rule({ operator: 'isNotEmpty' }), () => {})
    ).toBe(true);
    expect(
      smartFilterFn(makeRow({ name: '' }), 'name', rule({ operator: 'isNotEmpty' }), () => {})
    ).toBe(false);
  });

  // ── String operators ──────────────────────────────────────────────────────────

  it('equals — case-insensitive exact match', () => {
    const row = makeRow({ name: 'Alice' });
    expect(smartFilterFn(row, 'name', rule({ operator: 'equals', value: 'alice' }), () => {})).toBe(
      true
    );
    expect(smartFilterFn(row, 'name', rule({ operator: 'equals', value: 'bob' }), () => {})).toBe(
      false
    );
  });

  it('notEquals — passes when value differs', () => {
    const row = makeRow({ name: 'Alice' });
    expect(
      smartFilterFn(row, 'name', rule({ operator: 'notEquals', value: 'bob' }), () => {})
    ).toBe(true);
    expect(
      smartFilterFn(row, 'name', rule({ operator: 'notEquals', value: 'alice' }), () => {})
    ).toBe(false);
  });

  it('contains / notContains', () => {
    const row = makeRow({ name: 'Alice Johnson' });
    expect(
      smartFilterFn(row, 'name', rule({ operator: 'contains', value: 'johnson' }), () => {})
    ).toBe(true);
    expect(
      smartFilterFn(row, 'name', rule({ operator: 'contains', value: 'smith' }), () => {})
    ).toBe(false);
    expect(
      smartFilterFn(row, 'name', rule({ operator: 'notContains', value: 'smith' }), () => {})
    ).toBe(true);
    expect(
      smartFilterFn(row, 'name', rule({ operator: 'notContains', value: 'alice' }), () => {})
    ).toBe(false);
  });

  it('startsWith / endsWith', () => {
    const row = makeRow({ name: 'alice' });
    expect(
      smartFilterFn(row, 'name', rule({ operator: 'startsWith', value: 'ali' }), () => {})
    ).toBe(true);
    expect(
      smartFilterFn(row, 'name', rule({ operator: 'startsWith', value: 'ice' }), () => {})
    ).toBe(false);
    expect(smartFilterFn(row, 'name', rule({ operator: 'endsWith', value: 'ice' }), () => {})).toBe(
      true
    );
    expect(smartFilterFn(row, 'name', rule({ operator: 'endsWith', value: 'ali' }), () => {})).toBe(
      false
    );
  });

  it('in — matches when row value is in the set', () => {
    const row = makeRow({ status: 'active' });
    expect(
      smartFilterFn(
        row,
        'status',
        rule({ columnId: 'status', operator: 'in', value: ['active', 'pending'] }),
        () => {}
      )
    ).toBe(true);
    expect(
      smartFilterFn(
        row,
        'status',
        rule({ columnId: 'status', operator: 'in', value: ['inactive'] }),
        () => {}
      )
    ).toBe(false);
  });

  it('notIn — passes when row value is not in the set', () => {
    const row = makeRow({ status: 'active' });
    expect(
      smartFilterFn(
        row,
        'status',
        rule({ columnId: 'status', operator: 'notIn', value: ['inactive'] }),
        () => {}
      )
    ).toBe(true);
    expect(
      smartFilterFn(
        row,
        'status',
        rule({ columnId: 'status', operator: 'notIn', value: ['active'] }),
        () => {}
      )
    ).toBe(false);
  });

  // ── Numeric / relational operators ───────────────────────────────────────────

  it('greaterThan / greaterThanOrEqual', () => {
    const row = makeRow({ price: 100 });
    expect(
      smartFilterFn(
        row,
        'price',
        rule({ columnId: 'price', operator: 'greaterThan', value: 50 }),
        () => {}
      )
    ).toBe(true);
    expect(
      smartFilterFn(
        row,
        'price',
        rule({ columnId: 'price', operator: 'greaterThan', value: 100 }),
        () => {}
      )
    ).toBe(false);
    expect(
      smartFilterFn(
        row,
        'price',
        rule({ columnId: 'price', operator: 'greaterThanOrEqual', value: 100 }),
        () => {}
      )
    ).toBe(true);
  });

  it('lessThan / lessThanOrEqual', () => {
    const row = makeRow({ price: 100 });
    expect(
      smartFilterFn(
        row,
        'price',
        rule({ columnId: 'price', operator: 'lessThan', value: 200 }),
        () => {}
      )
    ).toBe(true);
    expect(
      smartFilterFn(
        row,
        'price',
        rule({ columnId: 'price', operator: 'lessThan', value: 100 }),
        () => {}
      )
    ).toBe(false);
    expect(
      smartFilterFn(
        row,
        'price',
        rule({ columnId: 'price', operator: 'lessThanOrEqual', value: 100 }),
        () => {}
      )
    ).toBe(true);
  });

  it('between — inclusive range check', () => {
    const row = makeRow({ price: 100 });
    expect(
      smartFilterFn(
        row,
        'price',
        rule({ columnId: 'price', operator: 'between', value: [50, 150] }),
        () => {}
      )
    ).toBe(true);
    expect(
      smartFilterFn(
        row,
        'price',
        rule({ columnId: 'price', operator: 'between', value: [100, 100] }),
        () => {}
      )
    ).toBe(true);
    expect(
      smartFilterFn(
        row,
        'price',
        rule({ columnId: 'price', operator: 'between', value: [200, 300] }),
        () => {}
      )
    ).toBe(false);
  });

  it('returns false for relational operators when row value is null', () => {
    const row = makeRow({ price: null });
    expect(
      smartFilterFn(
        row,
        'price',
        rule({ columnId: 'price', operator: 'greaterThan', value: 50 }),
        () => {}
      )
    ).toBe(false);
  });

  it('returns false for string operators when row value is empty', () => {
    const row = makeRow({ name: '' });
    expect(
      smartFilterFn(row, 'name', rule({ operator: 'contains', value: 'alice' }), () => {})
    ).toBe(false);
  });
});
