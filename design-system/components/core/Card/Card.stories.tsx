import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../Button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './Card';

const meta = {
  title: 'Core/Card',
  component: Card,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Surface primitive for grouping related content. Covers both floating cards (elevated) and structural panels (outlined/flat). Compose with CardHeader, CardContent, and CardFooter for consistent layout.',
      },
    },
  },
  args: {
    variant: 'elevated',
    radius: 'lg',
  },
  argTypes: {
    variant: {
      description:
        'Surface style. Elevated for floating cards, outlined/flat for structural panels.',
      control: 'inline-radio',
      options: ['elevated', 'outlined', 'flat', 'ghost'],
    },
    radius: {
      description: 'Corner rounding token.',
      control: 'inline-radio',
      options: ['none', 'sm', 'md', 'lg', 'xl'],
    },
  },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

// ---------------------------------------------------------------------------
// Variants
// ---------------------------------------------------------------------------

export const Overview: Story = {
  render: (args) => (
    <Card {...args} className="w-80">
      <CardHeader>
        <CardTitle>Project summary</CardTitle>
        <CardDescription>Review the current project status and next action.</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-subtle">3 tasks are ready for review.</p>
      </CardContent>
      <CardFooter divided>
        <Button variant="outline">Dismiss</Button>
        <Button>Open project</Button>
      </CardFooter>
    </Card>
  ),
  parameters: {
    docs: {
      source: {
        code: `import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  type CardProps,
} from '@d4ai/x1compoenents/core';

const cardProps: CardProps = {
  variant: 'elevated',
  radius: 'lg',
};

export function CardExample() {
  return (
    <Card {...cardProps} className="w-80">
      <CardHeader>
        <CardTitle>Project summary</CardTitle>
        <CardDescription>Review the current project status and next action.</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-subtle">3 tasks are ready for review.</p>
      </CardContent>
      <CardFooter divided>
        <Button variant="outline">Dismiss</Button>
        <Button>Open project</Button>
      </CardFooter>
    </Card>
  );
}`,
      },
    },
  },
};

export const Outlined: Story = {
  name: 'Outlined',
  args: { variant: 'outlined' },
  render: (args) => (
    <Card {...args} className="w-80">
      <CardHeader>
        <CardTitle>Outlined Card</CardTitle>
        <CardDescription>
          Border only, no shadow. Common for form sections and settings panels.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-subtle">Card body content goes here.</p>
      </CardContent>
    </Card>
  ),
  parameters: {
    docs: {
      source: {
        code: `import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@d4ai/x1compoenents/core';

export function OutlinedCardExample() {
  return (
    <Card variant="outlined" className="w-80">
      <CardHeader>
        <CardTitle>Outlined Card</CardTitle>
        <CardDescription>Common for form sections and settings panels.</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-subtle">Card body content goes here.</p>
      </CardContent>
    </Card>
  );
}`,
      },
    },
  },
};

export const Flat: Story = {
  name: 'Flat',
  args: { variant: 'flat' },
  render: (args) => (
    <Card {...args} className="w-80">
      <CardHeader>
        <CardTitle>Flat Card</CardTitle>
        <CardDescription>
          Soft background, no border. Ideal for inner sections and sidebar areas.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-subtle">Card body content goes here.</p>
      </CardContent>
    </Card>
  ),
  parameters: {
    docs: {
      source: {
        code: `import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@d4ai/x1compoenents/core';

export function FlatCardExample() {
  return (
    <Card variant="flat" className="w-80">
      <CardHeader>
        <CardTitle>Flat Card</CardTitle>
        <CardDescription>Ideal for inner sections and sidebar areas.</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-subtle">Card body content goes here.</p>
      </CardContent>
    </Card>
  );
}`,
      },
    },
  },
};

export const Ghost: Story = {
  name: 'Ghost',
  args: { variant: 'ghost' },
  render: (args) => (
    <Card {...args} className="w-80">
      <CardHeader>
        <CardTitle>Ghost Card</CardTitle>
        <CardDescription>Transparent — structural grouping with no visual chrome.</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-subtle">Card body content goes here.</p>
      </CardContent>
    </Card>
  ),
  parameters: {
    docs: {
      source: {
        code: `import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@d4ai/x1compoenents/core';

export function GhostCardExample() {
  return (
    <Card variant="ghost" className="w-80">
      <CardHeader>
        <CardTitle>Ghost Card</CardTitle>
        <CardDescription>Structural grouping with no visual chrome.</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-subtle">Card body content goes here.</p>
      </CardContent>
    </Card>
  );
}`,
      },
    },
  },
};

