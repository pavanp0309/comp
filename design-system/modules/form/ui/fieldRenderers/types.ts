import type { ReactNode } from 'react';
import type { FormFieldSchema } from '@/modules/form/model/types';

export interface FieldRendererProps {
  field: FormFieldSchema;
  label: ReactNode;
  inputId: string;
  describedBy?: string;
  value: unknown;
  hasError: boolean;
  errorMessage?: string;
  onValueChange: (value: unknown) => void;
  onBlur?: () => void;
}
