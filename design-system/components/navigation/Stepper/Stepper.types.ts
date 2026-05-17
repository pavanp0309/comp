import type { ReactNode } from 'react';

export type StepId = string;
export type StepStatus = 'idle' | 'active' | 'completed' | 'error' | 'disabled';

/** * Step Configuration
 * TData allows for type-safe data handling per step
 */
export interface StepConfig<TData = unknown> {
  id: StepId;
  label: string;
  component?: ReactNode;
  renderContent?: (ctx: StepperContext<TData>) => ReactNode;

  // Pause configurations
  resumeLabel?: string;
  resumeComponent?: ReactNode | ((ctx: StepperContext<TData>) => ReactNode);

  // Lifecycle Hooks
  validate?: (ctx: StepperContext<TData>) => boolean | Promise<boolean>;
  onPause?: (ctx: StepperContext<TData>) => void | Promise<void>;
  onResume?: (ctx: StepperContext<TData>) => void | Promise<void>;
  onExit?: (ctx: StepperContext<TData>) => void | Promise<void>;
  onCancel?: (ctx: StepperContext<TData>) => void | Promise<void>;

  // Visibility & State
  isHidden?: boolean | ((ctx: StepperContext<TData>) => boolean);
  isOptional?: boolean;
}

/** * Stepper Context
 * The state shared across all sub-components
 */
export interface StepperContext<TData = unknown> {
  steps: StepConfig<TData>[];
  currentStepIndex: number;
  currentStep: StepConfig<TData>;
  statusMap: Record<StepId, StepStatus>;
  data: Record<StepId, TData>;
  labelPosition: 'below' | 'beside';

  isSubmitted: boolean;
  isPaused: boolean;
  isLoading: boolean;
  canBack: boolean;

  // Actions
  next: () => Promise<void>;
  back: () => Promise<void>;
  reset: () => void;
  goTo: (index: number) => Promise<void>;
  togglePause: () => Promise<void>;

  // Data Helpers
  setStepData: (stepId: StepId, data: TData) => void;
  getStepData: (stepId: StepId) => TData | undefined;
  setStatus: (id: StepId, status: StepStatus) => void;

  error: Error | string | null;
  successComponent?: ReactNode | ((data: Record<StepId, TData>) => ReactNode);
  errorComponent?: ReactNode | ((error: Error) => ReactNode);
}

/** * Hook & Component Props
 */
export interface UseStepperProps<TData = unknown> {
  steps: StepConfig<TData>[];
  initialStep?: number;
  initialData?: Record<StepId, TData>;
  currentStep?: number;
  onStepChange?: (index: number) => void;
  startingStepIndex?: number;
  onSubmit?: (data: Record<StepId, TData>, ctx: StepperContext<TData>) => Promise<void>;
  successComponent?: ReactNode | ((data: Record<StepId, TData>) => ReactNode);
  errorComponent?: ReactNode | ((error: Error) => ReactNode);
}

export type StepperProps<TData = unknown> = UseStepperProps<TData> & {
  children?: ReactNode;
  nextText?: string;
  finishText?: string;
  backText?: string;
  className?: string;
  labelPosition?: 'below' | 'beside';
  buttonLayout?: 'start' | 'end' | 'between';
  buttonGap?: string;
  headerClassName?: string;
  contentClassName?: string;
  actionsClassName?: string;
};

/** * Sub-Component Props
 */
export interface StepperItemProps {
  stepId: StepId;
  children: (props: {
    status: StepStatus;
    isActive: boolean;
    isCompleted: boolean;
    goTo: () => void;
  }) => ReactNode;
}

export interface StepperContentProps<TData = unknown> {
  children?: ReactNode | ((ctx: StepperContext<TData>) => ReactNode);
}

export interface StepperActionsProps<TData = unknown> {
  children?: ReactNode | ((ctx: StepperContext<TData>) => ReactNode);
}

export interface StepperHeaderProps<TData = unknown> {
  children?: ReactNode | ((ctx: StepperContext<TData>) => ReactNode);
  className?: string;
}
