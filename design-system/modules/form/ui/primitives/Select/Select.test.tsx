import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Select } from './Select';

describe('form/Select', () => {
  it('calls onValueChange when option is selected', async () => {
    const onValueChange = vi.fn();
    const user = userEvent.setup();

    render(
      <Select
        aria-label="Category select"
        onValueChange={onValueChange}
        options={[
          { label: 'Electronics', value: 'electronics' },
          { label: 'Furniture', value: 'furniture' },
          { label: 'Sports', value: 'sports' },
        ]}
      />
    );

    const trigger = screen.getByRole('button');
    await user.click(trigger);

    await user.click(within(document.body).getByRole('option', { name: 'Sports' }));
    expect(onValueChange).toHaveBeenCalledWith('sports');
  });
});
