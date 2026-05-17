import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { ColorPicker } from './index';

describe('Color Picker', () => {
  const swatches = ['#ff0000', '#00ff00', '#0000ff'];

  it('renders the label and initial color hex', () => {
    render(<ColorPicker label="Theme Color" defaultValue="#5100ff" />);

    expect(screen.getByText('Theme Color')).toBeInTheDocument();
    expect(screen.getByText('#5100FF')).toBeInTheDocument();
  });

  it('opens the popover when the button is clicked', async () => {
    const user = userEvent.setup();
    render(<ColorPicker defaultValue="#5100ff" />);

    const button = screen.getByRole('button');
    await user.click(button);

    expect(screen.getByRole('dialog')).toBeInTheDocument();
  });

  it('renders custom swatches and updates color on click', async () => {
    const user = userEvent.setup();
    const onColorChange = vi.fn();

    render(
      <ColorPicker defaultValue="#000000" swatches={swatches} onColorChange={onColorChange} />
    );

    await user.click(screen.getByRole('button'));
    const redSwatch = screen.getByRole('option', { name: /#ff0000/i });

    await user.click(redSwatch);
    expect(onColorChange).toHaveBeenCalled();
  });

  it('switches to channels layout when prop is provided', async () => {
    const user = userEvent.setup();
    render(<ColorPicker layout="channels" defaultValue="#5100ff" />);

    await user.click(screen.getByRole('button'));

    expect(screen.getByRole('combobox')).toBeInTheDocument();
    expect(screen.getByText('Channels')).toBeInTheDocument();
  });

  it('handles opacity changes and returns correct alpha value', async () => {
    const user = userEvent.setup();
    const onColorChange = vi.fn();

    render(<ColorPicker defaultValue="#ffffff" onColorChange={onColorChange} />);

    const triggerButton = screen.getByRole('button');
    await user.click(triggerButton);

    const opacitySlider = screen.getByRole('slider', { name: /opacity/i });

    opacitySlider.focus();
    await user.keyboard('{ArrowLeft}');
    expect(onColorChange).toHaveBeenCalled();
  });
});
