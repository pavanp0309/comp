import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { TimePicker } from './index';

describe('TimePicker Component', () => {
  it('renders correctly with an API value', () => {
    render(<TimePicker label="Arrival Time" value="14:30" hourCycle={12} />);

    expect(
      screen.getByText((content, element) => {
        return element?.getAttribute('data-type') === 'hour' && content === '2';
      })
    ).toBeInTheDocument();
    expect(
      screen.getByText((content, element) => {
        return element?.getAttribute('data-type') === 'minute' && content === '30';
      })
    ).toBeInTheDocument();

    const amPmSegment = screen.getByText('PM');
    expect(amPmSegment).toBeInTheDocument();
    expect(amPmSegment).toHaveClass('uppercase', 'text-subtle-500');
  });

  it('calculates and returns AM/PM correctly in the callback', async () => {
    const user = userEvent.setup();
    const onTimeChange = vi.fn();

    render(<TimePicker label="Appointment" hourCycle={12} onTimeChange={onTimeChange} />);

    const segments = screen.getAllByRole('spinbutton');
    const hourSegment = segments.find((s) => s.getAttribute('data-type') === 'hour');
    const minuteSegment = segments.find((s) => s.getAttribute('data-type') === 'minute');

    if (!hourSegment || !minuteSegment) throw new Error('Segments not found');

    await user.click(hourSegment);
    await user.keyboard('11');

    await user.click(minuteSegment);
    await user.keyboard('30');

    await user.tab();

    await vi.waitFor(() => {
      expect(onTimeChange).toHaveBeenCalledTimes(2);
      expect(onTimeChange).toHaveBeenCalledWith(
        expect.objectContaining({ hour: 11, minute: 30 }),
        'AM'
      );
    });
  });

  it('applies disabled styles correctly', () => {
    render(<TimePicker label="Disabled Picker" isDisabled value="09:00" />);

    const group = screen.getAllByRole('group', { name: /Disabled Picker/i });
    expect(group[0]).toHaveAttribute('data-disabled', 'true');

    expect(group[0]).toHaveClass('data-[disabled]:bg-dim');
    expect(group[0]).toHaveClass('data-[disabled]:cursor-not-allowed');
  });

  it('displays error message and applies invalid styles', () => {
    const errorMessage = 'Time slot is already taken';

    const { container } = render(
      <TimePicker label="Appointment" isInvalid errorMessage={errorMessage} value="10:00" />
    );

    const group = container.querySelector('div[role="group"].flex.items-center');

    expect(group).toHaveAttribute('data-invalid', 'true');
    expect(group).toHaveClass('data-[invalid]:border-error-500');

    const errorText = screen.getByText(errorMessage);
    expect(errorText).toBeInTheDocument();
    expect(errorText).toHaveClass('text-error-600', 'text-xs');

    const errorId = errorText.getAttribute('id');
    expect(group).toHaveAttribute('aria-describedby');
    expect(group?.getAttribute('aria-describedby')).toContain(errorId);

    const hourSegment = screen.getByText('10');
    expect(hourSegment).not.toHaveClass('text-error-600');
  });
});
