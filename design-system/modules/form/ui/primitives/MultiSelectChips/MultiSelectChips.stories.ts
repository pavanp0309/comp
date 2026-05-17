import type { Meta, StoryObj } from '@storybook/react-vite';
import { type MultiSelectChipProps, MultiSelectChips } from './index';

type ChipItem = NonNullable<MultiSelectChipProps['initialItems']>[number];

const technologyItems: ChipItem[] = [
  { id: 'react', name: 'React' },
  { id: 'typescript', name: 'TypeScript' },
  { id: 'tailwind', name: 'Tailwind CSS' },
  { id: 'nextjs', name: 'Next.js' },
  { id: 'storybook', name: 'Storybook' },
];

const overviewCode = `import { MultiSelectChips, type MultiSelectChipProps } from '@d4ai/x1compoenents/form';

const props: MultiSelectChipProps = {
  label: 'Technologies',
  placeholder: 'Add technology...',
  onUpdate: (items) => console.log(items),
};

export function MultiSelectChipsExample() {
  return <MultiSelectChips {...props} />;
}`;

const existingItemsCode = `import { MultiSelectChips, type MultiSelectChipProps } from '@d4ai/x1compoenents/form';

type ChipItem = NonNullable<MultiSelectChipProps['initialItems']>[number];

const technologies: ChipItem[] = [
  { id: 'react', name: 'React' },
  { id: 'typescript', name: 'TypeScript' },
  { id: 'tailwind', name: 'Tailwind CSS' },
  { id: 'nextjs', name: 'Next.js' },
  { id: 'storybook', name: 'Storybook' },
];

const props: MultiSelectChipProps = {
  label: 'Technologies',
  initialItems: technologies,
  placeholder: 'Add technology...',
};

export function MultiSelectChipsWithItemsExample() {
  return <MultiSelectChips {...props} />;
}`;

const popoverModeCode = `import { MultiSelectChips, type MultiSelectChipProps } from '@d4ai/x1compoenents/form';

const props: MultiSelectChipProps = {
  label: 'Technologies',
  displayMode: 'popover',
  placeholder: 'Add technology...',
};

export function PopoverMultiSelectChipsExample() {
  return <MultiSelectChips {...props} />;
}`;

const meta: Meta<typeof MultiSelectChips> = {
  title: 'Form/MultiSelectChips',
  component: MultiSelectChips,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'MultiSelectChips lets users create and remove free-form selected items as chips. Use it for tags, skills, technologies, or other user-authored token lists.',
      },
    },
  },
  args: {
    label: 'Technologies',
    placeholder: 'Add technology...',
    displayMode: 'inline',
    onUpdate: () => {},
  },
  argTypes: {
    label: {
      control: 'text',
      description: 'Visible label for the chip input.',
    },
    initialItems: {
      control: false,
      description: 'Initial chips shown in the control.',
    },
    displayMode: {
      control: 'inline-radio',
      options: ['inline', 'popover'],
      description: 'Whether chips render inside the input or inside a popover.',
    },
    placeholder: {
      control: 'text',
      description: 'Input placeholder shown while adding a new chip.',
    },
    onUpdate: {
      control: false,
      description: 'Callback fired with the full chip list after add or remove.',
    },
    maxHeight: {
      control: 'text',
      description: 'Max-height utility class for inline chip wrapping.',
    },
    popoverMaxHeight: {
      control: 'text',
      description: 'Max-height utility class for popover chip content.',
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

export const WithExistingItems: Story = {
  args: {
    initialItems: technologyItems,
  },
  name: 'With existing items',
  parameters: {
    docs: {
      source: {
        code: existingItemsCode,
      },
    },
  },
};

export const PopoverMode: Story = {
  args: {
    displayMode: 'popover',
  },
  name: 'Popover mode',
  parameters: {
    docs: {
      source: {
        code: popoverModeCode,
      },
    },
  },
};
