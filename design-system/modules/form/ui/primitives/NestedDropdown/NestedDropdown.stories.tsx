import type { Meta, StoryObj } from '@storybook/react-vite';
import { NestedDropdown, type NestedDropdownProps } from './index';

type NestedDropdownData = NestedDropdownProps['data'];

const teamData: NestedDropdownData = [
  {
    id: 'engineering',
    name: 'Engineering',
    children: [
      { id: 'frontend', name: 'Frontend' },
      {
        id: 'backend',
        name: 'Backend',
        children: [
          { id: 'node', name: 'Node.js' },
          { id: 'python', name: 'Python' },
        ],
      },
    ],
  },
  {
    id: 'design',
    name: 'Design',
    children: [
      { id: 'ui-design', name: 'UI Design' },
      { id: 'ux-research', name: 'UX Research' },
    ],
  },
];

const documentationData: NestedDropdownData = [
  { id: 'portal', name: 'External Portal', href: 'https://google.com' },
  {
    id: 'docs',
    name: 'Docs Section',
    children: [
      { id: 'getting-started', name: 'Getting Started', href: '#' },
      { id: 'advanced-usage', name: 'Advanced Usage', href: '#' },
    ],
  },
];

const overviewCode = `import { NestedDropdown, type NestedDropdownProps } from '@d4ai/x1compoenents/form';

const data: NestedDropdownProps['data'] = [
  {
    id: 'engineering',
    name: 'Engineering',
    children: [
      { id: 'frontend', name: 'Frontend' },
      {
        id: 'backend',
        name: 'Backend',
        children: [
          { id: 'node', name: 'Node.js' },
          { id: 'python', name: 'Python' },
        ],
      },
    ],
  },
  {
    id: 'design',
    name: 'Design',
    children: [
      { id: 'ui-design', name: 'UI Design' },
      { id: 'ux-research', name: 'UX Research' },
    ],
  },
];

const props: NestedDropdownProps = {
  data,
  selectionMode: 'single',
  showCheckbox: false,
  onSelect: (selectedIds) => console.log(selectedIds),
};

export function NestedDropdownExample() {
  return (
    <div className="w-[300px]">
      <NestedDropdown {...props} />
    </div>
  );
}`;

const linksCode = `import { NestedDropdown, type NestedDropdownProps } from '@d4ai/x1compoenents/form';

const data: NestedDropdownProps['data'] = [
  { id: 'portal', name: 'External Portal', href: 'https://google.com' },
  {
    id: 'docs',
    name: 'Docs Section',
    children: [
      { id: 'getting-started', name: 'Getting Started', href: '#' },
      { id: 'advanced-usage', name: 'Advanced Usage', href: '#' },
    ],
  },
];

const props: NestedDropdownProps = {
  data,
  selectionMode: 'single',
};

export function NestedDropdownLinksExample() {
  return <NestedDropdown {...props} />;
}`;

const multiSelectCode = `import { NestedDropdown, type NestedDropdownProps } from '@d4ai/x1compoenents/form';

const data: NestedDropdownProps['data'] = [
  // Add nested items here.
];

const props: NestedDropdownProps = {
  data,
  selectionMode: 'multiple',
  showCheckbox: true,
};

export function MultiSelectNestedDropdownExample() {
  return <NestedDropdown {...props} />;
}`;

const popoverCode = `import { NestedDropdown, type NestedDropdownProps } from '@d4ai/x1compoenents/form';

const data: NestedDropdownProps['data'] = [
  // Add nested items here.
];

const props: NestedDropdownProps = {
  data,
  showInPopover: true,
  triggerLabel: 'Select items',
  selectionMode: 'multiple',
  showCheckbox: true,
};

export function PopoverNestedDropdownExample() {
  return <NestedDropdown {...props} />;
}`;

const meta: Meta<typeof NestedDropdown> = {
  title: 'Form/Nested Dropdown',
  component: NestedDropdown,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'NestedDropdown displays hierarchical options as a selectable tree. Use it when users need to choose from grouped or nested categories, either inline or from a popover trigger.',
      },
    },
  },
  args: {
    data: teamData,
    selectionMode: 'single',
    showCheckbox: false,
    showInPopover: false,
    triggerLabel: 'Select items',
    onSelect: () => {},
  },
  argTypes: {
    data: {
      control: false,
      description: 'Tree data to render. Items can include children or href links.',
    },
    selectionMode: {
      control: 'inline-radio',
      options: ['single', 'multiple'],
      description: 'Allows one or multiple selected tree items.',
    },
    selectedIds: {
      control: false,
      description: 'Controlled selected item ids.',
    },
    showCheckbox: {
      control: 'boolean',
      description: 'Shows checkbox controls beside each selectable item.',
    },
    showInPopover: {
      control: 'boolean',
      description: 'Renders the tree inside a popover opened by a trigger button.',
    },
    triggerLabel: {
      control: 'text',
      description: 'Button label used when showInPopover is enabled.',
    },
    onSelect: {
      control: false,
      description: 'Callback fired with selected item ids when selection changes.',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Overview: Story = {
  render: (args) => (
    <div className="w-[300px]">
      <NestedDropdown {...args} />
    </div>
  ),
  parameters: {
    docs: {
      source: {
        code: overviewCode,
      },
    },
  },
};

export const WithLinks: Story = {
  args: {
    data: documentationData,
  },
  render: (args) => (
    <div className="w-[300px]">
      <NestedDropdown {...args} />
    </div>
  ),
  name: 'With links',
  parameters: {
    docs: {
      source: {
        code: linksCode,
      },
    },
  },
};

export const MultipleSelection: Story = {
  args: {
    selectionMode: 'multiple',
    showCheckbox: true,
  },
  render: (args) => (
    <div className="w-[300px]">
      <NestedDropdown {...args} />
    </div>
  ),
  name: 'Multiple selection',
  parameters: {
    docs: {
      source: {
        code: multiSelectCode,
      },
    },
  },
};

export const PopoverMenu: Story = {
  args: {
    showInPopover: true,
    triggerLabel: 'Select items',
    selectionMode: 'multiple',
    showCheckbox: true,
  },
  render: (args) => (
    <div className="w-[320px]">
      <NestedDropdown {...args} />
    </div>
  ),
  name: 'Popover menu',
  parameters: {
    docs: {
      source: {
        code: popoverCode,
      },
    },
  },
};
