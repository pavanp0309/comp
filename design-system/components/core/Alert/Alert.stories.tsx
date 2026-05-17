import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  AlertCircle,
  AlertTriangle,
  Bell,
  CheckCircle2,
  Info,
  Megaphone,
  Moon,
  Phone,
  Sparkles,
  Sun,
} from 'lucide-react';
import { Alert, type AlertProps } from './index';

type AlertVariant = AlertProps['variant'];

const variants: AlertVariant[] = [
  'primary',
  'success',
  'error',
  'warning',
  'info',
  'light',
  'dark',
];

const variantIcons: Record<AlertVariant, React.ElementType> = {
  primary: Bell,
  success: CheckCircle2,
  error: AlertCircle,
  warning: AlertTriangle,
  info: Info,
  light: Sun,
  dark: Moon,
};

const variantLabels: Record<AlertVariant, string> = {
  primary: 'Primary',
  success: 'Success',
  error: 'Error',
  warning: 'Warning',
  info: 'Info',
  light: 'Light',
  dark: 'Dark',
};

const meta: Meta<typeof Alert> = {
  title: 'Core/Alert',
  component: Alert,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div className="w-full max-w-[610px]">
        <Story />
      </div>
    ),
  ],
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'Alerts show high-signal messages that users should notice and act on. Use them for system alerts, important announcements, warnings, and recoverable errors. Keep the message short, include one clear next step when action is needed, and prefer toast notifications for feedback about a completed user action.',
      },
    },
  },
  args: {
    variant: 'info',
    icon: Info,
    title: 'Alert message',
    description: 'Use a short sentence to explain what changed or what the user should do next.',
    hasBorder: false,
    isSolid: false,
  },
  argTypes: {
    variant: {
      control: 'select',
      options: variants,
      description: 'Semantic color and intent of the alert.',
    },
    title: {
      control: 'text',
      description: 'Main alert message.',
    },
    description: {
      control: 'text',
      description: 'Optional supporting text.',
    },
    icon: {
      control: false,
      description: 'Optional leading icon component.',
    },
    hasBorder: {
      control: 'boolean',
      description: 'Adds a visible border around the alert.',
    },
    isSolid: {
      control: 'boolean',
      description: 'Uses the solid filled treatment.',
    },
    footerText: {
      control: 'text',
      description: 'Optional metadata or error code displayed below the message.',
    },
    action: {
      control: false,
      description: 'Optional single call to action.',
    },
    onClose: {
      control: false,
      description: 'Shows a dismiss control and runs when the alert closes.',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Overview: Story = {
  args: {
    variant: 'info',
    icon: Info,
    title: 'Alert banner message',
    description: 'This is a short supporting message.',
    action: {
      label: 'Call to action',
      onClick: () => console.log('Alert action clicked'),
    },
    onClose: () => console.log('Alert closed'),
  },
  parameters: {
    docs: {
      source: {
        code: `import { Info } from 'lucide-react';
import { Alert, type AlertProps } from '@d4ai/x1compoenents/core';

const alert: AlertProps = {
  variant: 'info',
  icon: Info,
  title: 'Alert banner message',
  description: 'This is a short supporting message.',
  action: { label: 'Call to action', onClick: () => console.log('clicked') },
  onClose: () => console.log('closed'),
};

export function AlertExample() {
  return <Alert {...alert} />;
}`,
      },
    },
  },
};

export const Types: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      {variants.map((variant) => {
        const Icon = variantIcons[variant];

        return (
          <Alert
            key={variant}
            variant={variant}
            icon={Icon}
            title={`${variantLabels[variant]} alert message`}
            action={{
              label: 'Call to action',
              onClick: () => console.log(`${variant} action clicked`),
            }}
          />
        );
      })}
    </div>
  ),
  name: 'Types',
  parameters: {
    docs: {
      description: {
        story:
          'Use variants for meaning, not decoration. Keep the same intent-color mapping across products.',
      },
      source: {
        code: `import { AlertCircle, AlertTriangle, Bell, CheckCircle2, Info } from 'lucide-react';
import { Alert } from '@d4ai/x1compoenents/core';

export function AlertTypesExample() {
  return (
    <div className="flex flex-col gap-4">
      <Alert variant="primary" icon={Bell} title="Primary alert message" />
      <Alert variant="success" icon={CheckCircle2} title="Success alert message" />
      <Alert variant="error" icon={AlertCircle} title="Error alert message" />
      <Alert variant="warning" icon={AlertTriangle} title="Warning alert message" />
      <Alert variant="info" icon={Info} title="Info alert message" />
    </div>
  );
}`,
      },
    },
  },
};

