import type { Meta, StoryObj } from '@storybook/react-vite';
import { useEffect } from 'react';
import { queue, type ToastContent, ToastRegion } from './index';

type StoryProps = ToastContent & {
  position?: 'top-right' | 'bottom-right';
  timeout?: number;
};

const meta: Meta<StoryProps> = {
  title: 'Feedback & Status/Toaster',
  render: (args) => <ToasterTemplate {...args} />,
  argTypes: {
    type: {
      control: 'select',
      options: ['success', 'error', 'info', 'warning'],
    },
    position: {
      control: 'radio',
      options: ['top-right', 'bottom-right'],
    },
  },
};

export default meta;

const ToasterTemplate = ({
  title,
  description,
  type = 'info',
  showProgress,
  timeout,
  showIcon,
  position,
}: StoryProps) => {
  useEffect(() => {
    return () => {
      queue.clear();
    };
  }, []);

  const notify = () => {
    queue.add({ title, description, type, showProgress, showIcon }, { timeout });
  };

  const buttonColors: Record<string, string> = {
    success: 'bg-success-600 hover:bg-success-700',
    error: 'bg-error-600 hover:bg-error-700',
    warning: 'bg-warning-500 hover:bg-warning-600',
    info: 'bg-info-600 hover:bg-info-700',
  };

  const activeColor = buttonColors[type] || buttonColors.info;

  return (
    <div className="flex gap-4 p-10">
      <button
        type="button"
        onClick={notify}
        className={`px-6 py-2 text-white rounded-lg font-semibold transition-colors shadow-md active:scale-95 ${activeColor}`}
      >
        Show Toast
      </button>

      <button
        type="button"
        onClick={() => queue.clear()}
        className="px-6 py-2 text-xs text-dim-400 hover:text-error-500 transition-colors bg-light rounded-lg border border-dim-100"
      >
        Clear All
      </button>

      <ToastRegion position={position} />
    </div>
  );
};

type Story = StoryObj<StoryProps>;

export const Overview: Story = {
  args: {
    type: 'success',
    title: 'Deployment Complete',
    description: 'Your latest build is now live on production.',
    showProgress: true,
    timeout: 5000,
    showIcon: true,
  },
  parameters: {
    docs: {
      source: {
        code: `import { queue, ToastRegion, type ToastContent } from '@d4ai/x1compoenents/feedback-status';

const content: ToastContent = {
  type: 'success',
  title: 'Deployment Complete',
  description: 'Your latest build is now live on production.',
  showProgress: true,
  showIcon: true,
};

export function ToasterExample() {
  const notify = () => {
    queue.add(content, { timeout: 5000 });
  };

  return (
    <div>
      <button type="button" onClick={notify}>Show Toast</button>
      <ToastRegion position="top-right" />
    </div>
  );
}`,
      },
    },
  },
};

export const ErrorToaster: Story = {
  args: {
    type: 'error',
    title: 'Authentication Failed',
    description: 'Invalid credentials provided. Please try again.',
    showProgress: true,
    timeout: 8000,
    showIcon: true,
  },
};

export const Warning: Story = {
  args: {
    type: 'warning',
    title: 'Low Disk Space',
    description: 'You have reached 90% of your current plan limits.',
    showProgress: false,
    timeout: 6000,
    showIcon: true,
  },
};

export const Sticky: Story = {
  args: {
    type: 'info',
    title: 'Persistent Update',
    description: 'This notification will stay here until you dismiss it manually.',
    showProgress: false,
    timeout: undefined,
    position: 'top-right',
    showIcon: true,
  },
};

export const BottomPosition: Story = {
  render: (args) => <ToasterTemplate {...args} />,
  args: {
    type: 'info',
    title: 'System Update',
    description: 'Version 2.4.0 is now available.',
    showProgress: true,
    timeout: 5000,
    position: 'bottom-right',
    showIcon: true,
  },
  parameters: {
    docs: {
      source: {
        code: `import { queue, ToastRegion, type ToastContent } from '@d4ai/x1compoenents/feedback-status';

const content: ToastContent = {
  type: 'info',
  title: 'System Update',
  description: 'Version 2.4.0 is now available.',
  showProgress: true,
  showIcon: true,
};

export function BottomToastExample() {
  return (
    <>
      <button type="button" onClick={() => queue.add(content, { timeout: 5000 })}>
        Show Toast
      </button>
      <ToastRegion position="bottom-right" />
    </>
  );
}`,
      },
    },
  },
};

export const WithOutIcon: Story = {
  render: (args) => <ToasterTemplate {...args} />,
  args: {
    type: 'success',
    title: 'Profile updated successfully.',
    showProgress: true,
    showIcon: false,
  },
  parameters: {
    docs: {
      source: {
        code: `import { queue, ToastRegion, type ToastContent } from '@d4ai/x1compoenents/feedback-status';

const content: ToastContent = {
  type: 'success',
  title: 'Profile updated successfully.',
  showProgress: true,
  showIcon: false,
};

export function ToastWithoutIconExample() {
  return (
    <>
      <button type="button" onClick={() => queue.add(content)}>
        Show Toast
      </button>
      <ToastRegion position="top-right" />
    </>
  );
}`,
      },
    },
  },
};
