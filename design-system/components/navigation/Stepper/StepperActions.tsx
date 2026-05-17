import type { StepperActionsProps, StepperContext as TStepperContext } from './Stepper.types';
import { useStepperContext } from './StepperContext';

export function StepperActions({
  children,
  className = '',
  layout = 'end',
  gap = 'gap-5',
}: StepperActionsProps & {
  className?: string;
  layout?: 'start' | 'end' | 'between';
  gap?: string;
}) {
  const ctx = useStepperContext<TStepperContext>();
  const { isSubmitted } = ctx;

  if (isSubmitted) return null;

  if (typeof children === 'function') {
    return <div className={className}>{children(ctx)}</div>;
  }

  const layoutMapping = {
    start: 'justify-start',
    end: 'justify-end',
    between: 'justify-between',
  };

  return (
    <div className={`p-8 ${className}`}>
      <div className={`flex items-center w-full ${layoutMapping[layout]} ${gap}`}>{children}</div>
    </div>
  );
}

export function PauseResumeButton() {
  const { isPaused, togglePause, isLoading, currentStep } = useStepperContext<TStepperContext>();

  // Only show this button if the step config has pause/resume logic
  const isPauseable = !!(currentStep?.onPause || currentStep?.onResume);
  if (!isPauseable) return null;

  return (
    <button
      type="button"
      onClick={togglePause}
      disabled={isLoading}
      className={`px-6 py-3 rounded-2xl font-black transition-all flex items-center gap-2 shadow-md ${
        isPaused
          ? 'bg-warning-500 text-card hover:bg-warning-600'
          : 'bg-info-50 text-info-600 hover:bg-info-100'
      }`}
    >
      {isLoading && (
        <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
      )}
      {isPaused ? currentStep.resumeLabel || 'Resume' : 'Pause to Verify'}
    </button>
  );
}

export function NextButton({ nextText = 'Continue', finishText = 'Finish' }) {
  const { next, isLoading, steps, currentStepIndex, isPaused } =
    useStepperContext<TStepperContext>();

  const isLast = currentStepIndex === steps.length - 1;

  return (
    <button
      type="button"
      onClick={next}
      disabled={isLoading || isPaused}
      className="px-10 py-3 rounded-2xl font-black bg-info-600 text-card hover:bg-info-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all active:scale-95 flex items-center justify-center min-w-[140px]"
    >
      {isLoading ? (
        <span className="flex items-center gap-2">
          <div className="w-4 h-4 border-2 border-card border-t-transparent rounded-full animate-spin" />
          Processing...
        </span>
      ) : isLast ? (
        finishText
      ) : (
        nextText
      )}
    </button>
  );
}

export function BackButton({ label = 'Back' }) {
  const { back, currentStepIndex, isPaused } = useStepperContext<TStepperContext>();

  const isHidden = currentStepIndex === 0;

  return (
    <button
      type="button"
      onClick={back}
      disabled={isPaused || isHidden}
      className={`px-6 py-3 font-bold transition-colors ${
        isHidden ? 'invisible' : 'text-dim hover:text-default'
      }`}
    >
      {label}
    </button>
  );
}
