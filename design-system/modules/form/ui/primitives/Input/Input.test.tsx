import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { Input } from './Input';

describe('form/Input', () => {
  it('accepts typing', async () => {
    const user = userEvent.setup();

    render(<Input aria-label="Input" />);

    const input = screen.getByRole('textbox', { name: 'Input' });
    await user.type(input, 'Design system input');
    expect(input).toHaveValue('Design system input');
  });
});
