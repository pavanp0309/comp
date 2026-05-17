import { describe, expect, it } from 'vitest';
import {
  createBadgeColumn,
  createColorColumn,
  createDateColumn,
  createFileSizeColumn,
  createImageColumn,
  createMonoTextColumn,
  createPercentageColumn,
  createTextColumn,
} from './dataColumns';

type Row = { name: string; price: number; size: number; date: string; avatar: string };

// ── Shared helper: assert column shape ───────────────────────────────────────

function getAccessorKey(col: ReturnType<typeof createTextColumn>): string {
  return (col as { accessorKey: string }).accessorKey;
}

// ── createTextColumn ──────────────────────────────────────────────────────────

describe('createTextColumn', () => {
  it('sets accessorKey and header', () => {
    const col = createTextColumn<Row>({ accessor: 'name', header: 'Name' });
    expect(getAccessorKey(col)).toBe('name');
    expect(col.header).toBe('Name');
  });

  it('passes through enableSorting', () => {
    const col = createTextColumn<Row>({ accessor: 'name', header: 'Name', enableSorting: false });
    expect(col.enableSorting).toBe(false);
  });

  it('applies formatter when provided', () => {
    const col = createTextColumn<Row>({
      accessor: 'name',
      header: 'Name',
      formatter: (v) => v.toUpperCase(),
    });
    // formatter is consumed inside the cell renderer — verify col is still valid
    expect(col.cell).toBeTypeOf('function');
  });
});

// ── createMonoTextColumn ──────────────────────────────────────────────────────

describe('createMonoTextColumn', () => {
  it('sets accessorKey and header', () => {
    const col = createMonoTextColumn<Row>({ accessor: 'name', header: 'Code' });
    expect(getAccessorKey(col)).toBe('name');
    expect(col.header).toBe('Code');
  });

  it('has a cell render function', () => {
    const col = createMonoTextColumn<Row>({
      accessor: 'name',
      header: 'Code',
      prefix: '#',
      suffix: '!',
    });
    expect(col.cell).toBeTypeOf('function');
  });
});

// ── createBadgeColumn ─────────────────────────────────────────────────────────

describe('createBadgeColumn', () => {
  const badgeMap = {
    active: { label: 'Active', className: 'text-green-700' },
    inactive: { label: 'Inactive', className: 'text-red-700' },
  };

  it('sets accessorKey and header', () => {
    const col = createBadgeColumn<Row>({ accessor: 'name', header: 'Status', badgeMap });
    expect(getAccessorKey(col)).toBe('name');
    expect(col.header).toBe('Status');
  });

  it('has a cell render function', () => {
    const col = createBadgeColumn<Row>({ accessor: 'name', header: 'Status', badgeMap });
    expect(col.cell).toBeTypeOf('function');
  });
});

// ── createColorColumn ─────────────────────────────────────────────────────────

describe('createColorColumn', () => {
  it('sets accessorKey and header', () => {
    const col = createColorColumn<Row>({ accessor: 'name', header: 'Color', colorMap: {} });
    expect(getAccessorKey(col)).toBe('name');
    expect(col.header).toBe('Color');
  });
});

// ── createPercentageColumn ────────────────────────────────────────────────────

describe('createPercentageColumn', () => {
  it('sets accessorKey and header', () => {
    const col = createPercentageColumn<Row>({ accessor: 'price', header: 'Discount' });
    expect(getAccessorKey(col)).toBe('price');
    expect(col.header).toBe('Discount');
  });

  it('passes through enableSorting flag', () => {
    const col = createPercentageColumn<Row>({
      accessor: 'price',
      header: 'Discount',
      enableSorting: true,
    });
    expect(col.enableSorting).toBe(true);
  });
});

// ── createFileSizeColumn ──────────────────────────────────────────────────────

describe('createFileSizeColumn', () => {
  it('sets accessorKey and header', () => {
    const col = createFileSizeColumn<Row>({ accessor: 'size', header: 'File Size' });
    expect(getAccessorKey(col)).toBe('size');
    expect(col.header).toBe('File Size');
  });
});

// ── createDateColumn ──────────────────────────────────────────────────────────

describe('createDateColumn', () => {
  it('sets accessorKey and header', () => {
    const col = createDateColumn<Row>({ accessor: 'date', header: 'Date' });
    expect(getAccessorKey(col)).toBe('date');
    expect(col.header).toBe('Date');
  });

  it('has a cell render function', () => {
    const col = createDateColumn<Row>({ accessor: 'date', header: 'Date', format: 'long' });
    expect(col.cell).toBeTypeOf('function');
  });
});

// ── createImageColumn ─────────────────────────────────────────────────────────

describe('createImageColumn', () => {
  it('uses the provided id', () => {
    const col = createImageColumn<Row>({
      id: 'avatar-col',
      header: 'Avatar',
      getImageSrc: (r) => r.avatar,
      getAlt: (r) => r.name,
    });
    expect(col.id).toBe('avatar-col');
    expect(col.header).toBe('Avatar');
  });

  it('defaults id to "thumbnail" when not provided', () => {
    const col = createImageColumn<Row>({
      header: 'Avatar',
      getImageSrc: (r) => r.avatar,
      getAlt: (r) => r.name,
    });
    expect(col.id).toBe('thumbnail');
  });

  it('disables sorting', () => {
    const col = createImageColumn<Row>({
      header: 'Avatar',
      getImageSrc: (r) => r.avatar,
      getAlt: (r) => r.name,
    });
    expect(col.enableSorting).toBe(false);
  });
});

// ── Meta / filterFn passthrough ───────────────────────────────────────────────

describe('common column options passthrough', () => {
  it('forwards meta to the column definition', () => {
    const meta = { filterConfig: { dataType: 'string' } };
    const col = createTextColumn<Row>({ accessor: 'name', header: 'Name', meta });
    expect(col.meta).toEqual(meta);
  });

  it('forwards filterFn to the column definition', () => {
    const col = createTextColumn<Row>({
      accessor: 'name',
      header: 'Name',
      filterFn: 'smart' as never,
    });
    expect(col.filterFn).toBe('smart');
  });
});