export const AlertWithButton: Story = {
  render: () => (
    <Alert
      variant="warning"
      icon={Phone}
      title="Update your billing details"
      description="Your saved payment method expires soon."
      action={{
        label: 'Update now',
        onClick: () => console.log('Update billing clicked'),
      }}
    />
  ),
  name: 'Alert with button',
  parameters: {
    docs: {
      source: {
        code: `import { Phone } from 'lucide-react';
import { Alert } from '@d4ai/x1compoenents/core';

export function AlertWithButtonExample() {
  return (
    <Alert
      variant="warning"
      icon={Phone}
      title="Update your billing details"
      description="Your saved payment method expires soon."
      action={{ label: 'Update now', onClick: () => console.log('update billing') }}
    />
  );
}`,
      },
    },
  },
};

export const AlertWithFooterText: Story = {
  render: () => (
    <Alert
      variant="error"
      icon={AlertCircle}
      title="Payment failed"
      description="Your credit card was declined. Please update your billing information."
      footerText="Error code: 4002"
      onClose={() => console.log('Alert closed')}
    />
  ),
  name: 'Alert with footer text',
  parameters: {
    docs: {
      source: {
        code: `import { AlertCircle } from 'lucide-react';
import { Alert } from '@d4ai/x1compoenents/core';

export function AlertWithFooterTextExample() {
  return (
    <Alert
      variant="error"
      icon={AlertCircle}
      title="Payment failed"
      description="Your credit card was declined. Please update your billing information."
      footerText="Error code: 4002"
      onClose={() => console.log('closed')}
    />
  );
}`,
      },
    },
  },
};

export const AlertAsAnAnnouncement: Story = {
  render: () => (
    <Alert
      variant="dark"
      icon={Megaphone}
      title="Join us at Elevate"
      description="Registration is open for the product keynote."
      isSolid
      action={{
        label: 'RSVP now',
        onClick: () => console.log('RSVP clicked'),
      }}
    />
  ),
  name: 'Alert as an announcement',
  parameters: {
    docs: {
      source: {
        code: `import { Megaphone } from 'lucide-react';
import { Alert } from '@d4ai/x1compoenents/core';

export function AnnouncementAlertExample() {
  return (
    <Alert
      variant="dark"
      icon={Megaphone}
      title="Join us at Elevate"
      description="Registration is open for the product keynote."
      isSolid
      action={{ label: 'RSVP now', onClick: () => console.log('rsvp') }}
    />
  );
}`,
      },
    },
  },
};

export const AlertAsAnOpportunityToUpgrade: Story = {
  render: () => (
    <Alert
      variant="primary"
      icon={Sparkles}
      title="7 days left on your trial"
      description="Upgrade now to keep access to automations and reporting."
      action={{
        label: 'Upgrade now',
        onClick: () => console.log('Upgrade clicked'),
      }}
      onClose={() => console.log('Upgrade alert closed')}
    />
  ),
  name: 'Alert as an opportunity to upgrade',
  parameters: {
    docs: {
      source: {
        code: `import { Sparkles } from 'lucide-react';
import { Alert } from '@d4ai/x1compoenents/core';

export function UpgradeAlertExample() {
  return (
    <Alert
      variant="primary"
      icon={Sparkles}
      title="7 days left on your trial"
      description="Upgrade now to keep access to automations and reporting."
      action={{ label: 'Upgrade now', onClick: () => console.log('upgrade') }}
      onClose={() => console.log('closed')}
    />
  );
}`,
      },
    },
  },
};

export const OverflowText: Story = {
  render: () => (
    <Alert
      variant="info"
      icon={Info}
      title="This is a really long alert message that should wrap cleanly when the available space is narrow"
      description="The alert should remain readable and balanced even when product copy is longer than expected."
      action={{
        label: 'Call to action',
        onClick: () => console.log('Overflow action clicked'),
      }}
    />
  ),
  name: 'Overflow text',
  decorators: [
    (Story) => (
      <div className="w-[320px]">
        <Story />
      </div>
    ),
  ],
  parameters: {
    docs: {
      source: {
        code: `import { Info } from 'lucide-react';
import { Alert } from '@d4ai/x1compoenents/core';

export function OverflowAlertExample() {
  return (
    <div className="max-w-[320px]">
      <Alert
        variant="info"
        icon={Info}
        title="This is a really long alert message that should wrap cleanly when the available space is narrow"
        description="The alert should remain readable and balanced even when product copy is longer than expected."
      />
    </div>
  );
}`,
      },
    },
  },
};
