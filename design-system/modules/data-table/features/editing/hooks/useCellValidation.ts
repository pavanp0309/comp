import type { Cell } from '@tanstack/react-table';
import { useCallback, useMemo, useState } from 'react';
import { normalizeValidationRules } from '@/utils/validation';
import type { EditableColumnMeta, ValidationRuleInput, ZodLikeSchema } from '../types';

function isZodLikeRule(rule: unknown): rule is ZodLikeSchema {
  return Boolean(rule && typeof rule === 'object' && 'safeParse' in rule);
}

export function useCellValidation<TData>(cell: Cell<TData, unknown>) {
  const [error, setError] = useState<string | null>(null);

  const editorConfig = cell.column.columnDef.meta as EditableColumnMeta<TData, unknown> | undefined;
  const validationRules = useMemo(
    () => normalizeValidationRules(editorConfig?.editor?.validation as ValidationRuleInput),
    [editorConfig?.editor?.validation]
  );

  /**
   * Validate a value against all rules
   * Returns true if valid, false if invalid
   */
  const validate = useCallback(
    (value: unknown): boolean => {
      if (error !== null) setError(null);

      for (const rule of validationRules) {
        if (typeof rule === 'function') {
          const errorMsg = rule(value);
          if (errorMsg) {
            setError(errorMsg);
            return false;
          }
          continue;
        }

        if (isZodLikeRule(rule)) {
          const result = rule.safeParse(value);
          if (!result.success) {
            const message = result.error?.issues?.[0]?.message ?? 'Invalid value';
            setError(message);
            return false;
          }
        }
      }

      return true;
    },
    [validationRules, error]
  );

  // Clear validation error
  const clearError = useCallback(() => {
    if (error !== null) setError(null);
  }, [error]);

  const hasValidation = validationRules.length > 0;

  return {
    validate,
    error,
    setError,
    clearError,
    hasValidation,
  };
}
