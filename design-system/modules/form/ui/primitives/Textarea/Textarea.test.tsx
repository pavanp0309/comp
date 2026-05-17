import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { Textarea } from './Textarea';

describe('form/Textarea', () => {
  it('accepts typing', async () => {
    const user = userEvent.setup();

    render(<Textarea aria-label="Textarea" />);

    const textarea = screen.getByRole('textbox', { name: 'Textarea' });
    await user.type(textarea, 'Textarea content');
    expect(textarea).toHaveValue('Textarea content');
  });
});
