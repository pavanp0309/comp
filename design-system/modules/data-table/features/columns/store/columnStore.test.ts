import { beforeEach, describe, expect, it } from 'vitest';
import { useColumnStore } from './columnStore';

describe('data-table columns/columnStore', () => {
  beforeEach(() => {
    // Reset persisted and in-memory state between tests to avoid leakage.
    window.localStorage.clear();

    const store = useColumnStore.getState();
    for (const tableId of Object.keys(store.layouts)) {
      store.clearLayout(tableId);
    }
  });

  it('saves and loads a layout for a table id', () => {
    // Arrange
    const tableId = 'products-table';
    const layout = {
      columnVisibility: { stock: true, supplier: false },
      columnOrder: ['name', 'stock', 'supplier'],
      columnWidths: { name: 220 },
    };

    // Act
    useColumnStore.getState().saveLayout(tableId, layout);
    const loaded = useColumnStore.getState().loadLayout(tableId);

    // Assert
    expect(loaded).toEqual(layout);
  });

  it('merges partial updates into an existing layout', () => {
    // Arrange: seed initial layout first.
    const tableId = 'orders-table';
    useColumnStore.getState().saveLayout(tableId, {
      columnVisibility: { id: true, status: true },
      columnOrder: ['id', 'status'],
    });

    // Act: update only widths, existing visibility/order should stay.
    useColumnStore.getState().saveLayout(tableId, {
      columnWidths: { id: 120, status: 160 },
    });

    // Assert: partial updates are merged instead of replacing everything.
    expect(useColumnStore.getState().loadLayout(tableId)).toEqual({
      columnVisibility: { id: true, status: true },
      columnOrder: ['id', 'status'],
      columnWidths: { id: 120, status: 160 },
    });
  });

  it('clears only the target table layout', () => {
    // Arrange: two table layouts to ensure scoped delete behavior.
    useColumnStore.getState().saveLayout('table-a', {
      columnOrder: ['name'],
    });
    useColumnStore.getState().saveLayout('table-b', {
      columnOrder: ['status'],
    });

    // Act: clear only table-a.
    useColumnStore.getState().clearLayout('table-a');

    // Assert: table-a is removed while table-b remains untouched.
    expect(useColumnStore.getState().loadLayout('table-a')).toBeUndefined();
    expect(useColumnStore.getState().loadLayout('table-b')).toEqual({
      columnOrder: ['status'],
    });
  });
});
