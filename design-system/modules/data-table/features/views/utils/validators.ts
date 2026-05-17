/**
 * Data Tables Validation Logic
 *
 * Pure business rules for validating views and filters
 */

import type { TableDensity, View, ViewCreateData } from '../types';

interface ValidationResult {
  valid: boolean;
  error?: string;
  warnings?: string[];
}

const VALID_DENSITIES: ReadonlySet<TableDensity> = new Set(['compact', 'comfortable', 'spacious']);

function areJsonEqual(left: unknown, right: unknown): boolean {
  if (left === right) {
    return true;
  }
  return JSON.stringify(left) === JSON.stringify(right);
}

function hasFieldChanged(left: unknown, right: unknown): boolean {
  return !areJsonEqual(left, right);
}

// VIEW VALIDATION

export function validateViewName(name: string): ValidationResult {
  if (!name || name.trim().length === 0) {
    return { valid: false, error: 'View name is required' };
  }

  if (name.length < 3) {
    return { valid: false, error: 'View name must be at least 3 characters' };
  }

  if (name.length > 50) {
    return { valid: false, error: 'View name must be less than 50 characters' };
  }

  return { valid: true };
}

export function validateViewStructure(view: View | ViewCreateData): ValidationResult {
  // Validate required fields
  if (!view.columnVisibility || typeof view.columnVisibility !== 'object') {
    return { valid: false, error: 'Column visibility is required' };
  }

  if (!Array.isArray(view.columnOrder)) {
    return { valid: false, error: 'Column order must be an array' };
  }

  if (!Array.isArray(view.filters)) {
    return { valid: false, error: 'Filters must be an array' };
  }

  if (!Array.isArray(view.sorting)) {
    return { valid: false, error: 'Sorting state must be an array' };
  }

  if (typeof view.pageSize !== 'number' || view.pageSize < 1) {
    return { valid: false, error: 'Page size must be a positive number' };
  }

  // Validate density if provided
  if (view.density && !VALID_DENSITIES.has(view.density)) {
    return { valid: false, error: 'Invalid density value' };
  }

  // Validate column pinning if provided
  if (view.columnPinning) {
    if (view.columnPinning.left && !Array.isArray(view.columnPinning.left)) {
      return { valid: false, error: 'Left pinned columns must be an array' };
    }
    if (view.columnPinning.right && !Array.isArray(view.columnPinning.right)) {
      return { valid: false, error: 'Right pinned columns must be an array' };
    }
  }

  return { valid: true };
}

export function validateView(view: View | ViewCreateData): ValidationResult {
  // Validate name
  const nameValidation = validateViewName(view.name);
  if (!nameValidation.valid) {
    return nameValidation;
  }

  // Validate structure
  const structureValidation = validateViewStructure(view);
  if (!structureValidation.valid) {
    return structureValidation;
  }

  return { valid: true };
}

/**
 * Check if view has unsaved changes
 * Compares all view state fields
 */
export function hasUnsavedChanges(original: View, current: Partial<View>): boolean {
  if (hasFieldChanged(original.filters, current.filters)) return true;
  if (hasFieldChanged(original.columnVisibility, current.columnVisibility)) return true;
  if (hasFieldChanged(original.columnOrder, current.columnOrder)) return true;
  if (hasFieldChanged(original.columnWidths, current.columnWidths)) return true;
  if (hasFieldChanged(original.columnPinning, current.columnPinning)) return true;
  if (hasFieldChanged(original.sorting, current.sorting)) return true;
  if (original.pageSize !== current.pageSize) return true;
  if (original.density !== current.density) return true;
  if (original.searchTerm !== current.searchTerm) return true;
  return false;
}
