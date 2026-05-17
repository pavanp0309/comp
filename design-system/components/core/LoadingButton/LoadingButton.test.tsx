import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { LoadingButton } from './LoadingButton';

describe('Loading Button', () => {
  it('renders children correctly in the idle state', () => {
    render(<LoadingButton>Click Me</LoadingButton>);

    expect(screen.getByRole('button', { name: /click me/i })).toBeInTheDocument();
    expect(screen.queryByRole('img', { hidden: true })).not.toBeInTheDocument();
  });

  it('shows the loading spinner and disables the button when isLoading is true', () => {
    render(<LoadingButton isLoading>Submit</LoadingButton>);

    const button = screen.getByRole('button', { name: /submit/i });

    expect(button).toBeDisabled();

    const svg = button.querySelector('svg');
    expect(svg).toBeInTheDocument();
    expect(svg).toHaveClass('animate-spin');
  });

  it('stays disabled even if isLoading is false but isDisabled is true', () => {
    render(
      <LoadingButton isDisabled isLoading={false}>
        Action
      </LoadingButton>
    );

    const button = screen.getByRole('button', { name: /action/i });
    expect(button).toBeDisabled();
    expect(button.querySelector('svg')).not.toBeInTheDocument();
  });

  it('applies the opacity-70 class to text when loading', () => {
    render(<LoadingButton isLoading>Processing</LoadingButton>);

    const label = screen.getByText('Processing');
    expect(label).toHaveClass('opacity-70');
  });

  it('passes through standard Button props like variant', () => {
    render(<LoadingButton variant="destructive">Delete</LoadingButton>);

    const button = screen.getByRole('button', { name: /delete/i });
    expect(button).toHaveClass('bg-destructive');
  });
});
