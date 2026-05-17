import { act, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import { queue, ToastRegion } from './index';

if (!document.startViewTransition) {
  document.startViewTransition = (cb: () => void) => {
    cb();
    return {
      finished: Promise.resolve(),
      ready: Promise.resolve(),
      updateCallbackDone: Promise.resolve(),
    } as unknown as ViewTransition;
  };
}

describe('CustomToast Component', () => {
  beforeEach(() => {
    act(() => {
      queue.visibleToasts.forEach((t) => {
        queue.close(t.key);
      });
    });
  });

  it('renders a toast when added to the queue', async () => {
    render(<ToastRegion />);

    act(() => {
      queue.add({
        title: 'Toast Title',
        description: 'Toast Description',
        type: 'success',
      });
    });

    expect(screen.getByText('Toast Title')).toBeInTheDocument();
    expect(screen.getByText('Toast Description')).toBeInTheDocument();
  });

  it('displays the correct icon and variant based on type', async () => {
    render(<ToastRegion />);

    act(() => {
      queue.add({
        title: 'Success Toast',
        type: 'success',
        showIcon: true,
      });
    });

    const toast = screen.getByRole('alertdialog', { name: /success toast/i });

    expect(toast).toHaveClass('border-success-100');

    const icon = toast.querySelector('svg');
    expect(icon).toBeInTheDocument();
    expect(icon).toHaveClass('text-success-600');
  });

  it('removes the toast when the close button is clicked', async () => {
    const user = userEvent.setup();
    render(<ToastRegion />);

    act(() => {
      queue.add({ title: 'Closing Toast' });
    });

    const closeButton = screen.getByRole('button');
    await user.click(closeButton);

    await waitFor(() => {
      expect(screen.queryByText('Closing Toast')).not.toBeInTheDocument();
    });
  });

  it('renders the progress bar when showProgress is true', () => {
    render(<ToastRegion />);

    act(() => {
      queue.add(
        {
          title: 'Progress Toast',
          showProgress: true,
          type: 'warning',
        },
        { timeout: 5000 }
      );
    });

    const progressBar = screen
      .getByText('Progress Toast')
      .closest('.group')
      ?.querySelector('.bg-warning-500');
    expect(progressBar).toBeInTheDocument();
    expect(progressBar).toHaveStyle('animation: toast-timeout 5000ms forwards');
  });

  it('respects the maxVisibleToasts limit', () => {
    render(<ToastRegion />);

    act(() => {
      for (let i = 0; i < 7; i++) {
        queue.add({ title: `Toast ${i}` });
      }
    });

    const toasts = screen.getAllByRole('alertdialog');
    expect(toasts).toHaveLength(5);
    expect(toasts[0]).toHaveTextContent('Toast 6');
    expect(toasts[4]).toHaveTextContent('Toast 2');
    expect(screen.queryByText('Toast 0')).not.toBeInTheDocument();
  });
});
