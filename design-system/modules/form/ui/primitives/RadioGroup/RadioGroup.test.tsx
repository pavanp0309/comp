import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { RadioGroup } from './RadioGroup';

describe('form/RadioGroup', () => {
  it('calls onValueChange when a radio option is selected', async () => {
    const onValueChange = vi.fn();
    const user = userEvent.setup();

    render(
      <RadioGroup
        aria-label="Plan"
        onValueChange={onValueChange}
        options={[
          { label: 'Starter', value: 'starter' },
          { label: 'Pro', value: 'pro' },
        ]}
      />
    );

    await user.click(screen.getByRole('radio', { name: 'Pro' }));
    expect(onValueChange).toHaveBeenCalledWith('pro');
  });
});