// ---------------------------------------------------------------------------
// Composition
// ---------------------------------------------------------------------------

export const WithActions: Story = {
  name: 'Header with Actions',
  render: (args) => (
    <Card {...args} className="w-96">
      <CardHeader className="flex-row items-start justify-between gap-4">
        <div className="flex flex-col gap-1">
          <CardTitle>Account Overview</CardTitle>
          <CardDescription>Manage your personal details and preferences.</CardDescription>
        </div>
        <Button size="sm" variant="outline">
          Edit
        </Button>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-subtle">Content area.</p>
      </CardContent>
    </Card>
  ),
  parameters: {
    docs: {
      source: {
        code: `import { Button, Card, CardContent, CardDescription, CardHeader, CardTitle } from '@d4ai/x1compoenents/core';

export function CardWithHeaderActionExample() {
  return (
    <Card className="w-96">
      <CardHeader className="flex-row items-start justify-between gap-4">
        <div className="flex flex-col gap-1">
          <CardTitle>Account Overview</CardTitle>
          <CardDescription>Manage your personal details and preferences.</CardDescription>
        </div>
        <Button size="sm" variant="outline">Edit</Button>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-subtle">Content area.</p>
      </CardContent>
    </Card>
  );
}`,
      },
    },
  },
};

export const WithFooter: Story = {
  name: 'With Footer',
  render: (args) => (
    <Card {...args} className="w-96">
      <CardHeader>
        <CardTitle>Confirm Action</CardTitle>
        <CardDescription>This change cannot be undone.</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-subtle">Are you sure you want to proceed?</p>
      </CardContent>
      <CardFooter divided>
        <Button variant="outline">Cancel</Button>
        <Button variant="destructive">Delete</Button>
      </CardFooter>
    </Card>
  ),
  parameters: {
    docs: {
      source: {
        code: `import { Button, Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@d4ai/x1compoenents/core';

export function CardWithFooterExample() {
  return (
    <Card className="w-96">
      <CardHeader>
        <CardTitle>Confirm Action</CardTitle>
        <CardDescription>This change cannot be undone.</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-subtle">Are you sure you want to proceed?</p>
      </CardContent>
      <CardFooter divided>
        <Button variant="outline">Cancel</Button>
        <Button variant="destructive">Delete</Button>
      </CardFooter>
    </Card>
  );
}`,
      },
    },
  },
};

export const FooterAlignment: Story = {
  name: 'Footer Alignment',
  render: (args) => (
    <div className="flex flex-col gap-4 w-96">
      {(['start', 'center', 'end', 'between'] as const).map((align) => (
        <Card {...args} key={align}>
          <CardFooter align={align} divided>
            <Button size="sm" variant="outline">
              Secondary
            </Button>
            <Button size="sm">Primary</Button>
          </CardFooter>
        </Card>
      ))}
    </div>
  ),
  parameters: {
    docs: {
      source: {
        code: `import { Button, Card, CardFooter } from '@d4ai/x1compoenents/core';

export function CardFooterAlignmentExample() {
  return (
    <div className="flex w-96 flex-col gap-4">
      {(['start', 'center', 'end', 'between'] as const).map((align) => (
        <Card key={align}>
          <CardFooter align={align} divided>
            <Button size="sm" variant="outline">Secondary</Button>
            <Button size="sm">Primary</Button>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}`,
      },
    },
  },
};

export const FlushContent: Story = {
  name: 'Flush Content',
  render: (args) => (
    <Card {...args} className="w-80 overflow-hidden">
      <CardHeader>
        <CardTitle>Analytics</CardTitle>
        <CardDescription>Full-bleed chart area — no padding.</CardDescription>
      </CardHeader>
      <CardContent flush>
        <div className="h-32 bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
          <span className="text-sm text-subtle">Chart / Image</span>
        </div>
      </CardContent>
    </Card>
  ),
  parameters: {
    docs: {
      source: {
        code: `import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@d4ai/x1compoenents/core';

export function FlushCardContentExample() {
  return (
    <Card className="w-80 overflow-hidden">
      <CardHeader>
        <CardTitle>Analytics</CardTitle>
        <CardDescription>Full-bleed chart area with no padding.</CardDescription>
      </CardHeader>
      <CardContent flush>
        <div className="h-32 bg-primary/10" />
      </CardContent>
    </Card>
  );
}`,
      },
    },
  },
};

