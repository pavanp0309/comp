/**
 * OperatorMenu Component
 *
 * Step 2: Select filter operator based on column data type
 */

import { ChevronLeft } from 'lucide-react';
import type { MouseEvent, ReactElement } from 'react';
import { useCallback } from 'react';
import type { FilterDataType, FilterOperator } from '@/modules/data-table/features/filters/types';
import {
  getOperatorLabel,
  getOperatorsForDataType,
} from '@/modules/data-table/features/filters/utils';

const BACK_BUTTON_CLASS =
  'p-1 rounded hover:bg-accent focus:outline-none focus:ring-2 focus:ring-primary-200';
const OPERATOR_ITEM_CLASS =
  'w-full px-3 py-2 text-left text-sm hover:bg-accent hover:text-default focus:outline-none focus:bg-accent focus:text-default transition-colors rounded-sm flex items-center gap-2';
const OPERATOR_DATASET_KEY = 'operator';

export interface OperatorMenuProps {
  dataType: FilterDataType;
  columnLabel: string;
  onSelect: (operator: FilterOperator) => void;
  onBack: () => void;
}

export function OperatorMenu({
  dataType,
  columnLabel,
  onSelect,
  onBack,
}: OperatorMenuProps): ReactElement {
  const operators = getOperatorsForDataType(dataType);
  const subtitle = 'Choose condition';
  const handleOperatorClick = useCallback(
    (event: MouseEvent<HTMLButtonElement>) => {
      const operator = event.currentTarget.dataset[OPERATOR_DATASET_KEY] as
        | FilterOperator
        | undefined;
      if (operator) {
        onSelect(operator);
      }
    },
    [onSelect]
  );

  return (
    <div className="flex flex-col">
      <div className="px-2 py-1.5 border-b border-border flex items-center gap-2">
        <button type="button" onClick={onBack} className={BACK_BUTTON_CLASS} aria-label="Go back">
          <ChevronLeft className="h-4 w-4" />
        </button>
        <div className="flex-1">
          <h3 className="text-sm font-semibold text-default">{columnLabel}</h3>
          <p className="text-xs text-subtle">{subtitle}</p>
        </div>
      </div>

      <div className="py-1">
        {operators.map((operator) => {
          const label = getOperatorLabel(operator);

          return (
            <button
              key={operator}
              type="button"
              data-operator={operator}
              onClick={handleOperatorClick}
              className={OPERATOR_ITEM_CLASS}
            >
              <span className="flex-1">{label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
