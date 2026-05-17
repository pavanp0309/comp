import type { Breakpoint } from '@/components/layout/types';

export type ValidationMode = 'onSubmit' | 'onBlur' | 'onChange';
export type FormDirection = 'vertical' | 'horizontal';
export type FormDensity = 'comfortable' | 'compact';
export type FormGap = 'sm' | 'md' | 'lg';
export type FormResponsiveBreakpoint = Breakpoint | 'initial';
export type FormResponsiveColumns = number | Partial<Record<FormResponsiveBreakpoint, number>>;

export interface FormLayoutConfig {
  formDirection?: FormDirection;
  columns?: FormResponsiveColumns;
  density?: FormDensity;
  rowGap?: FormGap;
  colGap?: FormGap;
}

export interface FormSectionSchema {
  id: string;
  title?: string;
  description?: string;
  columns?: FormResponsiveColumns;
  density?: FormDensity;
  rowGap?: FormGap;
  colGap?: FormGap;
}
