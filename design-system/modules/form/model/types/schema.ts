import type { FormActionsConfig } from './actions';
import type { FormFeedbackConfig } from './feedback';
import type { FormFieldSchema } from './field';
import type { FormLayoutConfig, FormSectionSchema, ValidationMode } from './layout';

export type { FormActionsAlign, FormActionsConfig } from './actions';
export type { FormFeedbackConfig } from './feedback';
export type {
  FormCondition,
  FormFieldSchema,
  FormFieldType,
  FormFieldUiConfig,
  FormSelectOption,
} from './field';
export type {
  FormDensity,
  FormDirection,
  FormGap,
  FormLayoutConfig,
  FormResponsiveBreakpoint,
  FormResponsiveColumns,
  FormSectionSchema,
  ValidationMode,
} from './layout';

export interface FormSchema {
  id: string;
  title?: string;
  description?: string;
  validationMode?: ValidationMode;
  layout?: FormLayoutConfig;
  actions?: FormActionsConfig;
  feedback?: FormFeedbackConfig;
  sections?: FormSectionSchema[];
  fields: FormFieldSchema[];
}

type StrictFormSchema<TSchema extends FormSchema> = {
  [Key in keyof TSchema]: Key extends keyof FormSchema
    ? TSchema[Key]
    : 'Unknown FormSchema property';
};

export function defineFormSchema<const TSchema extends FormSchema>(
  schema: StrictFormSchema<TSchema>
): TSchema {
  return schema as TSchema;
}