// ---------------------------------------------------------------------------
// Panel pattern
// ---------------------------------------------------------------------------

export const PanelPattern: Story = {
  name: 'Panel Pattern',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story:
          'Card covers the panel use case via variant="outlined" + w-full. No separate Panel component needed.',
      },
      source: {
        code: `import { Button, Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@d4ai/x1compoenents/core';

export function PanelCardExample() {
  return (
    <Card variant="outlined" radius="md" className="w-full">
      <CardHeader className="flex-row items-start justify-between gap-4">
        <div className="flex flex-col gap-1">
          <CardTitle>Notification Settings</CardTitle>
          <CardDescription>Control how and when you receive notifications.</CardDescription>
        </div>
        <Button size="sm" variant="ghost">Save</Button>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-subtle">Settings content goes here.</p>
      </CardContent>
      <CardFooter divided align="end">
        <Button variant="outline" size="sm">Reset</Button>
        <Button size="sm">Save changes</Button>
      </CardFooter>
    </Card>
  );
}`,
      },
    },
  },
  render: () => (
    <Card variant="outlined" radius="md" className="w-full">
      <CardHeader className="flex-row items-start justify-between gap-4">
        <div className="flex flex-col gap-1">
          <CardTitle>Notification Settings</CardTitle>
          <CardDescription>Control how and when you receive notifications.</CardDescription>
        </div>
        <Button size="sm" variant="ghost">
          Save
        </Button>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-subtle">Settings content goes here.</p>
      </CardContent>
      <CardFooter divided align="end">
        <Button variant="outline" size="sm">
          Reset
        </Button>
        <Button size="sm">Save changes</Button>
      </CardFooter>
    </Card>
  ),
};

// ---------------------------------------------------------------------------
// Radius showcase
// ---------------------------------------------------------------------------

export const RadiusVariants: Story = {
  name: 'Radius Variants',
  render: () => (
    <div className="flex items-start gap-4">
      {(['none', 'sm', 'md', 'lg', 'xl'] as const).map((r) => (
        <Card key={r} variant="elevated" radius={r} className="w-28">
          <CardContent>
            <p className="text-xs text-center text-subtle">{r}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  ),
  parameters: {
    docs: {
      source: {
        code: `import { Card, CardContent } from '@d4ai/x1compoenents/core';

export function CardRadiusExample() {
  return (
    <div className="flex items-start gap-4">
      {(['none', 'sm', 'md', 'lg', 'xl'] as const).map((radius) => (
        <Card key={radius} variant="elevated" radius={radius} className="w-28">
          <CardContent>
            <p className="text-xs text-center text-subtle">{radius}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}`,
      },
    },
  },
};

// ---------------------------------------------------------------------------
// Playground
// ---------------------------------------------------------------------------

export const Playground: Story = {
  name: 'Playground',
  parameters: {
    docs: {
      description: {
        story: 'Use controls to explore variant and radius combinations.',
      },
      source: {
        code: `import { Button, Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@d4ai/x1compoenents/core';

export function CardPlaygroundExample() {
  return (
    <Card variant="elevated" radius="lg" className="w-80">
      <CardHeader className="flex-row items-start justify-between gap-4">
        <div className="flex flex-col gap-1">
          <CardTitle>Card Title</CardTitle>
          <CardDescription>Supporting description text below the title.</CardDescription>
        </div>
        <Button size="sm" variant="ghost">Action</Button>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-subtle">Body content goes here.</p>
      </CardContent>
      <CardFooter divided>
        <Button variant="outline">Cancel</Button>
        <Button>Confirm</Button>
      </CardFooter>
    </Card>
  );
}`,
      },
    },
  },
  render: (args) => (
    <Card {...args} className="w-80">
      <CardHeader className="flex-row items-start justify-between gap-4">
        <div className="flex flex-col gap-1">
          <CardTitle>Card Title</CardTitle>
          <CardDescription>Supporting description text below the title.</CardDescription>
        </div>
        <Button size="sm" variant="ghost">
          Action
        </Button>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-subtle">Body content goes here.</p>
      </CardContent>
      <CardFooter divided>
        <Button variant="outline">Cancel</Button>
        <Button>Confirm</Button>
      </CardFooter>
    </Card>
  ),
};
