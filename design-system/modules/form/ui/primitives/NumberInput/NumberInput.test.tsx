import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { NumberInput } from './NumberInput';

describe('form/NumberInput', () => {
  it('accepts numeric typing', async () => {
    const user = userEvent.setup();

    render(<NumberInput aria-label="Number input" />);

    const input = screen.getByRole('textbox', { name: 'Number input' });
    await user.type(input, '123');
    expect(input).toHaveValue('123');
  });
});
