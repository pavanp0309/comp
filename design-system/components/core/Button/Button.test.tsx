import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Button } from './Button';

describe('core/Button', () => {
  it('calls onPress when clicked', async () => {
    const onPress = vi.fn();
    const user = userEvent.setup();

    render(<Button onPress={onPress}>Click me</Button>);

    await user.click(screen.getByRole('button', { name: 'Click me' }));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('does not call onPress when disabled', async () => {
    const onPress = vi.fn();
    const user = userEvent.setup();

    render(
      <Button isDisabled onPress={onPress}>
        Disabled
      </Button>
    );

    const button = screen.getByRole('button', { name: 'Disabled' });
    expect(button).toBeDisabled();
    await user.click(button);
    expect(onPress).not.toHaveBeenCalled();
  });

  it('receives keyboard focus', async () => {
    const user = userEvent.setup();

    render(<Button>Focusable</Button>);

    await user.tab();
    expect(screen.getByRole('button', { name: 'Focusable' })).toHaveFocus();
  });
});
