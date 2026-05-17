import type { DataTableConfig } from '@/modules/data-table/types/table';
import { DEFAULT_CONFIG } from './defaults';

type UnknownRecord = Record<string, unknown>;

function deepMerge(
  target: UnknownRecord | undefined,
  source: UnknownRecord | undefined
): UnknownRecord | undefined {
  if (!source) return target;
  if (!target) return source;

  const result: UnknownRecord = { ...target };

  for (const key in source) {
    const sourceValue = source[key];
    const targetValue = result[key];
    if (
      sourceValue &&
      typeof sourceValue === 'object' &&
      !Array.isArray(sourceValue) &&
      targetValue &&
      typeof targetValue === 'object' &&
      !Array.isArray(targetValue)
    ) {
      result[key] = deepMerge(targetValue as UnknownRecord, sourceValue as UnknownRecord);
    } else {
      result[key] = sourceValue;
    }
  }

  return result;
}

/**
 * Deep merge utility for config objects
 * Recursively merges nested objects (pagination, search, columnManager, filterManager, etc.)
 */
export function mergeConfig<TData>(
  userConfig: DataTableConfig<TData> | undefined
): DataTableConfig<TData> {
  if (!userConfig) return DEFAULT_CONFIG as DataTableConfig<TData>;

  return {
    features: deepMerge(DEFAULT_CONFIG.features, userConfig.features),
    layout: deepMerge(DEFAULT_CONFIG.layout, userConfig.layout),
    behavior: deepMerge(DEFAULT_CONFIG.behavior, userConfig.behavior),
  };
}
