# Storybook Authoring Guide

Use this guide when creating or improving component stories. The goal is to make Storybook useful for designers, engineers, QA, and product teams, not only as a visual gallery.

The `Core/Alert` stories are the reference pattern for this guide.

## What Good Stories Should Answer

Every component Storybook page should make these clear:

- What does this component do?
- When should it be used?
- What variants or types exist?
- What is the recommended default usage?
- What real product scenarios does it support?
- What edge cases should consumers check?
- What accessibility details matter?
- What code should engineers copy first?

## Recommended Story Order

Use this order for most reusable components:

1. `Overview`
2. `Types` or `Variants`
3. Main feature stories
4. Real use-case stories
5. Edge-case stories
6. `Usage guidelines`

Not every component needs every section, but every component should have `Overview`, variants/states if applicable, and at least one real use-case story.

## Meta Requirements

Each story file should define:

- `title`: category and component name, for example `Core/Alert`.
- `component`: the actual component.
- `tags: ['autodocs']`.
- `parameters.docs.description.component`: short guidance explaining purpose and usage.
- `args`: sensible default props for the controls panel.
- `argTypes`: descriptions and controls for public props.
- A decorator only when it represents realistic usage, such as fixed-width banner content or a constrained container.

Avoid leaving controls undocumented. If a prop cannot be usefully controlled, set `control: false` and still describe it.

## Overview Story

`Overview` is the primary story. It should be the example a consumer can copy first.

The overview should:

- Use the most common component configuration.
- Include one clean `parameters.docs.source.code` example.
- Prefer realistic text over placeholder text.
- Avoid showing every variant at once.
- Include required accessibility props or labels.

Important: if a story uses custom `parameters.docs.source.code`, changing controls will update the preview but not the code block. This is expected Storybook behavior.

### Wiring controls to the Overview preview

`Overview` must always use `render: (args) => <Component {...args} />` — never `render: () =>` with hardcoded props. Using `() =>` breaks the connection between the controls panel and the preview: changing a control updates nothing.

```tsx
// Correct — controls drive the preview
export const Overview: Story = {
  render: (args) => <Component {...args} />,
};

// Wrong — controls panel is disconnected
export const Overview: Story = {
  render: () => <Component variant="primary" size="md" />,
};
```

**When a prop cannot go in args** (e.g. `element: ReactNode`, `icon: React.ElementType`), spread args for all controllable props and hardcode only the non-serialisable prop inside the render:

```tsx
export const Overview: Story = {
  render: (args) => (
    <Tooltip
      {...args}
      element={<IconButton iconName="Settings" aria-label="Settings" variant="ghost" />}
    />
  ),
};
```

Other stories (`Variants`, `Orientations`, use-case stories, etc.) intentionally use `render: () =>` because they are fixed demonstrations — controls are not expected to affect them.

## Types Or Variants Story

Use `Types` or `Variants` to show all semantic variants together.

For variants:

- Use variant names that match the component API.
- Keep intent-color mapping consistent.
- Do not include dead or unsupported variants.
- Use semantic language: success, error, warning, info, primary.
- Avoid inventing colors only for decoration.

## One Configuration Per Story

Each story should show **one thing clearly**. Do not stack multiple configurations in a single story using `<p>` labels as visual dividers — that is a sign the story should be split.

```tsx
// Wrong — two configurations crammed into one story with label dividers
export const Orientations: Story = {
  render: () => (
    <div className="space-y-8">
      <div className="space-y-2">
        <p>Horizontal (default)</p>
        <Tabs data={tabs} orientation="horizontal" />
      </div>
      <div className="space-y-2">
        <p>Vertical</p>
        <Tabs data={tabs} orientation="vertical" />
      </div>
    </div>
  ),
};

// Correct — one story per configuration
export const Vertical: Story = {
  render: () => <Tabs data={tabs} orientation="vertical" />,
};
```

The exception is `UsageGuidelines` and `Types`/`Variants` stories — those intentionally show multiple instances to compare do/avoid patterns or all semantic variants side by side.

## Main Feature Stories

Create focused stories for the major supported features. For example:

