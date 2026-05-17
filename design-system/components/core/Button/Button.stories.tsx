import type { Meta, StoryObj } from '@storybook/react-vite';
import { Download, Plus, Save, Trash2 } from 'lucide-react';
import { Button, type ButtonProps } from './Button';

type ButtonVariant = NonNullable<ButtonProps['variant']>;
type ButtonSize = NonNullable<ButtonProps['size']>;

const variants: ButtonVariant[] = ['primary', 'secondary', 'outline', 'ghost', 'destructive'];
const sizes: ButtonSize[] = ['xs', 'sm', 'md', 'lg'];

const variantLabels: Record<ButtonVariant, string> = {
  primary: 'Primary',
  secondary: 'Secondary',
  outline: 'Outline',
  ghost: 'Ghost',
  destructive: 'Destructive',
};

const meta: Meta<typeof Button> = {
  title: 'Core/Button',
  component: Button,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'Buttons trigger user actions. Use `primary` for the single most important action per context, `secondary` or `outline` for supporting actions, `ghost` for low-emphasis inline actions, and `destructive` for irreversible operations. Avoid showing more than one primary button in the same view.',
      },
    },
  },
  args: {
    children: 'Button',
    variant: 'primary',
    size: 'md',
    isDisabled: false,
  },
  argTypes: {
    children: {
      control: 'text',
      description: 'Visible button label or content. Accepts text or a React node with an icon.',
    },
    variant: {
      control: 'select',
      options: variants,
      description:
        'Visual emphasis level and intent. Use `primary` once per context, `destructive` for irreversible actions.',
    },
    size: {
      control: 'inline-radio',
      options: sizes,
      description: 'Predefined size token. `md` is the default for most product surfaces.',
    },
    isDisabled: {
      control: 'boolean',
      description:
        'Disables interaction and applies disabled styles. Preserves focus-ring behavior.',
    },
    onPress: {
      control: false,
      description: 'Callback fired when the button is activated via click, Enter, or Space.',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Overview: Story = {
  args: {
    variant: 'primary',
    size: 'md',
    children: 'Save changes',
    onPress: () => console.log('Button pressed'),
  },
  parameters: {
    docs: {
      source: {
        code: `import { Button } from '@d4ai/x1compoenents/core';

export function SaveButton() {
  return (
    <Button variant="primary" size="md" onPress={() => console.log('pressed')}>
      Save changes
    </Button>
  );
}`,
      },
    },
  },
};

export const Variants: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      {variants.map((variant) => (
        <Button key={variant} variant={variant} onPress={() => console.log(`${variant} pressed`)}>
          {variantLabels[variant]}
        </Button>
      ))}
    </div>
  ),
  name: 'Variants',
  parameters: {
    docs: {
      description: {
        story:
          'All five variants. Use one `primary` per surface; pair it with `secondary` or `outline` for secondary actions.',
      },
      source: {
        code: `import { Button } from '@d4ai/x1compoenents/core';

export function ButtonVariantsExample() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button variant="primary">Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="destructive">Destructive</Button>
    </div>
  );
}`,
      },
    },
  },
};

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-wrap items-end gap-3">
      {sizes.map((size) => (
        <Button key={size} size={size} variant="primary">
          {size.toUpperCase()}
        </Button>
      ))}
    </div>
  ),
  name: 'Sizes',
  parameters: {
    docs: {
      description: {
        story:
          '`xs` for dense toolbars, `sm` for compact rows, `md` for standard surfaces, `lg` for hero CTAs.',
      },
      source: {
        code: `import { Button } from '@d4ai/x1compoenents/core';

export function ButtonSizesExample() {
  return (
    <div className="flex flex-wrap items-end gap-3">
      <Button size="xs">XS</Button>
      <Button size="sm">SM</Button>
      <Button size="md">MD</Button>
      <Button size="lg">LG</Button>
    </div>
  );
}`,
      },
    },
  },
};

export const WithIcon: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Button variant="primary" onPress={() => console.log('save')}>
        <Save className="mr-1.5 h-4 w-4" />
        Save
      </Button>
      <Button variant="secondary" onPress={() => console.log('new')}>
        <Plus className="mr-1.5 h-4 w-4" />
        New record
      </Button>
      <Button variant="outline" onPress={() => console.log('download')}>
        <Download className="mr-1.5 h-4 w-4" />
        Export
      </Button>
      <Button variant="destructive" onPress={() => console.log('delete')}>
        <Trash2 className="mr-1.5 h-4 w-4" />
        Delete
      </Button>
    </div>
  ),
  name: 'With icon',
  parameters: {
    docs: {
      description: {
        story:
          'Pair a 16 px icon with a label using `mr-1.5`. Keep the label — icon-only buttons need a tooltip.',
      },
      source: {
        code: `import { Download, Plus, Save, Trash2 } from 'lucide-react';
import { Button } from '@d4ai/x1compoenents/core';

export function ButtonWithIconExample() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button variant="primary" onPress={() => console.log('save')}>
        <Save className="mr-1.5 h-4 w-4" />
        Save
      </Button>
      <Button variant="secondary" onPress={() => console.log('new')}>
        <Plus className="mr-1.5 h-4 w-4" />
        New record
      </Button>
      <Button variant="outline" onPress={() => console.log('download')}>
        <Download className="mr-1.5 h-4 w-4" />
        Export
      </Button>
      <Button variant="destructive" onPress={() => console.log('delete')}>
        <Trash2 className="mr-1.5 h-4 w-4" />
        Delete
      </Button>
    </div>
  );
}`,
      },
    },
  },
};

export const Disabled: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      {variants.map((variant) => (
        <Button key={variant} variant={variant} isDisabled>
          {variantLabels[variant]}
        </Button>
      ))}
    </div>
  ),
  name: 'Disabled',
  parameters: {
    docs: {
      description: {
        story:
          'Disabled buttons are visible but non-interactive. Prefer showing disabled state over hiding the button; explain why via a tooltip or helper text when the reason is non-obvious.',
      },
      source: {
        code: `import { Button } from '@d4ai/x1compoenents/core';

export function DisabledButtonExample() {
  return (
    <Button variant="primary" isDisabled>
      Save changes
    </Button>
  );
}`,
      },
    },
  },
};

export const ButtonAsDestructiveConfirm: Story = {
  render: () => (
    <div className="rounded-lg border border-border bg-card p-5">
      <p className="mb-1 font-medium text-default">Delete record?</p>
      <p className="mb-4 text-sm text-subtle">This action cannot be undone.</p>
      <div className="flex gap-3">
        <Button variant="outline" onPress={() => console.log('cancel')}>
          Cancel
        </Button>
        <Button variant="destructive" onPress={() => console.log('delete confirmed')}>
          <Trash2 className="mr-1.5 h-4 w-4" />
          Delete record
        </Button>
      </div>
    </div>
  ),
  name: 'Button as destructive confirm',
  parameters: {
    docs: {
      description: {
        story:
          'Use `destructive` only for irreversible actions. Always pair it with a cancel path and a clear consequence statement.',
      },
      source: {
        code: `import { Trash2 } from 'lucide-react';
import { Button } from '@d4ai/x1compoenents/core';

export function DestructiveConfirmActions() {
  return (
    <div className="flex gap-3">
      <Button variant="outline" onPress={() => console.log('cancel')}>
        Cancel
      </Button>
      <Button variant="destructive" onPress={() => console.log('delete confirmed')}>
        <Trash2 className="mr-1.5 h-4 w-4" />
        Delete record
      </Button>
    </div>
  );
}`,
      },
    },
  },
};
