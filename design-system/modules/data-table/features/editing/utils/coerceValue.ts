import type { EditorType } from '../types';

/**
 * Coerces a string input value from an editor back into its expected data type.
 * Handles numbers, dates, and string cleanup.
 *
 * @param stringValue The raw string from the input element
 * @param editorType The type of editor that produced the value
 * @returns The coerced value (number, string, or null)
 */
export function coerceValue(stringValue: string, editorType: EditorType): unknown {
  if (!stringValue && stringValue !== '0') return null;

  switch (editorType) {
    case 'number': {
      const num = Number.parseFloat(stringValue);
      return Number.isNaN(num) ? null : num;
    }

    case 'date':
    case 'datetime-local':
      // Return raw string or ISO-like string for dates
      return stringValue || null;

    case 'email':
    case 'url':
    case 'tel':
    case 'text':
    case 'textarea':
      return stringValue.trim();

    case 'select':
      return stringValue;

    default:
      return stringValue;
  }
}