- `Alert with button`
- `Alert with footer text`
- `Dismissible alert`
- `With icon`
- `Without icon`
- `Loading state`
- `Disabled state`

These should be named from the user-facing behavior, not from raw prop combinations. Prefer `Alert with button` over `TitleWithDescriptionWithClose`.

## Real Use-Case Stories

Add examples that show when the component appears in real product workflows.

Examples:

- `Alert as an announcement`
- `Alert as an opportunity to upgrade`
- `Form error summary`
- `Empty state with action`
- `Navigation item with badge`
- `Data table with custom cells`

Use domain-realistic copy. This makes Storybook easier to judge visually and easier for product teams to reuse.

## Edge-Case Stories

Every component should include edge cases that are likely to break layout or behavior.

Common edge cases:

- Long text or overflow.
- Narrow container.
- Dense layout.
- Dark theme.
- Empty or minimal content.
- Disabled state.
- Many items.
- Keyboard/focus behavior.

For narrow or overflow stories, use a story-level decorator with a fixed width when that communicates the scenario clearly.

## Usage Guidelines Story

Add a `Usage guidelines` story when the component has meaningful usage rules.

This story can show do/avoid examples using the real component. It should explain:

- When to use the component.
- When to use a different component.
- How many actions are allowed.
- Placement expectations.
- Accessibility expectations.

For example, alerts should be high-signal, usually include one clear action when action is needed, and should not replace toast notifications for routine success feedback.

## Accessibility Guidance

Accessibility should be built into both the component and stories.

Stories should show or document:

- Required accessible labels.
- Keyboard behavior.
- Focus behavior.
- Live region or announcement behavior, if relevant.
- Dismiss button labels.
- Correct semantic roles.

If the story reveals an accessibility problem in the component, fix the component rather than documenting the broken behavior.

## Source Code Blocks

Use a custom `parameters.docs.source.code` block only for the `Overview` story or when the generated source is confusing.

Good source examples:

- Import from the public package path.
- Include only the minimal props needed.
- Use realistic copy.
- Avoid showing many unrelated variants in one code block.

Avoid source examples that do not match what the story is demonstrating.

### Type imports in source code blocks

The source code block is a copy-paste example for consumers. Only import a type if the example explicitly uses it.

**Import the type** when the example has enough props (roughly 4–5+) that grouping them into a typed object makes the example clearer:

```tsx
import { Alert, type AlertProps } from '@d4ai/x1compoenents/core';

const alert: AlertProps = {
  variant: 'warning',
  icon: AlertTriangle,
  title: 'Payment failed',
  description: 'Your card was declined.',
  action: { label: 'Update billing', onClick: () => {} },
  onClose: () => {},
};

return <Alert {...alert} />;
```

**Skip the type import** when the component is used with inline JSX props — TypeScript infers them automatically:

```tsx
import { Button } from '@d4ai/x1compoenents/core';

return (
  <Button variant="primary" size="md" onPress={() => {}}>
    Save changes
  </Button>
);
```

The rule: whichever form a developer would naturally write in their own codebase.

## When to add `name` and story descriptions

**`name` field** — only add when the display name needs to differ from what Storybook auto-generates from the export. Storybook converts camelCase to title case automatically, so use `name` only for sentence-case display names or names with different spacing:

```tsx
export const Vertical: Story = { ... };           // auto-generates "Vertical" — no name needed
export const AllDisabled: Story = {               // auto-generates "All Disabled"
  name: 'All disabled',                           // add name for sentence case
};
export const TabsAsSettingsPage: Story = {        // auto-generates "Tabs As Settings Page"
  name: 'Tabs as settings page',                  // add name for sentence case
};
```

**`parameters.docs.description.story`** — only add when the story demonstrates something non-obvious that the name cannot convey. If the name already explains it, the description is noise.

```tsx
// Name is self-explanatory — no description needed
export const Vertical: Story = {
  render: () => <Tabs data={tabs} orientation="vertical" />,
};

// Non-obvious config — description adds real value
export const IconOnly: Story = {
  render: () => <Tabs data={iconOnlyTabs} />,
  name: 'Icon only',
  parameters: {
    docs: {
      description: {
        story: 'Set `titleIcon` to a Lucide icon name and leave `title` empty.',
      },
    },
  },
};
```

