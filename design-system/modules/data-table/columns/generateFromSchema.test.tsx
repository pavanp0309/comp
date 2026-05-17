import { describe, expect, it } from 'vitest';
import { generateColumnsFromMetadata } from './generateFromSchema';
import type { ColumnSchema } from './metadata';

describe('generateColumnsFromMetadata', () => {
  it('maps metadata to column defs with correct accessorKey and header', () => {
    const metadata: ColumnSchema[] = [
      { key: 'name', label: 'Name', type: 'string' },
      { key: 'age', label: 'Age', type: 'number' },
    ];
    const cols = generateColumnsFromMetadata(metadata);
    expect(cols).toHaveLength(2);
    expect(cols[0].accessorKey).toBe('name');
    expect(cols[0].header).toBe('Name');
    expect(cols[1].accessorKey).toBe('age');
  });

  it('returns a hidden column def when col.hidden is true', () => {
    const metadata: ColumnSchema[] = [
      { key: 'internalId', label: 'ID', type: 'string', hidden: true },
    ];
    const [col] = generateColumnsFromMetadata(metadata);
    expect((col.meta as Record<string, unknown>)?.hidden).toBe(true);
    expect(col.enableSorting).toBe(false);
    expect(col.enableColumnFilter).toBe(false);
  });

  it('sets filterFn and filterConfig when filterable (default)', () => {
    const metadata: ColumnSchema[] = [{ key: 'status', label: 'Status', type: 'badge' }];
    const [col] = generateColumnsFromMetadata(metadata);
    expect(col.filterFn).toBe('smart');
    expect((col.meta as Record<string, unknown>)?.filterConfig).toBeDefined();
  });

  it('sets editable meta when col.edit is provided', () => {
    const metadata: ColumnSchema[] = [
      {
        key: 'title',
        label: 'Title',
        type: 'string',
        edit: { type: 'text' },
      },
    ];
    const [col] = generateColumnsFromMetadata(metadata);
    const meta = col.meta as Record<string, unknown>;
    expect(meta?.editable).toBe(true);
    expect(meta?.editor).toEqual({ type: 'text' });
  });

  it('sets cell overflow meta when truncate options are provided', () => {
    const metadata: ColumnSchema[] = [
      {
        key: 'description',
        label: 'Description',
        type: 'string',
        width: 120,
        options: { truncate: true, lineClamp: 2, tooltip: true },
      },
    ];
    const [col] = generateColumnsFromMetadata(metadata);
    const meta = col.meta as Record<string, unknown>;
    expect(meta?.cellOverflow).toEqual({ truncate: true, lineClamp: 2, tooltip: true });
  });
});
