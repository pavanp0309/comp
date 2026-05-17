import type { ColumnDef } from '@tanstack/react-table';
import { describe, expect, it } from 'vitest';
import {
  buildEffectiveColumnVisibility,
  ensureFilteringFeatureEnabled,
  getHiddenColumnIds,
  hasActiveCustomizations,
  hasUserHiddenColumns,
  normalizeTableInput,
  resolveDataTableFeatureFlags,
  resolveTableGlobalFilter,
} from './tableLogicHelpers';

type DemoRow = { id: number; name: string; hidden?: string };

describe('data-table utils/tableLogicHelpers', () => {
  it('normalizes either plain data arrays or table-data response shape', () => {
    // Arrange: one plain array and one response payload with metadata.
    const plainRows: DemoRow[] = [{ id: 1, name: 'Alpha' }];
    const responsePayload = {
      data: [{ id: 2, name: 'Beta' }],
      columns: [{ key: 'name', label: 'Name', type: 'string' }] as unknown[],
    };

    // Assert: both inputs become normalized output with predictable shape.
    expect(normalizeTableInput(plainRows)).toEqual({
      normalizedData: plainRows,
      responseColumnSchema: null,
    });
    expect(normalizeTableInput(responsePayload as never)).toEqual({
      normalizedData: responsePayload.data,
      responseColumnSchema: responsePayload.columns,
    });
  });

  it('enables filtering when search or filter manager is configured', () => {
    // Arrange: filtering missing, but search explicitly enabled.
    const configWithoutFiltering = {
      features: { search: true, filtering: undefined },
    };

    // Act: helper should force filtering=true for consistent table behavior.
    const normalized = ensureFilteringFeatureEnabled(configWithoutFiltering);

    // Assert: filtering is now enabled.
    expect(normalized.features?.filtering).toBe(true);
  });

  it('resolves feature flags from mixed feature config values', () => {
    // Arrange: boolean feature flags and object-based feature configs.
    const config = {
      features: {
        columnManager: true,
        filterManager: false,
        views: { allowDefault: true },
      },
    };

    // Act
    const flags = resolveDataTableFeatureFlags(config as never);

    // Assert: booleans and object configs are mapped into clear runtime flags.
    expect(flags.isColumnManagerEnabled).toBe(true);
    expect(flags.isFilterManagerEnabled).toBe(false);
    expect(flags.viewsConfig).toEqual({ allowDefault: true });
  });

  it('collects hidden column ids and merges effective visibility', () => {
    // Arrange: include duplicate hidden keys to verify dedupe behavior.
    const columns: ColumnDef<DemoRow, unknown>[] = [
      { accessorKey: 'name', meta: { hidden: true } },
      { accessorKey: 'name', meta: { hidden: true } },
      { accessorKey: 'id', meta: { hidden: false } },
      { id: 'custom-hidden', meta: { hidden: true } },
    ];

    // Act
    const hiddenIds = getHiddenColumnIds(columns);
    const visibility = buildEffectiveColumnVisibility({ id: true }, hiddenIds);

    // Assert
    expect(hiddenIds).toEqual(expect.arrayContaining(['name', 'custom-hidden']));
    expect(hiddenIds).toHaveLength(2);
    expect(visibility).toMatchObject({
      id: true,
      name: false,
      'custom-hidden': false,
    });
  });

  it('distinguishes user-hidden columns from schema-hidden columns', () => {
    // Arrange: one hidden id is schema-managed, the other is user-managed.
    const hiddenColumnIdSet = new Set(['systemHidden']);
    const columnVisibility = {
      systemHidden: false,
      userHidden: false,
      visible: true,
    };

    // Act + Assert
    expect(
      hasUserHiddenColumns({
        isColumnManagerEnabled: true,
        columnVisibility,
        hiddenColumnIdSet,
      })
    ).toBe(true);
    expect(
      hasUserHiddenColumns({
        isColumnManagerEnabled: false,
        columnVisibility,
        hiddenColumnIdSet,
      })
    ).toBe(false);
  });

  it('computes active customizations and resolves global filter safely', () => {
    // Assert: any active signal should mark customizations as active.
    expect(
      hasActiveCustomizations({
        activeFiltersCount: 1,
        globalFilter: '',
        sortingCount: 0,
        hasUserHiddenColumns: false,
        isColumnManagerEnabled: false,
        columnOrderLength: 0,
      })
    ).toBe(true);

    // Assert: global filter logic avoids one-frame unfiltered flashes.
    expect(
      resolveTableGlobalFilter({
        globalFilter: 'phone',
        deferredGlobalFilter: '',
        isViewSwitching: false,
      })
    ).toBe('phone');
    expect(
      resolveTableGlobalFilter({
        globalFilter: 'phone',
        deferredGlobalFilter: 'phone',
        isViewSwitching: false,
      })
    ).toBe('phone');
    expect(
      resolveTableGlobalFilter({
        globalFilter: 'phone',
        deferredGlobalFilter: 'phone',
        isViewSwitching: true,
      })
    ).toBe('phone');
  });
});
