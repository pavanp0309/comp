import type { StepperContentProps, StepperContext as TStepperContext } from './Stepper.types';
import { useStepperContext } from './StepperContext';

export function StepperContent({ children }: StepperContentProps) {
  const ctx = useStepperContext<TStepperContext>();
  const { error, isSubmitted, errorComponent, successComponent, data, currentStep } = ctx;

  // 1. Handle Render Prop Pattern (This allows your App.tsx logic to work!)
  if (typeof children === 'function') {
    return <>{children(ctx)}</>;
  }

  // 2. Fallbacks for Error/Success
  if (error) {
    return typeof errorComponent === 'function'
      ? errorComponent(error as unknown as Error)
      : errorComponent;
  }
  if (isSubmitted) {
    return typeof successComponent === 'function' ? successComponent(data) : successComponent;
  }

  if (!currentStep) return null;

  // 3. Fallback to standard step component
  return (
    <div className="stepper-step-container">
      {currentStep.renderContent ? currentStep.renderContent(ctx) : currentStep.component}
    </div>
  );
}
