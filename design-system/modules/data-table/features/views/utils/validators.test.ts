import { describe, expect, it } from 'vitest';
import type { View } from '../types';
import {
  hasUnsavedChanges,
  validateView,
  validateViewName,
  validateViewStructure,
} from './validators';

const baseView: View = {
  id: 'v1',
  name: 'My View',
  filters: [],
  columnVisibility: {},
  columnOrder: ['name', 'status'],
  sorting: [],
  pageSize: 10,
  createdAt: 1000,
  updatedAt: 1000,
};

// ── validateViewName ──────────────────────────────────────────────────────────

describe('validateViewName', () => {
  it('passes for a valid name', () => {
    expect(validateViewName('My View')).toEqual({ valid: true });
  });

  it('fails for an empty or whitespace-only name', () => {
    expect(validateViewName('')).toMatchObject({ valid: false });
    expect(validateViewName('   ')).toMatchObject({ valid: false });
  });

  it('fails for names shorter than 3 characters', () => {
    expect(validateViewName('AB')).toMatchObject({ valid: false });
  });

  it('passes for exactly 3 characters', () => {
    expect(validateViewName('ABC')).toEqual({ valid: true });
  });

  it('fails for names longer than 50 characters', () => {
    expect(validateViewName('A'.repeat(51))).toMatchObject({ valid: false });
  });

  it('passes for exactly 50 characters', () => {
    expect(validateViewName('A'.repeat(50))).toEqual({ valid: true });
  });
});

// ── validateViewStructure ─────────────────────────────────────────────────────

describe('validateViewStructure', () => {
  it('passes for a fully valid view', () => {
    expect(validateViewStructure(baseView)).toEqual({ valid: true });
  });

  it('fails when columnVisibility is missing or not an object', () => {
    expect(validateViewStructure({ ...baseView, columnVisibility: null as never })).toMatchObject({
      valid: false,
    });
    expect(
      validateViewStructure({ ...baseView, columnVisibility: 'invalid' as never })
    ).toMatchObject({ valid: false });
  });

  it('fails when columnOrder is not an array', () => {
    expect(validateViewStructure({ ...baseView, columnOrder: null as never })).toMatchObject({
      valid: false,
    });
  });

  it('fails when filters is not an array', () => {
    expect(validateViewStructure({ ...baseView, filters: null as never })).toMatchObject({
      valid: false,
    });
  });

  it('fails when sorting is not an array', () => {
    expect(validateViewStructure({ ...baseView, sorting: null as never })).toMatchObject({
      valid: false,
    });
  });

  it('fails when pageSize is zero or negative', () => {
    expect(validateViewStructure({ ...baseView, pageSize: 0 })).toMatchObject({ valid: false });
    expect(validateViewStructure({ ...baseView, pageSize: -5 })).toMatchObject({ valid: false });
  });

  it('fails for an invalid density value', () => {
    expect(validateViewStructure({ ...baseView, density: 'huge' as never })).toMatchObject({
      valid: false,
    });
  });

  it('passes for valid density values', () => {
    expect(validateViewStructure({ ...baseView, density: 'compact' })).toEqual({ valid: true });
    expect(validateViewStructure({ ...baseView, density: 'comfortable' })).toEqual({ valid: true });
    expect(validateViewStructure({ ...baseView, density: 'spacious' })).toEqual({ valid: true });
  });

  it('fails when columnPinning.left is not an array', () => {
    expect(
      validateViewStructure({ ...baseView, columnPinning: { left: 'name' as never } })
    ).toMatchObject({ valid: false });
  });

  it('fails when columnPinning.right is not an array', () => {
    expect(
      validateViewStructure({ ...baseView, columnPinning: { right: 'status' as never } })
    ).toMatchObject({ valid: false });
  });

  it('passes when columnPinning arrays are valid', () => {
    expect(validateViewStructure({ ...baseView, columnPinning: { left: ['name'] } })).toEqual({
      valid: true,
    });
  });
});

// ── validateView ──────────────────────────────────────────────────────────────

describe('validateView', () => {
  it('passes for a valid view', () => {
    expect(validateView(baseView)).toEqual({ valid: true });
  });

  it('fails when name is invalid (short-circuits to name error)', () => {
    expect(validateView({ ...baseView, name: 'AB' })).toMatchObject({ valid: false });
  });

  it('fails when structure is invalid (after name passes)', () => {
    expect(validateView({ ...baseView, pageSize: 0 })).toMatchObject({ valid: false });
  });
});

// ── hasUnsavedChanges ─────────────────────────────────────────────────────────

describe('hasUnsavedChanges', () => {
  it('returns false when nothing has changed', () => {
    expect(hasUnsavedChanges(baseView, baseView)).toBe(false);
  });

  it('detects changed filters', () => {
    const updated = {
      ...baseView,
      filters: [
        {
          id: 'f1',
          columnId: 'status',
          operator: 'equals' as const,
          value: 'active',
          dataType: 'enum' as const,
        },
      ],
    };
    expect(hasUnsavedChanges(baseView, updated)).toBe(true);
  });

  it('detects changed columnVisibility', () => {
    expect(hasUnsavedChanges(baseView, { ...baseView, columnVisibility: { name: false } })).toBe(
      true
    );
  });

  it('detects changed columnOrder', () => {
    expect(hasUnsavedChanges(baseView, { ...baseView, columnOrder: ['status', 'name'] })).toBe(
      true
    );
  });

  it('detects changed pageSize', () => {
    expect(hasUnsavedChanges(baseView, { ...baseView, pageSize: 25 })).toBe(true);
  });

  it('detects changed sorting', () => {
    expect(
      hasUnsavedChanges(baseView, { ...baseView, sorting: [{ id: 'name', desc: false }] })
    ).toBe(true);
  });

  it('detects changed searchTerm', () => {
    expect(hasUnsavedChanges(baseView, { ...baseView, searchTerm: 'alice' })).toBe(true);
  });

  it('detects changed density', () => {
    expect(hasUnsavedChanges(baseView, { ...baseView, density: 'compact' })).toBe(true);
  });
});
