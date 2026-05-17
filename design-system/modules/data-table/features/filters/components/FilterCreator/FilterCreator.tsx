import type { ColumnDef } from '@tanstack/react-table';
import type { ReactElement } from 'react';
import { memo, useCallback, useMemo, useState } from 'react';
import type {
  FilterDataType,
  FilterOperator,
  FilterPreset,
  FilterRule,
} from '@/modules/data-table/features/filters/types';
import { PresetsList } from '../PresetManager';
import { ColumnMenu } from './controls/ColumnMenu';
import { OperatorMenu } from './controls/OperatorMenu';
import { ValueInput } from './controls/ValueInput';

export interface FilterCreatorProps<TData = unknown> {
  columns: ColumnDef<TData, unknown>[];
  onFilterAdd: (filter: FilterRule) => void;
  onCancel?: () => void;
  filterPresets?: FilterPreset[];
}

type Step = 'column' | 'operator' | 'value';

interface FilterDraft {
  columnId?: string;
  columnLabel?: string;
  dataType?: FilterDataType;
  operator?: FilterOperator;
}

const DEFAULT_FILTER_ID_PREFIX = 'filter';
const PRESET_FILTER_ID_PREFIX = 'preset-filter';
const EMPTY_FILTER_PRESETS: FilterPreset[] = [];

let filterIdCounter = 0;

function createFilterId(prefix = DEFAULT_FILTER_ID_PREFIX): string {
  filterIdCounter += 1;
  return `${prefix}-${Date.now().toString(36)}-${filterIdCounter.toString(36)}`;
}

interface ColumnFilterMeta {
  filterable?: boolean;
  filterConfig?: {
    type?: FilterDataType;
  };
}

type FilterableColumn<TData = unknown> = ColumnDef<TData, unknown>;

function getColumnMeta<TData>(column: FilterableColumn<TData>): ColumnFilterMeta {
  return (column.meta ?? {}) as ColumnFilterMeta;
}

function getColumnLabel<TData>(column: FilterableColumn<TData>): string {
  if (typeof column.header === 'string') {
    return column.header;
  }
  return column.id ?? '';
}

function getColumnIdentifier<TData>(column: FilterableColumn<TData>): string {
  if (column.id) {
    return column.id;
  }
  if ('accessorKey' in column && column.accessorKey) {
    return String(column.accessorKey);
  }
  return '';
}

function getColumnDataType<TData>(column: FilterableColumn<TData>): FilterDataType {
  const meta = getColumnMeta(column);
  return (meta.filterConfig?.type as FilterDataType) ?? 'string';
}

function isColumnFilterable<TData>(column: FilterableColumn<TData>): boolean {
  if (column.id === 'actions') {
    return false;
  }

  const meta = getColumnMeta(column);
  return meta.filterable !== false;
}

function buildFilterRule(
  draft: Required<Pick<FilterDraft, 'columnId' | 'operator' | 'dataType'>>,
  value: unknown
): FilterRule {
  return {
    id: createFilterId(DEFAULT_FILTER_ID_PREFIX),
    columnId: draft.columnId,
    operator: draft.operator,
    value,
    dataType: draft.dataType,
    isEnabled: true,
  };
}

function buildPresetFilterRule(filter: FilterPreset['filters'][number]): FilterRule {
  return {
    id: createFilterId(PRESET_FILTER_ID_PREFIX),
    columnId: filter.columnId,
    operator: filter.operator,
    value: filter.value,
    dataType: filter.dataType,
    isEnabled: true,
  };
}

export const FilterCreator = memo(function FilterCreator<TData = unknown>({
  columns,
  onFilterAdd,
  onCancel,
  filterPresets = EMPTY_FILTER_PRESETS,
}: FilterCreatorProps<TData>): ReactElement | null {
  const [step, setStep] = useState<Step>('column');
  const [draft, setDraft] = useState<FilterDraft>({});

  const filterableColumns = useMemo(() => columns.filter(isColumnFilterable), [columns]);

  const resetToColumnSelection = useCallback(() => {
    setStep('column');
    setDraft({});
  }, []);

  const handleColumnSelect = useCallback((column: FilterableColumn<TData>) => {
    const columnId = getColumnIdentifier(column);
    if (!columnId) return;

    setDraft({
      columnId,
      columnLabel: getColumnLabel(column),
      dataType: getColumnDataType(column),
    });
    setStep('operator');
  }, []);

  const handleValueSubmit = useCallback(
    (value: unknown) => {
      if (!draft.columnId || !draft.operator || !draft.dataType) return;

      onFilterAdd(
        buildFilterRule(
          { columnId: draft.columnId, operator: draft.operator, dataType: draft.dataType },
          value
        )
      );
      resetToColumnSelection();
    },
    [draft.columnId, draft.operator, draft.dataType, onFilterAdd, resetToColumnSelection]
  );

  const handleOperatorSelect = useCallback(
    (operator: FilterOperator) => {
      setDraft((prev) => ({ ...prev, operator }));
      if (operator === 'isEmpty' || operator === 'isNotEmpty') {
        handleValueSubmit(null);
      } else {
        setStep('value');
      }
    },
    [handleValueSubmit]
  );

  const handlePresetSelect = useCallback(
    (preset: FilterPreset) => {
      for (const presetFilter of preset.filters) {
        onFilterAdd(buildPresetFilterRule(presetFilter));
      }
      resetToColumnSelection();
    },
    [onFilterAdd, resetToColumnSelection]
  );

  const handleBack = useCallback(() => {
    switch (step) {
      case 'value':
        setStep('operator');
        break;
      case 'operator':
        setStep('column');
        break;
      default:
        onCancel?.();
        break;
    }
  }, [step, onCancel]);

  const handleCancel = useCallback(() => {
    if (onCancel) {
      onCancel();
    } else {
      resetToColumnSelection();
    }
  }, [onCancel, resetToColumnSelection]);

  const columnLabel = draft.columnLabel ?? draft.columnId ?? '';

  switch (step) {
    case 'column':
      return (
        <>
          {filterPresets.length > 0 && (
            <>
              <PresetsList presets={filterPresets} onSelectPreset={handlePresetSelect} />
              <div className="my-1.5 border-t border-border" />
            </>
          )}
          <ColumnMenu columns={filterableColumns} onSelect={handleColumnSelect} />
        </>
      );
    case 'operator':
      if (!draft.dataType) return null;
      return (
        <OperatorMenu
          dataType={draft.dataType}
          columnLabel={columnLabel}
          onSelect={handleOperatorSelect}
          onBack={handleBack}
        />
      );
    case 'value':
      if (!draft.dataType || !draft.operator) return null;
      return (
        <ValueInput
          dataType={draft.dataType}
          operator={draft.operator}
          columnLabel={columnLabel}
          onSubmit={handleValueSubmit}
          onBack={handleBack}
          onCancel={handleCancel}
        />
      );
    default:
      return null;
  }
}) as <TData>(props: FilterCreatorProps<TData>) => ReactElement | null;
