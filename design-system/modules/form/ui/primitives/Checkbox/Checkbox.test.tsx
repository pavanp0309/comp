import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Checkbox } from './Checkbox';

describe('form/Checkbox', () => {
  it('calls onCheckedChange when toggled', async () => {
    const onCheckedChange = vi.fn();
    const user = userEvent.setup();

    render(<Checkbox label="Click to toggle" onCheckedChange={onCheckedChange} />);

    await user.click(screen.getByRole('checkbox', { name: 'Click to toggle' }));
    expect(onCheckedChange).toHaveBeenCalledTimes(1);
    expect(onCheckedChange).toHaveBeenCalledWith(true);
  });
});
