import { describe, expect, it } from 'vitest';
import type { FilterRule } from '../types';
import {
  formatFilterValue,
  getFilterDescription,
  getOperatorLabel,
  getOperatorsForDataType,
  validateFilterRule,
} from './helpers';

const rule = (overrides: Partial<FilterRule> = {}): FilterRule => ({
  id: 'f1',
  columnId: 'status',
  operator: 'equals',
  value: 'active',
  dataType: 'enum',
  ...overrides,
});

describe('formatFilterValue', () => {
  it('returns empty string for null / undefined', () => {
    expect(formatFilterValue(null, 'string')).toBe('');
    expect(formatFilterValue(undefined, 'string')).toBe('');
  });

  it('formats booleans as Yes / No', () => {
    expect(formatFilterValue(true, 'boolean')).toBe('Yes');
    expect(formatFilterValue(false, 'boolean')).toBe('No');
  });

  it('formats numbers with locale separator', () => {
    expect(formatFilterValue(1000, 'number')).toBe('1,000');
    expect(formatFilterValue(42, 'number')).toBe('42');
  });

  it('formats enum arrays as comma-separated string', () => {
    expect(formatFilterValue(['a', 'b', 'c'], 'enum')).toBe('a, b, c');
  });

  it('formats a single enum value as string', () => {
    expect(formatFilterValue('active', 'enum')).toBe('active');
  });

  it('formats string values as-is', () => {
    expect(formatFilterValue('hello', 'string')).toBe('hello');
  });
});

describe('getOperatorLabel', () => {
  it('returns human-readable labels for known operators', () => {
    expect(getOperatorLabel('equals')).toBe('equals');
    expect(getOperatorLabel('notEquals')).toBe('not equals');
    expect(getOperatorLabel('greaterThan')).toBe('greater than');
    expect(getOperatorLabel('lessThanOrEqual')).toBe('less than or equal');
    expect(getOperatorLabel('isEmpty')).toBe('is empty');
    expect(getOperatorLabel('isNotEmpty')).toBe('is not empty');
    expect(getOperatorLabel('in')).toBe('is one of');
    expect(getOperatorLabel('notIn')).toBe('is not one of');
  });
});

describe('getOperatorsForDataType', () => {
  it('string includes text-specific operators', () => {
    const ops = getOperatorsForDataType('string');
    expect(ops).toContain('contains');
    expect(ops).toContain('startsWith');
    expect(ops).toContain('endsWith');
  });

  it('number includes relational operators but not string-only ones', () => {
    const ops = getOperatorsForDataType('number');
    expect(ops).toContain('greaterThan');
    expect(ops).toContain('between');
    expect(ops).not.toContain('contains');
    expect(ops).not.toContain('startsWith');
  });

  it('boolean only has equals / notEquals', () => {
    expect(getOperatorsForDataType('boolean')).toEqual(['equals', 'notEquals']);
  });

  it('falls back to string operators for unknown type', () => {
    expect(getOperatorsForDataType('unknown' as never)).toEqual(getOperatorsForDataType('string'));
  });
});

describe('getFilterDescription', () => {
  it('omits value for isEmpty / isNotEmpty', () => {
    expect(getFilterDescription(rule({ operator: 'isEmpty', value: undefined }), 'Status')).toBe(
      'Status is empty'
    );
    expect(getFilterDescription(rule({ operator: 'isNotEmpty', value: undefined }), 'Status')).toBe(
      'Status is not empty'
    );
  });

  it('includes operator label and value', () => {
    expect(getFilterDescription(rule({ operator: 'equals', value: 'active' }), 'Status')).toBe(
      'Status equals active'
    );
    expect(
      getFilterDescription(rule({ operator: 'contains', value: 'ali', dataType: 'string' }), 'Name')
    ).toBe('Name contains ali');
  });
});

describe('validateFilterRule', () => {
  it('passes for a fully valid rule', () => {
    expect(validateFilterRule(rule())).toEqual({ valid: true });
  });

  it('fails when columnId is empty', () => {
    expect(validateFilterRule(rule({ columnId: '' }))).toMatchObject({
      valid: false,
      error: expect.any(String),
    });
  });

  it('fails when operator is empty', () => {
    expect(validateFilterRule(rule({ operator: '' as never }))).toMatchObject({ valid: false });
  });

  it('fails when value is missing for a value-required operator', () => {
    expect(validateFilterRule(rule({ value: '' }))).toMatchObject({ valid: false });
    expect(validateFilterRule(rule({ value: null }))).toMatchObject({ valid: false });
    expect(validateFilterRule(rule({ value: undefined }))).toMatchObject({ valid: false });
  });

  it('passes isEmpty / isNotEmpty without a value', () => {
    expect(validateFilterRule(rule({ operator: 'isEmpty', value: undefined }))).toEqual({
      valid: true,
    });
    expect(validateFilterRule(rule({ operator: 'isNotEmpty', value: undefined }))).toEqual({
      valid: true,
    });
  });

  it('fails when in/notIn value is not an array', () => {
    expect(validateFilterRule(rule({ operator: 'in', value: 'active' }))).toMatchObject({
      valid: false,
    });
    expect(validateFilterRule(rule({ operator: 'notIn', value: 'active' }))).toMatchObject({
      valid: false,
    });
  });

  it('passes when in/notIn value is a non-empty array', () => {
    expect(validateFilterRule(rule({ operator: 'in', value: ['active', 'pending'] }))).toEqual({
      valid: true,
    });
    expect(validateFilterRule(rule({ operator: 'notIn', value: ['inactive'] }))).toEqual({
      valid: true,
    });
  });
});
