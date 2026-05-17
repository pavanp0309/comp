import type { Meta, StoryObj } from '@storybook/react-vite';
import { DualList, type DualListItem } from './DualList';

const departmentItems: DualListItem[] = [
  { id: 'engineering', label: 'Engineering' },
  { id: 'design', label: 'Design' },
  { id: 'product', label: 'Product' },
  { id: 'marketing', label: 'Marketing' },
  { id: 'sales', label: 'Sales' },
  { id: 'finance', label: 'Finance' },
  { id: 'legal', label: 'Legal' },
  { id: 'operations', label: 'Operations' },
];

const overviewCode = `import { useState } from 'react';
import { DualList, type DualListItem, type DualListProps } from '@d4ai/x1compoenents/form';

const departments: DualListItem[] = [
  { id: 'engineering', label: 'Engineering' },
  { id: 'design', label: 'Design' },
  { id: 'product', label: 'Product' },
  { id: 'marketing', label: 'Marketing' },
  { id: 'sales', label: 'Sales' },
  { id: 'finance', label: 'Finance' },
  { id: 'legal', label: 'Legal' },
  { id: 'operations', label: 'Operations' },
];

export function DualListExample() {
  const [selected, setSelected] = useState<string[]>(['design']);

  const props: DualListProps = {
    items: departments,
    value: selected,
    onChange: setSelected,
    leftLabel: 'Available departments',
    rightLabel: 'Assigned departments',
    'aria-label': 'Department assignment',
  };

  return <DualList {...props} />;
}`;

const manualMoveCode = `import { DualList, type DualListItem, type DualListProps } from '@d4ai/x1compoenents/form';

const departments: DualListItem[] = [
  // Add your items here.
];

const props: DualListProps = {
  items: departments,
  autoMove: false,
  leftLabel: 'Available departments',
  rightLabel: 'Assigned departments',
};

export function ManualMoveDualListExample() {
  return <DualList {...props} />;
}`;

const searchDisabledCode = `import { DualList, type DualListItem, type DualListProps } from '@d4ai/x1compoenents/form';

const departments: DualListItem[] = [
  // Add your items here.
];

const props: DualListProps = {
  items: departments,
  enableSearch: false,
  defaultValue: ['engineering', 'product'],
};

export function SearchDisabledDualListExample() {
  return <DualList {...props} />;
}`;

const disabledCode = `import { DualList, type DualListItem, type DualListProps } from '@d4ai/x1compoenents/form';

const departments: DualListItem[] = [
  // Add your items here.
];

const props: DualListProps = {
  items: departments,
  disabled: true,
  defaultValue: ['engineering', 'marketing'],
};

export function DisabledDualListExample() {
  return <DualList {...props} />;
}`;

const customLabelsCode = `import { DualList, type DualListItem, type DualListProps } from '@d4ai/x1compoenents/form';

const roles: DualListItem[] = [
  // Add your items here.
];

const props: DualListProps = {
  items: roles,
  leftLabel: 'Available roles',
  rightLabel: 'Assigned roles',
  searchPlaceholder: 'Filter roles...',
  defaultValue: ['product'],
};

export function CustomLabelsDualListExample() {
  return <DualList {...props} />;
}`;

const disabledItemsCode = `import { DualList, type DualListItem, type DualListProps } from '@d4ai/x1compoenents/form';

const departments: DualListItem[] = [
  { id: 'engineering', label: 'Engineering' },
  { id: 'design', label: 'Design', disabled: true },
  { id: 'product', label: 'Product' },
  { id: 'marketing', label: 'Marketing', disabled: true },
  { id: 'sales', label: 'Sales' },
];

const props: DualListProps = {
  items: departments,
  defaultValue: ['design'],
};

export function DisabledItemsDualListExample() {
  return <DualList {...props} />;
}`;

const meta: Meta<typeof DualList> = {
  title: 'Form/DualList',
  component: DualList,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'DualList lets users move items between available and selected lists. Use it for assigning many related items when search, disabled options, or drag-and-drop transfer are useful.',
      },
    },
  },
  args: {
    items: departmentItems,
    leftLabel: 'Available departments',
    rightLabel: 'Assigned departments',
    defaultValue: ['design'],
    enableSearch: true,
    autoMove: true,
    disabled: false,
    onChange: () => {},
    'aria-label': 'Department assignment',
  },
  argTypes: {
    items: {
      control: false,
      description: 'Items shown in the dual list. Each item requires an id and label.',
    },
    value: {
      control: false,
      description: 'Controlled selected item ids.',
    },
    defaultValue: {
      control: false,
      description: 'Initial selected item ids for uncontrolled usage.',
    },
    leftLabel: {
      control: 'text',
      description: 'Heading for the available-items list.',
    },
    rightLabel: {
      control: 'text',
      description: 'Heading for the selected-items list.',
    },
    enableSearch: {
      control: 'boolean',
      description: 'Shows search fields above both lists.',
    },
    searchPlaceholder: {
      control: 'text',
      description: 'Placeholder text for search fields.',
    },
    autoMove: {
      control: 'boolean',
      description:
        'Moves items immediately on selection. Set false to require the transfer buttons.',
    },
    disabled: {
      control: 'boolean',
      description: 'Disables the full control.',
    },
    errorMessage: {
      control: 'text',
      description: 'Optional validation message shown below the control.',
    },
    onChange: {
      control: false,
      description: 'Callback fired with selected item ids when the selection changes.',
    },
    onBlur: {
      control: false,
      description: 'Callback fired when the control loses focus.',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Overview: Story = {
  parameters: {
    docs: {
      source: {
        code: overviewCode,
      },
    },
  },
};

export const ManualMove: Story = {
  args: {
    autoMove: false,
    defaultValue: [],
  },
  name: 'Manual move',
  parameters: {
    docs: {
      description: {
        story: 'Use manual move when users should review highlighted items before transferring.',
      },
      source: {
        code: manualMoveCode,
      },
    },
  },
};

export const SearchDisabled: Story = {
  args: {
    enableSearch: false,
    defaultValue: ['engineering', 'product'],
  },
  name: 'Search disabled',
  parameters: {
    docs: {
      source: {
        code: searchDisabledCode,
      },
    },
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
    defaultValue: ['engineering', 'marketing'],
  },
  parameters: {
    docs: {
      source: {
        code: disabledCode,
      },
    },
  },
};

export const CustomLabels: Story = {
  args: {
    leftLabel: 'Available roles',
    rightLabel: 'Assigned roles',
    searchPlaceholder: 'Filter roles...',
    defaultValue: ['product'],
  },
  name: 'Custom labels',
  parameters: {
    docs: {
      source: {
        code: customLabelsCode,
      },
    },
  },
};

export const WithDisabledItems: Story = {
  args: {
    items: [
      { id: 'engineering', label: 'Engineering' },
      { id: 'design', label: 'Design', disabled: true },
      { id: 'product', label: 'Product' },
      { id: 'marketing', label: 'Marketing', disabled: true },
      { id: 'sales', label: 'Sales' },
    ],
    defaultValue: ['design'],
  },
  name: 'With disabled items',
  parameters: {
    docs: {
      source: {
        code: disabledItemsCode,
      },
    },
  },
};
