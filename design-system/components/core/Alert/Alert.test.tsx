import { act, fireEvent, render, screen } from '@testing-library/react';
import { Bell } from 'lucide-react';
import { describe, expect, it, vi } from 'vitest';
import '@testing-library/jest-dom';
import { Alert } from './index';

describe('core/Alert', () => {
  it('renders the title and description correctly', () => {
    render(<Alert variant="success" title="Success Title" description="Detailed description" />);

    expect(screen.getByText('Success Title')).toBeInTheDocument();
    expect(screen.getByText('Detailed description')).toBeInTheDocument();
  });

  it('renders the icon when provided', () => {
    const { container } = render(<Alert variant="info" title="Info" icon={Bell} />);

    expect(container.querySelector('svg')).toBeInTheDocument();
  });

  it('does not show the close button if onClose is not provided', () => {
    render(<Alert variant="primary" title="No Close" />);

    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it('applies solid classes when isSolid is true', () => {
    render(<Alert variant="primary" title="Solid Alert" isSolid />);
    const alert = screen.getByRole('alert');

    expect(alert).toHaveClass('bg-[var(--color-primary)]');
    expect(alert).toHaveClass('text-card');
  });

  it('removes border when hasBorder is false', () => {
    render(<Alert variant="warning" title="No Border" hasBorder={false} />);
    const alert = screen.getByRole('alert');

    expect(alert).toHaveClass('!border-none');
  });

  it('triggers onClose and removes component after animation', async () => {
    const onCloseMock = vi.fn();
    vi.useFakeTimers();

    render(<Alert variant="error" title="Dismiss Me" onClose={onCloseMock} />);

    const closeButton = screen.getByRole('button');
    fireEvent.click(closeButton);

    const alert = screen.getByRole('alert');
    expect(alert).toHaveClass('opacity-0');

    act(() => {
      vi.advanceTimersByTime(300);
    });

    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    expect(onCloseMock).toHaveBeenCalledTimes(1);

    vi.useRealTimers();
  });

  it('renders footer text with a border and bolds the title', () => {
    render(<Alert variant="warning" title="Session Expiring" footerText="Ends in 2 mins" />);

    const title = screen.getByText('Session Expiring');
    screen.getByText('Ends in 2 mins');

    expect(title).toHaveClass('font-bold');
  });

  it('renders action button and triggers callback when clicked', () => {
    const actionMock = vi.fn();
    render(
      <Alert
        variant="primary"
        title="Update Available"
        action={{ label: 'Upgrade', onClick: actionMock }}
      />
    );

    expect(screen.getByText('Update Available')).not.toHaveClass('font-bold');

    const actionButton = screen.getByRole('button', { name: /upgrade/i });
    expect(actionButton).toBeInTheDocument();

    fireEvent.click(actionButton);
    expect(actionMock).toHaveBeenCalledTimes(1);
  });

  it('shows footerText over action button if both are provided', () => {
    const actionMock = vi.fn();
    render(
      <Alert
        variant="info"
        title="Conflict Test"
        footerText="I am the footer"
        action={{ label: 'I am the button', onClick: actionMock }}
      />
    );

    expect(screen.getByText('I am the footer')).toBeInTheDocument();
    expect(screen.queryByText('I am the button')).not.toBeInTheDocument();
  });
});
