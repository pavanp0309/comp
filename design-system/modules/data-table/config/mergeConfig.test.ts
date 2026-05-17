import { describe, expect, it } from 'vitest';
import { mergeConfig } from './mergeConfig';

describe('mergeConfig', () => {
  it('keeps views and filters hidden by default, but enables columns', () => {
    const config = mergeConfig(undefined);

    expect(config.features?.views).toBe(false);
    expect(config.features?.filterManager).toBe(false);
    expect(config.features?.columnManager).toBe(true);
  });

  it('allows toolbar add-ons to be explicitly enabled', () => {
    const config = mergeConfig({
      features: {
        views: true,
        filterManager: {
          excludeColumnIds: ['actions'],
          enablePresets: true,
          enableQuickFilters: true,
        },
        columnManager: {
          excludeColumnIds: ['actions'],
          enableReordering: true,
          enableVisibilityToggle: true,
        },
      },
    });

    expect(config.features?.views).toBe(true);
    expect(config.features?.filterManager).toMatchObject({
      excludeColumnIds: ['actions'],
      enablePresets: true,
      enableQuickFilters: true,
    });
    expect(config.features?.columnManager).toMatchObject({
      excludeColumnIds: ['actions'],
      enableReordering: true,
      enableVisibilityToggle: true,
    });
  });
});
