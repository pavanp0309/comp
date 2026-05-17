import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { DatePicker } from './DatePicker';

describe('DatePicker Component', () => {
  beforeEach(() => {
    global.ResizeObserver = class ResizeObserver {
      observe = vi.fn();
      unobserve = vi.fn();
      disconnect = vi.fn();
    };
  });

  describe('Single Mode', () => {
    it('renders with a default value provided as a string', () => {
      render(<DatePicker label="Date" value="2026-02-20" />);

      expect(screen.getByText('Date')).toBeInTheDocument();
      expect(screen.getAllByText(/2026/)[0]).toBeInTheDocument();
      expect(screen.getAllByText(/20/)[0]).toBeInTheDocument();
    });

    it('calls onChange with a string when a date is selected', async () => {
      const user = userEvent.setup();
      const onChange = vi.fn();
      render(<DatePicker label="Date" value="2026-02-20" onChange={onChange} />);

      await user.click(screen.getByRole('button'));

      const dateButton = screen.getByRole('button', { name: /February 25/i });
      await user.click(dateButton);

      expect(onChange).toHaveBeenCalledWith('2026-02-25');
    });

    it('disables dates outside of minValue and maxValue', async () => {
      const user = userEvent.setup();
      render(
        <DatePicker label="Date" value="2026-02-20" minValue="2026-02-15" maxValue="2026-02-25" />
      );

      await user.click(screen.getByRole('button'));

      const disabledCell = screen.getByRole('gridcell', { name: /10/i });
      expect(disabledCell).toHaveAttribute('aria-disabled', 'true');

      const enabledCell = screen.getByRole('gridcell', { name: /20/i });
      expect(enabledCell).not.toHaveAttribute('aria-disabled', 'true');
    });
  });

  describe('Range Mode', () => {
    it('renders with start and end values from ApiRange object', () => {
      render(
        <DatePicker selectRange label="Range" value={{ start: '2026-02-10', end: '2026-02-15' }} />
      );

      expect(screen.getAllByText(/10/)[0]).toBeInTheDocument();
      expect(screen.getAllByText(/15/)[0]).toBeInTheDocument();
    });

    it('calls onChange with an ApiRange object when range is selected', async () => {
      const user = userEvent.setup();
      const onChange = vi.fn();
      render(
        <DatePicker
          selectRange
          label="Range"
          onChange={onChange}
          value={{ start: '2026-02-01', end: '2026-02-15' }}
        />
      );

      await user.click(screen.getByRole('button'));

      // Use the full aria-label to be 100% precise
      const startButton = screen.getByRole('button', { name: /February 5, 2026/i });
      const endButton = screen.getByRole('button', { name: /February 10, 2026/i });

      await user.click(startButton);
      await user.click(endButton);

      expect(onChange).toHaveBeenCalledWith({
        start: '2026-02-05',
        end: '2026-02-10',
      });
    });

    it('Disabled Ranges should be unavailable', async () => {
      const user = userEvent.setup();
      render(
        <DatePicker
          selectRange
          label="Range"
          value={{ start: '2026-02-01', end: '2026-02-10' }}
          disabledRanges={[{ start: '2026-02-12', end: '2026-02-14' }]}
        />
      );

      await user.click(screen.getByRole('button'));

      const blockedCell = screen.getByRole('gridcell', { name: /13/i });
      expect(blockedCell).toHaveAttribute('aria-disabled', 'true');
    });
  });

  it('shows error message when provided', () => {
    render(<DatePicker label="Date" errorMessage="Required field" />);

    const errorElement = screen.getByText('Required field');
    expect(errorElement).toBeInTheDocument();
    expect(errorElement).toHaveClass('text-error-600');
  });
});
