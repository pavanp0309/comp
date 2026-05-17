import type { Meta, StoryObj } from '@storybook/react-vite';
import { Tabs, type TabsItemData } from './index';

const accountTabs: TabsItemData[] = [
  {
    title: 'Overview',
    content: 'Review account health, recent activity, and open follow-ups before making changes.',
  },
  {
    title: 'Users',
    content: 'Manage invited users, team roles, and access requests for this workspace.',
  },
  {
    title: 'Billing',
    content: 'View invoices, payment details, and subscription limits for the current plan.',
  },
];

const overviewCode = `import { Tabs, type TabsItemData } from '@d4ai/x1compoenents/navigation';

const tabs: TabsItemData[] = [
  {
    title: 'Overview',
    content: 'Review account health, recent activity, and open follow-ups.',
  },
  {
    title: 'Users',
    content: 'Manage invited users, team roles, and access requests.',
  },
  {
    title: 'Billing',
    content: 'View invoices, payment details, and subscription limits.',
  },
];

export function TabsExample() {
  return <Tabs data={tabs} />;
}`;

const withIconsCode = `import { Tabs, type TabsItemData } from '@d4ai/x1compoenents/navigation';

const tabs: TabsItemData[] = [
  {
    title: 'Messages',
    titleIcon: 'MessageSquare',
    content: 'Read recent customer conversations and internal notes.',
  },
  {
    title: 'Reports',
    titleIcon: 'ChartNoAxesColumn',
    content: 'Track weekly usage, conversion, and revenue trends.',
  },
  {
    title: 'Settings',
    titleIcon: 'Settings',
    content: 'Configure workspace preferences and notification rules.',
  },
];

export function TabsWithIconsExample() {
  return <Tabs data={tabs} />;
}`;

const iconOnlyCode = `import { Tabs, type TabsItemData } from '@d4ai/x1compoenents/navigation';

const tabs: TabsItemData[] = [
  {
    title: '',
    titleIcon: 'Inbox',
    content: 'Unread requests and conversations.',
  },
  {
    title: '',
    titleIcon: 'CalendarDays',
    content: 'Upcoming launches, meetings, and reviews.',
  },
  {
    title: '',
    titleIcon: 'Info',
    content: 'Workspace details and support information.',
  },
];

export function IconOnlyTabsExample() {
  return <Tabs data={tabs} />;
}`;

const verticalCode = `import { Tabs, type TabsItemData } from '@d4ai/x1compoenents/navigation';

const tabs: TabsItemData[] = [
  // Add your tab items here.
];

export function VerticalTabsExample() {
  return <Tabs data={tabs} orientation="vertical" />;
}`;

const disabledTabCode = `import { Tabs, type TabsItemData } from '@d4ai/x1compoenents/navigation';

const tabs: TabsItemData[] = [
  {
    title: 'Profile',
    content: 'Update display name, contact details, and profile visibility.',
  },
  {
    title: 'Security',
    content: 'Configure password, two-factor authentication, and session controls.',
  },
  {
    title: 'SSO',
    content: 'Single sign-on settings become available on enterprise plans.',
    disabled: true,
  },
];

export function DisabledTabExample() {
  return <Tabs data={tabs} />;
}`;

const allDisabledCode = `import { Tabs, type TabsItemData } from '@d4ai/x1compoenents/navigation';

const tabs: TabsItemData[] = [
  // Add your tab items here.
];

export function DisabledTabsExample() {
  return <Tabs data={tabs} isDisabled />;
}`;

const meta: Meta<typeof Tabs> = {
  title: 'Navigation/Tabs',
  component: Tabs,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div className="w-full max-w-[720px]">
        <Story />
      </div>
    ),
  ],
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'Tabs organize related sections on the same page and let users switch between panels without leaving their current workflow. Use tabs when each panel belongs to the same context and users need quick comparison or repeated access.',
      },
    },
  },
  args: {
    data: accountTabs,
    orientation: 'horizontal',
    isDisabled: false,
  },
  argTypes: {
    data: {
      control: false,
      description:
        'Tab items to render. Each item includes a title, optional lucide icon name, panel content, and optional disabled state.',
    },
    orientation: {
      control: 'select',
      options: ['horizontal', 'vertical'],
      description: 'Layout direction for the tab list.',
    },
    isDisabled: {
      control: 'boolean',
      description: 'Disables the entire tab set.',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Overview: Story = {
  render: (args) => <Tabs {...args} />,
  parameters: {
    docs: {
      source: {
        code: overviewCode,
      },
    },
  },
};

export const WithIcons: Story = {
  render: () => (
    <Tabs
      data={[
        {
          title: 'Messages',
          titleIcon: 'MessageSquare',
          content: 'Read recent customer conversations and internal notes.',
        },
        {
          title: 'Reports',
          titleIcon: 'ChartNoAxesColumn',
          content: 'Track weekly usage, conversion, and revenue trends.',
        },
        {
          title: 'Settings',
          titleIcon: 'Settings',
          content: 'Configure workspace preferences and notification rules.',
        },
      ]}
    />
  ),
  name: 'With icons',
  parameters: {
    docs: {
      source: {
        code: withIconsCode,
      },
    },
  },
};

export const IconOnly: Story = {
  render: () => (
    <Tabs
      data={[
        {
          title: '',
          titleIcon: 'Inbox',
          content: 'Unread requests and conversations.',
        },
        {
          title: '',
          titleIcon: 'CalendarDays',
          content: 'Upcoming launches, meetings, and reviews.',
        },
        {
          title: '',
          titleIcon: 'Info',
          content: 'Workspace details and support information.',
        },
      ]}
    />
  ),
  name: 'Icon only',
  parameters: {
    docs: {
      description: {
        story:
          'Icon-only tabs should be reserved for compact interfaces where the icons are familiar and the surrounding context is clear.',
      },
      source: {
        code: iconOnlyCode,
      },
    },
  },
};

export const Vertical: Story = {
  render: () => (
    <Tabs
      data={[
        {
          title: 'Roadmap',
          content: 'Review planned work by quarter and confirm delivery priorities.',
        },
        {
          title: 'Milestones',
          content: 'Track release checkpoints, owners, and readiness status.',
        },
        {
          title: 'Risks',
          content: 'Monitor blockers that could affect the current launch plan.',
        },
      ]}
      orientation="vertical"
    />
  ),
  parameters: {
    docs: {
      source: {
        code: verticalCode,
      },
    },
  },
};

export const DisabledTab: Story = {
  render: () => (
    <Tabs
      data={[
        {
          title: 'Profile',
          content: 'Update display name, contact details, and profile visibility.',
        },
        {
          title: 'Security',
          content: 'Configure password, two-factor authentication, and session controls.',
        },
        {
          title: 'SSO',
          content: 'Single sign-on settings become available on enterprise plans.',
          disabled: true,
        },
      ]}
    />
  ),
  name: 'Disabled tab',
  parameters: {
    docs: {
      source: {
        code: disabledTabCode,
      },
    },
  },
};

export const AllDisabled: Story = {
  render: () => (
    <Tabs
      data={[
        {
          title: 'Import',
          content: 'Import settings are unavailable while the sync is running.',
        },
        {
          title: 'Mapping',
          content: 'Field mapping is locked until the current import finishes.',
        },
        {
          title: 'Review',
          content: 'Review results after the import completes.',
        },
      ]}
      isDisabled
    />
  ),
  name: 'All disabled',
  parameters: {
    docs: {
      source: {
        code: allDisabledCode,
      },
    },
  },
};
