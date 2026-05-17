/**
 * Column Factory Functions
 *
 * Reusable column builders for TanStack React Table.
 * These factories eliminate code duplication across features by providing
 * configurable column definitions.
 *
 * Based on best patterns from Bulletproof React and Feature-Sliced Design.
 *
 * @module design-system/table
 */

export { type ActionConfig, createActionsColumn } from './actionsColumn';
export {
  type BadgeColumnConfig,
  type ColorColumnConfig,
  createBadgeColumn,
  createColorColumn,
  createDateColumn,
  createFileSizeColumn,
  createIconTextColumn,
  createImageColumn,
  createMonoTextColumn,
  createPercentageColumn,
  createTextColumn,
  type DateColumnConfig,
  type FileSizeColumnConfig,
  type IconTextColumnConfig,
  type ImageColumnConfig,
  type MonoTextColumnConfig,
  type PercentageColumnConfig,
  type TextColumnConfig,
} from './dataColumns';
