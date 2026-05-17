import type { StepperProps, StepperContext as TStepperContext } from './Stepper.types';
import { BackButton, NextButton, PauseResumeButton, StepperActions } from './StepperActions';
import { StepperContent } from './StepperContent';
import { StepperContext } from './StepperContext';
import { StepperHeader } from './StepperHeader';
import { useStepper } from './useStepper';

export function Stepper<TData>({
  children,
  className = '',
  nextText = 'Continue',
  finishText = 'Finish',
  labelPosition = 'below',
  backText = 'Back',
  buttonLayout = 'end',
  buttonGap = 'gap-5',
  startingStepIndex = 0,
  headerClassName = 'p-6',
  contentClassName = 'p-8 flex-grow',
  actionsClassName = '',
  ...props
}: StepperProps<TData>) {
  const ctx = useStepper({ ...props, labelPosition, startingStepIndex });

  const isPauseable = !!(ctx.currentStep?.onPause || ctx.currentStep?.onResume);

  return (
    <StepperContext.Provider value={ctx as unknown as TStepperContext}>
      {children ? (
        children
      ) : (
        <div className={`flex flex-col ${className}`}>
          <div className={headerClassName}>
            <StepperHeader />
          </div>

          <div className={contentClassName}>
            <StepperContent />
          </div>

          <StepperActions layout={buttonLayout} gap={buttonGap} className={actionsClassName}>
            {/* Left/Center Group */}
            <div className="flex items-center gap-3">
              <Stepper.BackBtn label={backText} />
              {isPauseable && <Stepper.PauseBtn />}
            </div>

            {/* Right Group */}
            <div className="flex items-center">
              <Stepper.NextBtn nextText={nextText} finishText={finishText} />
            </div>
          </StepperActions>
        </div>
      )}
    </StepperContext.Provider>
  );
}

Stepper.Header = StepperHeader;
Stepper.Content = StepperContent;
Stepper.Actions = StepperActions;
Stepper.NextBtn = NextButton;
Stepper.BackBtn = BackButton;
Stepper.PauseBtn = PauseResumeButton;
