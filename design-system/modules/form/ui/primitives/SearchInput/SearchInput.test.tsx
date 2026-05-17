import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { SearchInput } from './SearchInput';

describe('form/SearchInput', () => {
  it('calls onValueChange while typing', async () => {
    const onValueChange = vi.fn();
    const user = userEvent.setup();

    render(<SearchInput aria-label="Search input" onValueChange={onValueChange} />);

    const input = screen.getByRole('searchbox', { name: 'Search input' });
    await user.type(input, 'wireless mouse');

    expect(onValueChange).toHaveBeenCalled();
    expect(onValueChange).toHaveBeenLastCalledWith('wireless mouse');
  });
});
