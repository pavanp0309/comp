import type { Meta, StoryObj } from '@storybook/react-vite';
import { MultiSelect, type MultiSelectItem } from './MultiSelect';

type SelectableMultiSelectItem = MultiSelectItem & { selected?: boolean };

const categoryItems: MultiSelectItem[] = [
  { id: 'electronics', name: 'Electronics' },
  { id: 'furniture', name: 'Furniture' },
  { id: 'sports', name: 'Sports & Outdoors' },
  { id: 'clothing', name: 'Clothing' },
  { id: 'books', name: 'Books' },
  { id: 'toys', name: 'Toys & Games' },
  { id: 'automotive', name: 'Automotive' },
  { id: 'garden', name: 'Garden & Tools' },
];

const preselectedItems: SelectableMultiSelectItem[] = categoryItems.map((item, index) => ({
  ...item,
  selected: index < 2,
}));

const overviewCode = `import { useState } from 'react';
import {
  MultiSelect,
  type MultiSelectItem,
  type MultiSelectProps,
} from '@d4ai/x1compoenents/form';

const categories: MultiSelectItem[] = [
  { id: 'electronics', name: 'Electronics' },
  { id: 'furniture', name: 'Furniture' },
  { id: 'sports', name: 'Sports & Outdoors' },
  { id: 'clothing', name: 'Clothing' },
  { id: 'books', name: 'Books' },
  { id: 'toys', name: 'Toys & Games' },
  { id: 'automotive', name: 'Automotive' },
  { id: 'garden', name: 'Garden & Tools' },
];

export function MultiSelectExample() {
  const [selected, setSelected] = useState<MultiSelectItem[]>([]);

  const props: MultiSelectProps = {
    items: categories,
    placeholder: 'Select categories...',
    'aria-label': 'Category multiselect',
    onValueChange: setSelected,
  };

  return <MultiSelect {...props} />;
}`;

const preselectedCode = `import {
  MultiSelect,
  type MultiSelectItem,
  type MultiSelectProps,
} from '@d4ai/x1compoenents/form';

type SelectableMultiSelectItem = MultiSelectItem & { selected?: boolean };

const categories: SelectableMultiSelectItem[] = [
  { id: 'electronics', name: 'Electronics', selected: true },
  { id: 'furniture', name: 'Furniture', selected: true },
  { id: 'sports', name: 'Sports & Outdoors' },
];

const props: MultiSelectProps = {
  items: categories,
  placeholder: 'Select categories...',
  'aria-label': 'Category multiselect',
};

export function PreselectedMultiSelectExample() {
  return <MultiSelect {...props} />;
}`;

const searchCode = `import {
  MultiSelect,
  type MultiSelectItem,
  type MultiSelectProps,
} from '@d4ai/x1compoenents/form';

const categories: MultiSelectItem[] = [
  // Add your options here.
];

const props: MultiSelectProps = {
  items: categories,
  enableSearch: true,
  placeholder: 'Search categories...',
  'aria-label': 'Category multiselect',
};

export function SearchableMultiSelectExample() {
  return <MultiSelect {...props} />;
}`;

const asyncCode = `import {
  MultiSelect,
  type MultiSelectItem,
  type MultiSelectProps,
} from '@d4ai/x1compoenents/form';

interface RemoteUser {
  id: number;
  firstName: string;
  lastName: string;
}

const props: MultiSelectProps = {
  label: 'Search Users',
  placeholder: 'Type to search employees...',
  enableSearch: true,
  asyncConfig: {
    minChars: 2,
    debounceMs: 300,
    fetchOptions: async (query) => {
      const response = await fetch(\`https://dummyjson.com/users/search?q=\${query}\`);
      const data: { users: RemoteUser[] } = await response.json();

      return data.users.map<MultiSelectItem>((user) => ({
        id: user.id.toString(),
        name: \`\${user.firstName} \${user.lastName}\`,
      }));
    },
  },
};

export function AsyncMultiSelectExample() {
  return <MultiSelect {...props} />;
}`;

const meta: Meta<typeof MultiSelect> = {
  title: 'Form/MultiSelect',
  component: MultiSelect,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'MultiSelect lets users choose multiple options from a popover list. Use it when selected items should stay visible as removable chips inside the trigger.',
      },
    },
  },
  decorators: [
    (Story) => (
      <div className="w-80">
        <Story />
      </div>
    ),
  ],
  args: {
    items: categoryItems,
    placeholder: 'Select categories...',
    'aria-label': 'Category multiselect',
    enableSearch: false,
    allowSelectAll: false,
    disabled: false,
    onValueChange: () => {},
  },
  argTypes: {
    items: {
      control: false,
      description: 'Options displayed in the list. Each item requires an id and name.',
    },
    placeholder: {
      control: 'text',
      description: 'Placeholder shown when no items are selected.',
    },
    label: {
      control: 'text',
      description: 'Optional visible field label.',
    },
    enableSearch: {
      control: 'boolean',
      description: 'Allows typing in the trigger to filter options.',
    },
    allowSelectAll: {
      control: 'boolean',
      description: 'Shows a select-all option for the filtered items.',
    },
    disabled: {
      control: 'boolean',
      description: 'Disables interaction with the control.',
    },
    isInvalid: {
      control: 'boolean',
      description: 'Applies invalid styling and exposes invalid state to assistive tech.',
    },
    errorMessage: {
      control: 'text',
      description: 'Validation message shown below the field.',
    },
    asyncConfig: {
      control: false,
      description: 'Async option loading configuration.',
    },
    onValueChange: {
      control: false,
      description: 'Callback fired with the selected items.',
    },
    onBlur: {
      control: false,
      description: 'Callback fired when the popover closes.',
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

export const WithPreselected: Story = {
  args: {
    items: preselectedItems,
  },
  name: 'With preselected',
  parameters: {
    docs: {
      source: {
        code: preselectedCode,
      },
    },
  },
};

export const WithSearch: Story = {
  args: {
    enableSearch: true,
    placeholder: 'Search categories...',
  },
  name: 'With search',
  parameters: {
    docs: {
      source: {
        code: searchCode,
      },
    },
  },
};

export const WithSelectAll: Story = {
  args: {
    allowSelectAll: true,
  },
  name: 'With select all',
};

export const Disabled: Story = {
  args: {
    disabled: true,
    items: preselectedItems,
  },
};

export const InvalidState: Story = {
  args: {
    isInvalid: true,
    errorMessage: 'Please select at least one category.',
  },
  name: 'Invalid state',
};

export const AsyncSearch: Story = {
  args: {
    label: 'Search Users',
    placeholder: 'Type to search employees...',
    enableSearch: true,
    asyncConfig: {
      minChars: 2,
      debounceMs: 300,
      fetchOptions: async (query) => {
        const response = await fetch(`https://dummyjson.com/users/search?q=${query}`);
        const data: { users: Array<{ id: number; firstName: string; lastName: string }> } =
          await response.json();

        return data.users.map((user) => ({
          id: user.id.toString(),
          name: `${user.firstName} ${user.lastName}`,
        }));
      },
    },
    onValueChange: () => {},
  },
  name: 'Async search',
  parameters: {
    docs: {
      source: {
        code: asyncCode,
      },
    },
  },
};
