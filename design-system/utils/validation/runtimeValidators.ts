type RuntimeValidatorFunction = (value: unknown) => string | null;

// Performance: Hoist regex to avoid recompilation on every validator call
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function toNumber(value: unknown): number {
  return typeof value === 'string' ? Number.parseFloat(value) : (value as number);
}

/**
 * Runtime validation rules that execute in the client.
 * Performance optimizations: regex hoisting, Set for O(1) lookups, cached error messages
 */
export const runtimeValidators = {
  required:
    (message = 'This field is required'): RuntimeValidatorFunction =>
    (value) => {
      if (value === null || value === undefined) return message;
      if (typeof value === 'string' && value.trim() === '') return message;
      if (Array.isArray(value) && value.length === 0) return message;
      return null;
    },

  min: (min: number, message?: string): RuntimeValidatorFunction => {
    const errorMsg = message ?? `Must be at least ${min}`;
    return (value) => {
      if (typeof value === 'number' && value < min) return errorMsg;
      if (typeof value === 'string' && value.length < min) return errorMsg;
      return null;
    };
  },

  max: (max: number, message?: string): RuntimeValidatorFunction => {
    const errorMsg = message ?? `Must be at most ${max}`;
    return (value) => {
      if (typeof value === 'number' && value > max) return errorMsg;
      if (typeof value === 'string' && value.length > max) return errorMsg;
      return null;
    };
  },

  email:
    (message = 'Invalid email address'): RuntimeValidatorFunction =>
    (value) => {
      if (!value) return null;
      const isValid = EMAIL_REGEX.test(String(value));
      return isValid ? null : message;
    },

  url:
    (message = 'Invalid URL'): RuntimeValidatorFunction =>
    (value) => {
      if (!value) return null;
      try {
        new URL(String(value));
        return null;
      } catch {
        return message;
      }
    },

  pattern:
    (regex: RegExp, message = 'Invalid format'): RuntimeValidatorFunction =>
    (value) => {
      if (!value) return null;
      return regex.test(String(value)) ? null : message;
    },

  oneOf: (values: unknown[], message?: string): RuntimeValidatorFunction => {
    const valueSet = new Set(values);
    const errorMsg = message ?? `Must be one of: ${values.join(', ')}`;
    return (value) => {
      return valueSet.has(value) ? null : errorMsg;
    };
  },

  integer:
    (message = 'Must be a whole number'): RuntimeValidatorFunction =>
    (value) => {
      return Number.isInteger(value) ? null : message;
    },

  positive:
    (message = 'Must be positive'): RuntimeValidatorFunction =>
    (value) => {
      const num = toNumber(value);
      return typeof num === 'number' && num > 0 ? null : message;
    },

  range: (min: number, max: number, message?: string): RuntimeValidatorFunction => {
    const errorMsg = message ?? `Must be between ${min} and ${max}`;
    return (value) => {
      const num = toNumber(value);
      return typeof num === 'number' && num >= min && num <= max ? null : errorMsg;
    };
  },

  isNumber:
    (message = 'Must be a valid number'): RuntimeValidatorFunction =>
    (value) => {
      if (value === null || value === undefined || value === '') return null;
      const num = toNumber(value);
      return Number.isNaN(num) ? message : null;
    },
};