## Naming Rules

Use clear, readable story names:

- Good: `Overview`
- Good: `Types`
- Good: `Alert with button`
- Good: `Overflow text`
- Good: `Usage guidelines`
- Avoid: `TitleWithDescriptionWithClose`
- Avoid: `VariantOne`
- Avoid: `Default2`

Story names should read like documentation headings.

## Controls And Args

Use controls for simple public props:

- `text` for strings.
- `boolean` for flags.
- `select` or `inline-radio` for variants and sizes.
- `number` for numeric values.

Disable controls for props that cannot be edited meaningfully:

- component types such as `icon`.
- callback objects.
- complex render props.
- large object props unless the component is designed around object editing.

## Interaction Tests

Use Storybook `play` functions when behavior is important and stable:

- Button click calls callback.
- Dismiss removes content.
- Keyboard interaction works.
- Focus moves correctly.
- Menu/dialog opens and closes.

Do not add interaction tests just for decoration. Keep them focused on important behavior.

## Visual Style

Stories should use just enough layout to communicate the component.

Prefer:

- Simple width constraints.
- Vertical stacks with consistent gaps.
- Realistic surrounding context only when needed.

Avoid:

- Decorative cards around every story.
- Marketing-style layouts.
- Huge wrapper UI unrelated to the component.
- Placeholder copy everywhere.

## Component Story Checklist

Before considering a component Storybook page complete, check:

- `Overview` exists and is copy-paste friendly.
- Public props have useful `argTypes`.
- Variants/states are shown clearly.
- At least one real use case is shown.
- Important edge cases are covered.
- Accessibility requirements are visible or documented.
- Story names are human-readable.
- No unsupported API values appear in stories.
- Custom source code matches the story.
- `pnpm exec tsc --noEmit --pretty false` passes from `design-system`.
- `pnpm exec biome check <story-file>` passes from `design-system`.
- `pnpm build-storybook --quiet` passes when Storybook behavior changed.

## Minimal Template

### Writing variant and size stories

Write each variant as explicit JSX — no derived type arrays, no `.map()`, no label records. TypeScript already validates every prop value inline, so there is no safety advantage to the extra boilerplate.

```tsx
// Correct — clear, readable, TypeScript validates each variant inline
export const Variants: Story = {
  render: () => (
    <div className="flex gap-3">
      <Button variant="primary">Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="destructive">Destructive</Button>
    </div>
  ),
};

// Wrong — over-engineered; the derived types add boilerplate with no extra safety
type ButtonVariant = NonNullable<ButtonProps['variant']>;
const variants: ButtonVariant[] = ['primary', 'secondary', 'outline', 'ghost', 'destructive'];
const variantLabels: Record<ButtonVariant, string> = { primary: 'Primary', ... };

export const Variants: Story = {
  render: () => (
    <div className="flex gap-3">
      {variants.map((v) => <Button key={v} variant={v}>{variantLabels[v]}</Button>)}
    </div>
  ),
};
```

For `argTypes.options`, list the values inline — no shared array needed:

```tsx
argTypes: {
  variant: {
    control: 'select',
    options: ['primary', 'secondary', 'outline', 'ghost', 'destructive'],
  },
},
```

The component import should not include `type ComponentProps` unless the story explicitly uses it (e.g. annotating a typed object in a source code block).

## Minimal Template

```tsx
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Component } from './index';

const meta: Meta<typeof Component> = {
  title: 'Category/Component',
  component: Component,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: 'Explain what the component does and when to use it.',
      },
    },
  },
  args: {
    // common default props
  },
  argTypes: {
    // public prop controls and descriptions
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Overview: Story = {
  // Always render: (args) => so the controls panel drives the preview
  render: (args) => <Component {...args} />,
  parameters: {
    docs: {
      source: {
        code: `// clean copy-paste example`,
      },
    },
  },
};

export const Types: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      {/* variants or states */}
    </div>
  ),
};

export const UsageGuidelines: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      {/* do/avoid examples */}
    </div>
  ),
};
```
