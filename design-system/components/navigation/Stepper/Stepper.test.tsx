import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { Stepper } from '.';
import type { StepConfig } from './index';

const mockSteps: StepConfig[] = [
  {
    id: 'step1',
    label: 'Step One',
    component: <div>Content 1</div>,
    // Changed ['step1'] to .step1
    validate: (ctx) => !!ctx.data.step1?.name,
  },
  {
    id: 'step2',
    label: 'Step Two',
    component: <div>Content 2</div>,
    isOptional: true,
  },
  {
    id: 'step3',
    label: 'Step Three',
    // Changed ['step1'] to .step1
    isHidden: (ctx) => ctx.data.step1?.skipStep3 === true,
    component: <div>Content 3</div>,
  },
];

describe('Stepper Component', () => {
  it('renders the first step by default', () => {
    render(<Stepper steps={mockSteps} />);
    expect(screen.getByText('Content 1')).toBeInTheDocument();

    const labels = screen.getAllByText('Step One');
    expect(labels.length).toBeGreaterThan(0);
  });

  it('blocks navigation if validation fails', async () => {
    render(<Stepper steps={mockSteps} />);

    const nextButton = screen.getByText('Continue');
    fireEvent.click(nextButton);

    expect(screen.getByText('Content 1')).toBeInTheDocument();
  });

  it('navigates to the next step when validation passes', async () => {
    render(<Stepper steps={mockSteps} initialData={{ step1: { name: 'John Doe' } }} />);

    const nextButton = screen.getByText('Continue');
    fireEvent.click(nextButton);

    await waitFor(() => {
      expect(screen.getByText('Content 2')).toBeInTheDocument();
    });
  });

  it('allows navigation on an optional step even if empty', async () => {
    render(
      <Stepper steps={mockSteps} initialData={{ step1: { name: 'John' } }} startingStepIndex={1} />
    );

    const nextButton = screen.getByText('Continue');
    fireEvent.click(nextButton);

    await waitFor(() => {
      expect(screen.getByText('Content 3')).toBeInTheDocument();
    });
  });

  it('navigates correctly when step is hidden vs visible', async () => {
    const setup = (skipStep3: boolean) => {
      return render(
        <Stepper steps={mockSteps} initialData={{ step1: { name: 'Tester', skipStep3 } }} />
      );
    };

    setup(true);

    fireEvent.click(screen.getByText(/Continue/i));
    await waitFor(() => expect(screen.getByText('Content 2')).toBeInTheDocument());

    expect(screen.getByText(/Finish/i)).toBeInTheDocument();
    expect(screen.queryByText('Content 3')).not.toBeInTheDocument();

    cleanup();

    setup(false);

    fireEvent.click(screen.getByText(/Continue/i));
    await waitFor(() => expect(screen.getByText('Content 2')).toBeInTheDocument());

    expect(screen.getByText(/Continue/i)).toBeInTheDocument();

    fireEvent.click(screen.getByText(/Continue/i));
    await waitFor(() => expect(screen.getByText('Content 3')).toBeInTheDocument());

    expect(screen.getByText(/Finish/i)).toBeInTheDocument();
  });

  it('calls onSubmit when the final step is completed', async () => {
    const handleSubmit = vi.fn();
    render(
      <Stepper
        steps={mockSteps}
        initialData={{ step1: { name: 'John' } }}
        startingStepIndex={2} // Start at last step
        onSubmit={handleSubmit}
      />
    );

    const finishButton = screen.getByText('Finish');
    fireEvent.click(finishButton);

    await waitFor(() => {
      expect(handleSubmit).toHaveBeenCalledTimes(1);
    });
  });

  it('shows the success component after submission', async () => {
    render(
      <Stepper
        steps={mockSteps}
        initialData={{ step1: { name: 'John' } }}
        startingStepIndex={2}
        onSubmit={async () => {}}
        successComponent={<div data-testid="success">Done!</div>}
      />
    );

    fireEvent.click(screen.getByText('Finish'));

    await waitFor(() => {
      expect(screen.getByTestId('success')).toBeInTheDocument();
    });
  });

  it('can navigate back using the back button', async () => {
    render(
      <Stepper steps={mockSteps} initialData={{ step1: { name: 'John' } }} startingStepIndex={1} />
    );

    const backButton = screen.getByText('Back');
    fireEvent.click(backButton);

    await waitFor(() => {
      expect(screen.getByText('Content 1')).toBeInTheDocument();
    });
  });
});
