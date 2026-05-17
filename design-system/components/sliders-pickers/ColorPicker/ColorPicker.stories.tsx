import type { Meta, StoryObj } from '@storybook/react-vite';
import { ColorPicker } from './index';

const meta: Meta<typeof ColorPicker> = {
  title: 'Sliders And Pickers/Color Picker',
  component: ColorPicker,
};

export default meta;
type Story = StoryObj<typeof ColorPicker>;

export const Overview: Story = {
  args: {
    label: 'Brand Color',
    layout: 'default',
    defaultValue: '#5100ff',
  },
  parameters: {
    docs: {
      source: {
        code: `import { ColorPicker, type X1ColorPickerProps } from '@d4ai/x1compoenents/sliders-pickers';

const props: X1ColorPickerProps = {
  label: 'Brand Color',
  layout: 'default',
  defaultValue: '#5100ff',
};

export function ColorPickerExample() {
  return <ColorPicker {...props} />;
}`,
      },
    },
  },
};

export const Channels: Story = {
  args: {
    label: 'Select Color',
    layout: 'channels',
    defaultValue: 'rgba(81, 0, 255, 0.8)',
  },
};

export const Swatches: Story = {
  args: {
    label: 'With Swatches',
    layout: 'channels',
    defaultValue: 'rgba(81, 0, 255, 0.8)',
    swatches: ['#000000', '#ffffff', '#ff0000', '#00ff00', '#0000ff', '#e5e5e5'],
  },
};

export const WithOpacity: Story = {
  args: {
    label: 'Transparent Overlay',
    layout: 'default',
    defaultValue: '#5100ff80',
  },
};
