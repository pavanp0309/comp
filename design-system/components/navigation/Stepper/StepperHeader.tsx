import React from 'react';
import type { StepperContext as TStepperContext } from './Stepper.types';
import { useStepperContext } from './StepperContext';

export function StepperHeader() {
  const { steps, currentStepIndex, statusMap, goTo, labelPosition, isSubmitted } =
    useStepperContext<TStepperContext>();

  const totalSteps = steps.length;
  const currentStep = steps[currentStepIndex];

  const progress = ((currentStepIndex + 1) / totalSteps) * 100;
  const radius = 17;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (progress / 100) * circumference;

  return (
    <nav aria-label="Progress" className="w-full">
      {/* --- Mobile View --- */}
      <div className="flex md:hidden items-center justify-between p-4 bg-card rounded-2xl shadow-sm border borderdim">
        <div className="flex flex-col gap-1">
          <span className="text-[10px] font-bold uppercase tracking-widest text-info-600">
            Step {currentStepIndex + 1} of {totalSteps}
          </span>
          <h2 className="text-lg font-extrabold text-default leading-tight">
            {currentStep?.label}
          </h2>
        </div>
        <div className="relative flex items-center justify-center">
          <svg className="w-14 h-14 transform -rotate-90" aria-hidden="true">
            <circle
              cx="28"
              cy="28"
              r={radius}
              stroke="currentColor"
              strokeWidth="6"
              fill="transparent"
              className="textdim"
            />
            <circle
              cx="28"
              cy="28"
              r={radius}
              stroke="currentColor"
              strokeWidth="6"
              fill="transparent"
              strokeDasharray={circumference}
              style={{ strokeDashoffset: offset, transition: '0.5s' }}
              strokeLinecap="round"
              className="text-success-500"
            />
          </svg>
          <span className="absolute text-[11px] font-bold text-soft">
            {currentStepIndex + 1}/{totalSteps}
          </span>
        </div>
      </div>

      {/* --- Desktop View --- */}
      <div className="hidden md:block w-full px-4">
        <ol
          className={`flex items-center w-full pt-2 pb-4 ${
            labelPosition === 'beside' ? 'justify-between' : 'justify-center'
          }`}
        >
          {steps.map((step, index) => {
            const isActive = index === currentStepIndex && !isSubmitted;
            const isLast = index === steps.length - 1;
            const canJump = index < currentStepIndex && !isSubmitted;
            const isCompleted =
              statusMap[step.id] === 'completed' || (isSubmitted && index === steps.length - 1);

            const liClasses =
              labelPosition === 'beside'
                ? isLast
                  ? 'flex-shrink-0'
                  : 'flex-1 flex-row'
                : 'flex-1 flex-col';

            return (
              <React.Fragment key={step.id}>
                <li className={`relative flex items-center ${liClasses}`}>
                  <button
                    type="button"
                    onClick={() => canJump && goTo(index)}
                    disabled={!canJump}
                    className={`
                      z-20 w-10 h-10 shrink-0 rounded-full border-[3px] flex items-center justify-center font-black text-sm 
                      transition-all duration-300 outline-none
                      ${
                        isCompleted
                          ? 'border-success-500 bg-success-500 text-card shadow-md'
                          : isActive
                            ? 'border-info-600 bg-info-600 text-card shadow-lg scale-110'
                            : 'border-dim bg-card text-dim cursor-not-allowed'
                      }
                    `}
                  >
                    {isCompleted ? (
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="w-5 h-5"
                        aria-hidden="true"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    ) : (
                      index + 1
                    )}
                  </button>

                  <div
                    className={`${labelPosition === 'beside' ? 'ml-3 shrink-0' : 'mt-3 text-center w-full px-1'}`}
                  >
                    <span
                      className={`text-xs font-black block whitespace-nowrap transition-colors duration-300 ${
                        isActive
                          ? 'text-info-600'
                          : isCompleted
                            ? 'text-success-600'
                            : 'text-subtle'
                      }`}
                    >
                      {step.label}
                    </span>
                  </div>

                  {/* Connector Line */}
                  {!isLast && (
                    <div
                      className={`bg-dim h-1 self-center transition-all duration-300 ${
                        labelPosition === 'below'
                          ? 'absolute top-5 left-[calc(50%+1.25rem)] w-[calc(100%-2.5rem)]'
                          : 'flex-grow mx-4'
                      }`}
                      style={{ zIndex: 10 }}
                    >
                      <div
                        className="h-full bg-success-500 transition-all duration-500 ease-in-out"
                        style={{ width: index < currentStepIndex || isSubmitted ? '100%' : '0%' }}
                      />
                    </div>
                  )}
                </li>
              </React.Fragment>
            );
          })}
        </ol>
      </div>
    </nav>
  );
}
