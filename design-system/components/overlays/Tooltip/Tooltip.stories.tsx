import type { Meta, StoryObj } from '@storybook/react-vite';
import { Copy, Edit, Info } from 'lucide-react';
import { Tooltip } from './index';

const iconButtonClass =
  'inline-flex size-10 items-center justify-center rounded-md border border-border bg-card text-default shadow-sm outline-none transition hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring';

const overviewCode = `import { Edit } from 'lucide-react';
import { Tooltip, type ToolTipProps } from '@d4ai/x1compoenents/overlays';

const tooltipProps: ToolTipProps = {
  content: 'Edit this item',
  placement: 'top',
  offset: 10,
  delay: 0,
  element: (
    <button type="button" aria-label="Edit item">
      <Edit size={18} />
    </button>
  ),
};

export function TooltipExample() {
  return <Tooltip {...tooltipProps} />;
}`;

const delayCode = `import { Info } from 'lucide-react';
import { Tooltip, type ToolTipProps } from '@d4ai/x1compoenents/overlays';

const tooltipProps: ToolTipProps = {
  content: 'Appears after delay',
  placement: 'top',
  delay: 1500,
  closeDelay: 1000,
  element: (
    <button type="button" aria-label="Info">
      <Info size={18} />
    </button>
  ),
};

export function DelayedTooltipExample() {
  return <Tooltip {...tooltipProps} />;
}`;

const focusCode = `import { Edit } from 'lucide-react';
import { Tooltip, type ToolTipProps } from '@d4ai/x1compoenents/overlays';

const tooltipProps: ToolTipProps = {
  content: 'Shown on focus',
  trigger: 'focus',
  delay: 0,
  element: (
    <button type="button" aria-label="Edit">
      <Edit size={18} />
    </button>
  ),
};

export function FocusTooltipExample() {
  return <Tooltip {...tooltipProps} />;
}`;

const closeOnPressCode = `import { Edit } from 'lucide-react';
import { Tooltip, type ToolTipProps } from '@d4ai/x1compoenents/overlays';

const tooltipProps: ToolTipProps = {
  content: 'Edit settings',
  delay: 0,
  shouldCloseOnPress: true,
  element: (
    <button type="button" aria-label="Edit settings">
      <Edit size={18} />
    </button>
  ),
};

export function CloseOnPressTooltipExample() {
  return <Tooltip {...tooltipProps} />;
}`;

const styledCode = `import { Tooltip, type ToolTipProps } from '@d4ai/x1compoenents/overlays';

const tooltipProps: ToolTipProps = {
  content: (
    <div>
      <strong>Warning</strong>
      <p className="text-xs">Something went wrong</p>
    </div>
  ),
  delay: 0,
  tooltipClassName: 'bg-red-600 text-white p-3 rounded-xl',
  element: 'Styled trigger',
};

export function StyledTooltipExample() {
  return <Tooltip {...tooltipProps} />;
}`;

