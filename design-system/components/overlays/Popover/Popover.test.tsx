import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Button } from 'react-aria-components';
import { describe, expect, it, vi } from 'vitest';
import { Popover } from './Popover';

describe('Popover', () => {
  it('closes a non-modal popover when clicking outside', async () => {
    const user = userEvent.setup();

    render(
      <div>
        <button type="button">Outside</button>
        <Popover isNonModal trigger={<Button>Open</Button>}>
          <div>Popover content</div>
        </Popover>
      </div>
    );

    await user.click(screen.getByRole('button', { name: 'Open' }));
    expect(screen.getByText('Popover content')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Outside' }));
    expect(screen.queryByText('Popover content')).not.toBeInTheDocument();
  });

  it('closes a non-modal popover and still activates the outside target', async () => {
    const user = userEvent.setup();
    const onOutsideClick = vi.fn();

    render(
      <div>
        <button type="button" onClick={onOutsideClick}>
          Open link
        </button>
        <Popover isNonModal trigger={<Button>Open</Button>}>
          <div>Popover content</div>
        </Popover>
      </div>
    );

    await user.click(screen.getByRole('button', { name: 'Open' }));
    expect(screen.getByText('Popover content')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Open link' }));
    expect(onOutsideClick).toHaveBeenCalledTimes(1);
    expect(screen.queryByText('Popover content')).not.toBeInTheDocument();
  });

  it('switches between non-modal popovers in a single click', async () => {
    const user = userEvent.setup();

    render(
      <div>
        <Popover isNonModal trigger={<Button>Open A</Button>}>
          <div>Popover A</div>
        </Popover>
        <Popover isNonModal trigger={<Button>Open B</Button>}>
          <div>Popover B</div>
        </Popover>
      </div>
    );

    await user.click(screen.getByRole('button', { name: 'Open A' }));
    expect(screen.getByText('Popover A')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Open B' }));
    expect(screen.queryByText('Popover A')).not.toBeInTheDocument();
    expect(screen.getByText('Popover B')).toBeInTheDocument();
  });

  it('keeps modal outside dismissal behavior unchanged', async () => {
    const user = userEvent.setup();

    render(
      <div>
        <button data-testid="modal-outside" type="button">
          Outside
        </button>
        <Popover trigger={<Button>Open</Button>}>
          <div>Popover content</div>
        </Popover>
      </div>
    );

    await user.click(screen.getByRole('button', { name: 'Open' }));
    expect(screen.getByText('Popover content')).toBeInTheDocument();

    await user.click(screen.getByTestId('modal-outside'));
    expect(screen.queryByText('Popover content')).not.toBeInTheDocument();
  });

  it('can stay open on scroll when scroll dismissal is disabled', async () => {
    const user = userEvent.setup();

    render(
      <Popover
        isNonModal
        shouldCloseOnScroll={false}
        aria-label="Popover content"
        trigger={<Button>Open</Button>}
      >
        <div>Popover content</div>
      </Popover>
    );

    await user.click(screen.getByRole('button', { name: 'Open' }));
    expect(screen.getByText('Popover content')).toBeInTheDocument();

    fireEvent.scroll(window);
    expect(screen.getByText('Popover content')).toBeInTheDocument();
  });
});
