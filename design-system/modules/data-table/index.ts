// MAIN COMPONENT

export {
  type ColumnLayout,
  ColumnManager,
  type TableColumn,
} from './features/columns';
export {
  // Components
  EditableCell,
  // Types
  type EditableCellConfig,
  type EditableCellProps,
  type EditableColumnMeta,
  type EditorConfig,
  type EditorType,
  type SerializableValidationRule,
  // Hooks
  useCellValidation,
  useEditableCell,
  type ValidationRule,
  type ValidationRuleInput,
} from './features/editing';
// Filters Feature
export type {
  FilterDataType,
  FilterOperator,
  FilterPreset,
  FilterRule,
  SavedFilterPreset,
} from './features/filters';
// Views Feature
export {
  hasUnsavedChanges,
  SaveViewModal,
  type SaveViewModalProps,
  type TableDensity,
  type UseTableViewsOptions,
  type View,
  type ViewCreateData,
  type ViewFilterCriteria,
  type ViewListItem,
  ViewsDropdown,
  type ViewsDropdownProps,
  type ViewUpdateData,
} from './features/views';
export type { CustomCellRenderer, DataTableConfig, DataTableProps, TableAction } from './types';
export { DataTable } from './ui/DataTable';
export {
  SimpleDataTable,
  type SimpleDataTableConfig,
  type SimpleDataTableProps,
} from './ui/SimpleDataTable';

// CORE UTILITIES
// COLUMN FACTORIES & CELL RENDERERS

export type {
  ActionConfig,
  BadgeCellProps,
  BadgeColumnConfig,
  ColorCellProps,
  ColorColumnConfig,
  DateCellProps,
  DateColumnConfig,
  FileSizeCellProps,
  FileSizeColumnConfig,
  IconTextCellProps,
  IconTextColumnConfig,
  ImageCellProps,
  ImageColumnConfig,
  MonoTextCellProps,
  MonoTextColumnConfig,
  PercentageCellProps,
  PercentageColumnConfig,
  TextColumnConfig,
} from './columns';
export {
  BadgeCell,
  ColorCell,
  createActionsColumn,
  createBadgeColumn,
  createColorColumn,
  createDateColumn,
  createFileSizeColumn,
  createIconTextColumn,
  createImageColumn,
  createMonoTextColumn,
  createPercentageColumn,
  createTextColumn,
  DateCell,
  FileSizeCell,
  IconTextCell,
  ImageCell,
  MonoTextCell,
  PercentageCell,
} from './columns';

// AUTO-COLUMN GENERATION

export type {
  ColumnRenderOptions,
  ColumnSchema,
  TableDataResponse,
} from './columns';
export { generateColumnsFromMetadata } from './columns';

// SKELETON COMPONENTS (Loading States)

export {
  DataTableSkeleton,
  type DataTableSkeletonConfig,
  type DataTableSkeletonProps,
} from './ui/skeletons';