const meta: Meta<typeof Tooltip> = {
  title: 'Overlays/Tooltip',
  component: Tooltip,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Tooltip shows short contextual help when users hover or focus a trigger. Use it for labels, descriptions, and non-critical hints.',
      },
    },
  },
  args: {
    content: 'Edit this item',
    element: 'Hover me',
    placement: 'top',
    offset: 10,
    delay: 0,
    closeDelay: 0,
    trigger: 'hover',
    isDisabled: false,
    shouldCloseOnPress: false,
  },
  argTypes: {
    content: {
      control: 'text',
      description: 'Tooltip content shown when the trigger is hovered or focused.',
    },
    element: {
      control: false,
      description: 'Trigger element that receives the tooltip behavior.',
    },
    trigger: {
      control: 'inline-radio',
      options: ['hover', 'focus'],
      description: 'Interaction that opens the tooltip.',
    },
    placement: {
      control: 'select',
      options: ['top', 'bottom', 'left', 'right'],
      description: 'Preferred tooltip placement around the trigger.',
    },
    offset: {
      control: 'number',
      description: 'Distance between the trigger and tooltip.',
    },
    delay: {
      control: 'number',
      description: 'Delay before the tooltip opens.',
    },
    closeDelay: {
      control: 'number',
      description: 'Delay before the tooltip closes.',
    },
    isDisabled: {
      control: 'boolean',
      description: 'Prevents the tooltip from opening.',
    },
    shouldCloseOnPress: {
      control: 'boolean',
      description: 'Closes the tooltip when the trigger is pressed.',
    },
    tooltipClassName: {
      control: 'text',
      description: 'Additional classes for the tooltip surface.',
    },
    triggerClassName: {
      control: 'text',
      description: 'Additional classes for wrapped non-button triggers.',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Overview: Story = {
  render: (args) => (
    <Tooltip
      {...args}
      element={
        <button type="button" aria-label="Edit item" className={iconButtonClass}>
          <Edit size={18} />
        </button>
      }
    />
  ),
  parameters: {
    docs: {
      source: {
        code: overviewCode,
      },
    },
  },
};

export const WithDelay: Story = {
  render: () => (
    <Tooltip
      content="Appears after delay"
      placement="top"
      delay={1500}
      closeDelay={1000}
      element={
        <button type="button" aria-label="Info" className={iconButtonClass}>
          <Info size={18} />
        </button>
      }
    />
  ),
  name: 'With delay',
  parameters: {
    docs: {
      source: {
        code: delayCode,
      },
    },
  },
};

export const OnlyOnFocus: Story = {
  render: () => (
    <Tooltip
      content="Shown on focus"
      placement="top"
      trigger="focus"
      delay={0}
      element={
        <button type="button" aria-label="Edit" className={iconButtonClass}>
          <Edit size={18} />
        </button>
      }
    />
  ),
  name: 'Only on focus',
  parameters: {
    docs: {
      source: {
        code: focusCode,
      },
    },
  },
};

export const CloseOnPress: Story = {
  render: () => (
    <Tooltip
      content="Edit settings"
      placement="top"
      delay={0}
      shouldCloseOnPress
      element={
        <button type="button" aria-label="Edit settings" className={iconButtonClass}>
          <Edit size={18} />
        </button>
      }
    />
  ),
  name: 'Close on press',
  parameters: {
    docs: {
      source: {
        code: closeOnPressCode,
      },
    },
  },
};

export const RemainOnPress: Story = {
  render: () => (
    <Tooltip
      content="Copy ID"
      placement="right"
      delay={0}
      shouldCloseOnPress={false}
      element={
        <button type="button" aria-label="Copy ID" className={iconButtonClass}>
          <Copy size={18} />
        </button>
      }
    />
  ),
  name: 'Remain on press',
  parameters: {
    docs: {
      source: {
        code: `import { Copy } from 'lucide-react';
import { Tooltip, type ToolTipProps } from '@d4ai/x1compoenents/overlays';

const tooltipProps: ToolTipProps = {
  content: 'Copy ID',
  placement: 'right',
  delay: 0,
  shouldCloseOnPress: false,
  element: (
    <button type="button" aria-label="Copy ID">
      <Copy size={18} />
    </button>
  ),
};

export function PersistentTooltipExample() {
  return <Tooltip {...tooltipProps} />;
}`,
      },
    },
  },
};

export const StyledTooltip: Story = {
  render: () => (
    <Tooltip
      content={
        <div>
          <strong>Warning</strong>
          <p className="text-xs">Something went wrong</p>
        </div>
      }
      delay={0}
      tooltipClassName="bg-red-600 text-white p-3 rounded-xl"
      element="Styled trigger"
    />
  ),
  name: 'Styled tooltip',
  parameters: {
    docs: {
      source: {
        code: styledCode,
      },
    },
  },
};
