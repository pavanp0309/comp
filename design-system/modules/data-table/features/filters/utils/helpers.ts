/**
 * Filter Helper Utilities
 *
 * Pure utility functions for filter operations
 */

import type { FilterDataType, FilterOperator, FilterRule } from '../types';

const REQUIRED_COLUMN_ERROR = 'Column is required';
const REQUIRED_OPERATOR_ERROR = 'Operator is required';
const REQUIRED_VALUE_ERROR = 'Value is required';
const ARRAY_VALUE_ERROR = 'Value must be an array for this operator';

function isValueOptionalOperator(operator: FilterOperator): boolean {
  return operator === 'isEmpty' || operator === 'isNotEmpty';
}

function isListOperator(operator: FilterOperator): boolean {
  return operator === 'in' || operator === 'notIn';
}

const OPERATOR_LABELS: Record<FilterOperator, string> = {
  equals: 'equals',
  notEquals: 'not equals',
  contains: 'contains',
  notContains: 'does not contain',
  startsWith: 'starts with',
  endsWith: 'ends with',
  greaterThan: 'greater than',
  lessThan: 'less than',
  greaterThanOrEqual: 'greater than or equal',
  lessThanOrEqual: 'less than or equal',
  between: 'between',
  in: 'is one of',
  notIn: 'is not one of',
  isEmpty: 'is empty',
  isNotEmpty: 'is not empty',
};

const OPERATORS_BY_DATATYPE: Record<FilterDataType, FilterOperator[]> = {
  string: [
    'equals',
    'notEquals',
    'contains',
    'notContains',
    'startsWith',
    'endsWith',
    'in',
    'notIn',
    'isEmpty',
    'isNotEmpty',
  ],
  number: [
    'equals',
    'notEquals',
    'greaterThan',
    'lessThan',
    'greaterThanOrEqual',
    'lessThanOrEqual',
    'between',
    'in',
    'notIn',
    'isEmpty',
    'isNotEmpty',
  ],
  date: [
    'equals',
    'notEquals',
    'greaterThan',
    'lessThan',
    'greaterThanOrEqual',
    'lessThanOrEqual',
    'between',
    'isEmpty',
    'isNotEmpty',
  ],
  boolean: ['equals', 'notEquals'],
  enum: ['equals', 'notEquals', 'in', 'notIn'],
};

/**
 * Format filter value for display
 */
export function formatFilterValue(value: unknown, dataType: FilterDataType): string {
  if (value === null || value === undefined) return '';

  switch (dataType) {
    case 'date':
      if (value instanceof Date) {
        return value.toLocaleDateString();
      }
      if (typeof value === 'string' || typeof value === 'number') {
        return new Date(value).toLocaleDateString();
      }
      return String(value);

    case 'number':
      if (typeof value === 'number') {
        return value.toLocaleString();
      }
      return String(value);

    case 'boolean':
      return value ? 'Yes' : 'No';

    case 'enum':
      if (Array.isArray(value)) {
        return value.join(', ');
      }
      return String(value);

    default:
      return String(value);
  }
}

/**
 * Get human-readable operator label
 */
export function getOperatorLabel(operator: FilterOperator): string {
  return OPERATOR_LABELS[operator] ?? operator;
}

/**
 * Get available operators for a data type
 */
export function getOperatorsForDataType(dataType: FilterDataType): FilterOperator[] {
  return OPERATORS_BY_DATATYPE[dataType] ?? OPERATORS_BY_DATATYPE.string;
}

/**
 * Get filter description for display
 */
export function getFilterDescription(filter: FilterRule, columnLabel: string): string {
  const operatorLabel = getOperatorLabel(filter.operator);

  if (filter.operator === 'isEmpty' || filter.operator === 'isNotEmpty') {
    return `${columnLabel} ${operatorLabel}`;
  }

  const valueStr = formatFilterValue(filter.value, filter.dataType);
  return `${columnLabel} ${operatorLabel} ${valueStr}`;
}

/**
 * Validate filter rule
 */
export function validateFilterRule(filter: FilterRule): { valid: boolean; error?: string } {
  if (!filter.columnId) {
    return { valid: false, error: REQUIRED_COLUMN_ERROR };
  }

  if (!filter.operator) {
    return { valid: false, error: REQUIRED_OPERATOR_ERROR };
  }

  // isEmpty and isNotEmpty don't need a value
  if (isValueOptionalOperator(filter.operator)) {
    return { valid: true };
  }

  // Check if value is required but missing
  if (filter.value === null || filter.value === undefined || filter.value === '') {
    return { valid: false, error: REQUIRED_VALUE_ERROR };
  }

  // For 'in' and 'notIn' operators, value must be an array
  if (isListOperator(filter.operator) && !Array.isArray(filter.value)) {
    return { valid: false, error: ARRAY_VALUE_ERROR };
  }

  return { valid: true };
}
