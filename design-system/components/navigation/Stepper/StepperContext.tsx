import { createContext, useContext } from 'react';
import type { StepperContext as TStepperContext } from './Stepper.types';

export const StepperContext = createContext<TStepperContext | null>(null);

export function useStepperContext<T = TStepperContext>() {
  const ctx = useContext(StepperContext);
  if (!ctx) throw new Error('Stepper components must be used inside <Stepper>');
  return ctx as T;
}
