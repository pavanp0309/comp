import '@testing-library/jest-dom/vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { IconButton } from '@/components/core';
import { Tooltip } from './index';

describe('Tooltip', () => {
  it('shows tooltip on keyboard focus', async () => {
    const user = userEvent.setup();
    render(<Tooltip element="Focus Me" content="Success Logic" delay={0} />);

    await user.tab();

    const tooltip = await screen.findByText(/Success Logic/i);
    expect(tooltip).toBeInTheDocument();
  });

  it('hides tooltip when focus is lost (blur)', async () => {
    const user = userEvent.setup();
    render(
      <>
        <Tooltip element="Trigger" content="Tooltip Text" delay={0} />
        <button type="button">External Element</button>
      </>
    );

    await user.tab();
    expect(await screen.findByText(/Tooltip Text/i)).toBeInTheDocument();

    await user.tab();
    const tooltip = screen.queryByText(/Tooltip Text/i);
    expect(tooltip).not.toBeInTheDocument();
  });

  it('should not show if disabled', async () => {
    const user = userEvent.setup();
    render(
      <Tooltip element="Disabled Trigger" content="Should not show" delay={0} isDisabled={true} />
    );

    await user.tab();

    const trigger = screen.getByRole('button', { name: /disabled trigger/i });
    expect(trigger).toHaveFocus();

    const tooltip = screen.queryByText(/Should not show/i);
    expect(tooltip).not.toBeInTheDocument();
  });

  it('handles shouldCloseOnPress behavior', async () => {
    const user = userEvent.setup();
    render(
      <Tooltip element="Press Me" content="Click Logic" delay={0} shouldCloseOnPress={true} />
    );

    await user.tab();
    expect(await screen.findByText(/Click Logic/i)).toBeInTheDocument();
    const trigger = screen.getByRole('button', { name: /press me/i });
    await user.click(trigger);
    const tooltip = screen.queryByText(/Click Logic/i);
    expect(tooltip).not.toBeInTheDocument();
  });

  it('shows tooltip on hover for native button triggers', async () => {
    const user = userEvent.setup();
    render(
      <Tooltip
        element={<button type="button">Native trigger</button>}
        content="Native button tooltip"
        delay={0}
      />
    );

    await user.hover(screen.getByRole('button', { name: /native trigger/i }));

    expect(await screen.findByText(/Native button tooltip/i)).toBeInTheDocument();
  });

  it('uses custom button components as the trigger without nesting buttons', () => {
    const { container } = render(
      <Tooltip element={<IconButton aria-label="Edit" size="sm" />} content="Edit row" delay={0} />
    );

    expect(container.querySelectorAll('button')).toHaveLength(1);
    expect(screen.getByRole('button', { name: /edit/i })).toBeInTheDocument();
  });
});
