import { useCallback, useMemo, useState } from 'react';
import type {
  StepConfig,
  StepId,
  StepperContext,
  StepStatus,
  UseStepperProps,
} from './Stepper.types';

export function useStepper<TData = unknown>(
  props: UseStepperProps<TData> & { labelPosition: 'below' | 'beside' }
): StepperContext<TData> {
  const {
    steps: allSteps,
    initialStep,
    initialData = {} as Record<StepId, TData>,
    currentStep,
    onStepChange,
    onSubmit,
    labelPosition,
    successComponent,
    errorComponent,
    startingStepIndex = 0,
  } = props;

  // --- 1. State Initialization ---
  const isControlled = currentStep !== undefined;
  const [internalStep, setInternalStep] = useState(initialStep ?? startingStepIndex);

  const [statusMap, setStatusMap] = useState<Record<string, StepStatus>>(() => {
    const initialStatus: Record<string, StepStatus> = {};
    const effectiveStartIndex = initialStep ?? startingStepIndex;

    allSteps.forEach((step, index) => {
      if (index < effectiveStartIndex) {
        initialStatus[step.id] = 'completed';
      } else if (index === effectiveStartIndex) {
        initialStatus[step.id] = 'active';
      } else {
        initialStatus[step.id] = 'idle';
      }
    });
    return initialStatus;
  });

  const [data, setData] = useState<Record<StepId, TData>>(initialData);
  const [isLoading, setLoading] = useState(false);
  const [isSubmitted, setSubmitted] = useState(false);
  const [error, setError] = useState<Error | string | null>(null);
  const [isPaused, setIsPaused] = useState(false);

  // --- 2. Helper Logic ---
  const getStepDataInternal = useCallback((id: StepId) => data[id], [data]);

  const setStepData = useCallback((id: StepId, val: TData) => {
    setData((prev) => ({ ...prev, [id]: val }));
    setStatusMap((prev) => {
      if (prev[id] === 'error') {
        const newMap = { ...prev };
        delete newMap[id];
        return newMap;
      }
      return prev;
    });
  }, []);

  const setStatus = useCallback((id: StepId, status: StepStatus) => {
    setStatusMap((prev) => ({ ...prev, [id]: status }));
  }, []);

  const setStep = useCallback(
    (index: number) => {
      if (!isControlled) setInternalStep(index);
      onStepChange?.(index);
    },
    [isControlled, onStepChange]
  );

  const currentStepIndex = isControlled ? (currentStep as number) : internalStep;

  const visibleSteps = useMemo(() => {
    return allSteps.filter((step) => {
      if (typeof step.isHidden === 'function') {
        return !step.isHidden({ data, getStepData: getStepDataInternal } as StepperContext<TData>);
      }
      return !step.isHidden;
    });
  }, [allSteps, data, getStepDataInternal]);

  const step = visibleSteps[currentStepIndex];

  const goTo = useCallback(
    async (index: number) => {
      if (index > currentStepIndex) return;
      if (isLoading || isPaused) return;
      setError(null);
      setStep(index);
    },
    [currentStepIndex, setStep, isLoading, isPaused]
  );

  const getInternalCtx = useCallback(
    (): StepperContext<TData> =>
      ({
        data,
        steps: visibleSteps,
        currentStepIndex,
        setStepData,
        setStatus,
        getStepData: getStepDataInternal,
        goTo,
        isPaused,
        isLoading,
      }) as unknown as StepperContext<TData>,
    [
      data,
      visibleSteps,
      currentStepIndex,
      setStepData,
      setStatus,
      getStepDataInternal,
      goTo,
      isPaused,
      isLoading,
    ]
  );

  const togglePause = useCallback(async () => {
    if (!step) return;
    try {
      setLoading(true);
      if (!isPaused) {
        await step.onPause?.(getInternalCtx());
        setIsPaused(true);
      } else {
        await step.onResume?.(getInternalCtx());
        setIsPaused(false);
      }
    } catch (err) {
      console.error('Pause/Resume Error:', err);
    } finally {
      setLoading(false);
    }
  }, [step, isPaused, getInternalCtx]);

  const next = useCallback(async () => {
    if (!step || isSubmitted || isPaused || isLoading) return;
    try {
      setLoading(true);
      setError(null);

      const currentCtx = getInternalCtx();

      if (step.validate) {
        const isValid = await step.validate(currentCtx);
        if (!isValid) {
          setStatus(step.id, 'error');
          setLoading(false);
          return;
        }
      }

      if (currentStepIndex === visibleSteps.length - 1) {
        await onSubmit?.(data, currentCtx);
        setSubmitted(true);
      } else {
        setStatus(step.id, 'completed');
        setStep(currentStepIndex + 1);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  }, [
    step,
    isSubmitted,
    isPaused,
    isLoading,
    getInternalCtx,
    currentStepIndex,
    visibleSteps.length,
    onSubmit,
    data,
    setStatus,
    setStep,
  ]);

  const back = useCallback(async () => {
    if (currentStepIndex <= 0 || isSubmitted || isPaused) return;
    setStep(currentStepIndex - 1);
  }, [currentStepIndex, isSubmitted, isPaused, setStep]);

  const reset = useCallback(() => {
    setData({} as Record<StepId, TData>);
    setInternalStep(startingStepIndex);
    setSubmitted(false);
    setIsPaused(false);
    setError(null);

    const resetStatus: Record<string, StepStatus> = {};
    allSteps.forEach((step, index) => {
      if (index < startingStepIndex) resetStatus[step.id] = 'completed';
      else if (index === startingStepIndex) resetStatus[step.id] = 'active';
      else resetStatus[step.id] = 'idle';
    });
    setStatusMap(resetStatus);
  }, [allSteps, startingStepIndex]);

  // --- Return Context ---
  return useMemo(
    () => ({
      steps: visibleSteps,
      currentStepIndex,
      currentStep: step as StepConfig<TData>,
      statusMap,
      data,
      isLoading,
      isSubmitted,
      isPaused,
      canBack: currentStepIndex > 0 && !isSubmitted && !isPaused,
      labelPosition,
      goTo,
      next,
      back,
      reset,
      togglePause,
      setStepData,
      setStatus,
      getStepData: getStepDataInternal,
      error,
      successComponent,
      errorComponent,
    }),
    [
      visibleSteps,
      currentStepIndex,
      step,
      statusMap,
      data,
      isLoading,
      isSubmitted,
      isPaused,
      labelPosition,
      goTo,
      next,
      back,
      reset,
      togglePause,
      setStepData,
      setStatus,
      getStepDataInternal,
      error,
      successComponent,
      errorComponent,
    ]
  );
}
