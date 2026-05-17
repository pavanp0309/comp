import { describe, expect, it, vi } from 'vitest';
import { EMPTY_COLUMN_FILTERS } from '@/modules/data-table/features/filters/utils/columnFilterState';
import type { View } from '@/modules/data-table/features/views/types';
import type { TableStateSetters } from '@/modules/data-table/types/internal';
import { applyViewState, EMPTY_SORTING, getViewKey } from './viewStateUtils';

function makeSetters(): { [K in keyof TableStateSetters]: ReturnType<typeof vi.fn> } {
  return {
    setColumnFilters: vi.fn(),
    setColumnVisibility: vi.fn(),
    setColumnOrder: vi.fn(),
    setColumnSizing: vi.fn(),
    setSorting: vi.fn(),
    setPagination: vi.fn(),
    setGlobalFilter: vi.fn(),
  };
}

const baseView: View = {
  id: 'v1',
  name: 'My View',
  filters: [],
  columnVisibility: { name: true, status: false },
  columnOrder: ['name', 'status'],
  columnWidths: { name: 200 },
  sorting: [],
  pageSize: 10,
  createdAt: 1000,
  updatedAt: 2000,
};

// ── getViewKey ────────────────────────────────────────────────────────────────

describe('getViewKey', () => {
  it('produces a stable composite key from id and updatedAt', () => {
    expect(getViewKey({ id: 'abc', updatedAt: 999 })).toBe('abc:999');
    expect(getViewKey({ id: 'xyz', updatedAt: 0 })).toBe('xyz:0');
  });

  it('produces different keys for different updatedAt values', () => {
    const a = getViewKey({ id: 'same', updatedAt: 1 });
    const b = getViewKey({ id: 'same', updatedAt: 2 });
    expect(a).not.toBe(b);
  });
});

// ── applyViewState — filters ──────────────────────────────────────────────────

describe('applyViewState — filters', () => {
  it('uses EMPTY_COLUMN_FILTERS when view has no filters', () => {
    const setters = makeSetters();
    applyViewState({ ...baseView, filters: [] }, setters as unknown as TableStateSetters, false);
    expect(setters.setColumnFilters).toHaveBeenCalledWith(EMPTY_COLUMN_FILTERS);
  });

  it('converts filter rules to TanStack column filter state', () => {
    const setters = makeSetters();
    const viewWithFilter: View = {
      ...baseView,
      filters: [
        { id: 'f1', columnId: 'status', operator: 'equals', value: 'active', dataType: 'enum' },
      ],
    };
    applyViewState(viewWithFilter, setters as unknown as TableStateSetters, false);
    const [called] = setters.setColumnFilters.mock.calls[0] as [unknown[]];
    expect(called).toHaveLength(1);
  });
});

// ── applyViewState — sorting ──────────────────────────────────────────────────

describe('applyViewState — sorting', () => {
  it('applies sorting from view', () => {
    const setters = makeSetters();
    const sorting = [{ id: 'name', desc: false }];
    applyViewState({ ...baseView, sorting }, setters as unknown as TableStateSetters, false);
    expect(setters.setSorting).toHaveBeenCalledWith(sorting);
  });

  it('applies EMPTY_SORTING when view sorting is undefined', () => {
    const setters = makeSetters();
    applyViewState(
      { ...baseView, sorting: undefined as never },
      setters as unknown as TableStateSetters,
      false
    );
    expect(setters.setSorting).toHaveBeenCalledWith(EMPTY_SORTING);
  });
});

// ── applyViewState — pagination ───────────────────────────────────────────────

describe('applyViewState — pagination', () => {
  it('calls setPagination with a function updater when pageSize is set', () => {
    const setters = makeSetters();
    applyViewState({ ...baseView, pageSize: 25 }, setters as unknown as TableStateSetters, false);
    expect(setters.setPagination).toHaveBeenCalledWith(expect.any(Function));
  });

  it('updater returns new pageSize when it differs from current', () => {
    const setters = makeSetters();
    applyViewState({ ...baseView, pageSize: 25 }, setters as unknown as TableStateSetters, false);
    const updater = setters.setPagination.mock.calls[0][0] as (prev: {
      pageIndex: number;
      pageSize: number;
    }) => unknown;
    expect(updater({ pageIndex: 0, pageSize: 10 })).toEqual({ pageIndex: 0, pageSize: 25 });
  });

  it('updater returns same object reference when pageSize has not changed', () => {
    const setters = makeSetters();
    applyViewState({ ...baseView, pageSize: 10 }, setters as unknown as TableStateSetters, false);
    const updater = setters.setPagination.mock.calls[0][0] as (prev: {
      pageIndex: number;
      pageSize: number;
    }) => unknown;
    const prev = { pageIndex: 0, pageSize: 10 };
    expect(updater(prev)).toBe(prev);
  });
});

// ── applyViewState — global search ────────────────────────────────────────────

describe('applyViewState — global search', () => {
  it('applies searchTerm from view', () => {
    const setters = makeSetters();
    applyViewState(
      { ...baseView, searchTerm: 'alice' },
      setters as unknown as TableStateSetters,
      false
    );
    expect(setters.setGlobalFilter).toHaveBeenCalledWith('alice');
  });

  it('applies empty string when searchTerm is absent', () => {
    const setters = makeSetters();
    applyViewState(
      { ...baseView, searchTerm: undefined },
      setters as unknown as TableStateSetters,
      false
    );
    expect(setters.setGlobalFilter).toHaveBeenCalledWith('');
  });
});

// ── applyViewState — column layout (gated by isColumnManagerEnabled) ──────────

describe('applyViewState — column layout', () => {
  it('applies visibility, order, and sizing when column manager is enabled', () => {
    const setters = makeSetters();
    applyViewState(baseView, setters as unknown as TableStateSetters, true);
    expect(setters.setColumnVisibility).toHaveBeenCalledWith(baseView.columnVisibility);
    expect(setters.setColumnOrder).toHaveBeenCalledWith(baseView.columnOrder);
    expect(setters.setColumnSizing).toHaveBeenCalledWith(baseView.columnWidths);
  });

  it('skips visibility, order, and sizing when column manager is disabled', () => {
    const setters = makeSetters();
    applyViewState(baseView, setters as unknown as TableStateSetters, false);
    expect(setters.setColumnVisibility).not.toHaveBeenCalled();
    expect(setters.setColumnOrder).not.toHaveBeenCalled();
    expect(setters.setColumnSizing).not.toHaveBeenCalled();
  });

  it('skips setColumnOrder when columnOrder is empty', () => {
    const setters = makeSetters();
    applyViewState({ ...baseView, columnOrder: [] }, setters as unknown as TableStateSetters, true);
    expect(setters.setColumnOrder).not.toHaveBeenCalled();
  });

  it('skips setColumnSizing when columnWidths is absent', () => {
    const setters = makeSetters();
    applyViewState(
      { ...baseView, columnWidths: undefined },
      setters as unknown as TableStateSetters,
      true
    );
    expect(setters.setColumnSizing).not.toHaveBeenCalled();
  });
});
