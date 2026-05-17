import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Switch } from './Switch';

describe('form/Switch', () => {
  it('calls onCheckedChange when toggled', async () => {
    const onCheckedChange = vi.fn();
    const user = userEvent.setup();

    render(<Switch label="Click to toggle" onCheckedChange={onCheckedChange} />);

    const switchEl = screen.getByRole('switch', { name: 'Click to toggle' });
    await user.click(switchEl);

    expect(onCheckedChange).toHaveBeenCalledTimes(1);
    expect(onCheckedChange).toHaveBeenCalledWith(true);
  });

  it('does not call onCheckedChange when disabled', async () => {
    const onCheckedChange = vi.fn();
    const user = userEvent.setup();

    render(<Switch isDisabled label="Disabled switch" onCheckedChange={onCheckedChange} />);

    const switchEl = screen.getByRole('switch', { name: 'Disabled switch' });

    expect(switchEl).toBeDisabled();
    await user.click(switchEl);
    expect(onCheckedChange).not.toHaveBeenCalled();
  });
});
