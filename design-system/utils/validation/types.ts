/**
 * Shared validation types for transport-safe validation across the design system.
 */

/**
 * Zod-like schema interface (structural typing).
 * Allows passing schema-like objects without hard dependency coupling.
 */
export interface ZodLikeSchema {
  safeParse: (
    value: unknown
  ) =>
    | { success: true; data: unknown }
    | { success: false; error?: { issues?: Array<{ message: string }> } };
}

/**
 * Serializable validation descriptors for server-to-client transport.
 */
export type SerializableValidationRule =
  | { kind: 'required'; message?: string }
  | { kind: 'min'; value: number; message?: string }
  | { kind: 'max'; value: number; message?: string }
  | { kind: 'email'; message?: string }
  | { kind: 'url'; message?: string }
  | { kind: 'pattern'; value: string; flags?: string; message?: string }
  | { kind: 'oneOf'; value: unknown[]; message?: string }
  | { kind: 'integer'; message?: string }
  | { kind: 'positive'; message?: string }
  | { kind: 'range'; min: number; max: number; message?: string }
  | { kind: 'isNumber'; message?: string };

/**
 * Input shape accepted by normalization.
 */
export type ValidationRuleItem = SerializableValidationRule | ZodLikeSchema;

/**
 * Validation input accepted by component configs.
 * Supports a single rule or a flat array of rules.
 */
export type ValidationRuleInput = ValidationRuleItem | ValidationRuleItem[];
