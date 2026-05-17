import{j as e}from"./jsx-runtime-u17CrQMm.js";import{r as N}from"./iframe-C8Le9Kzu.js";import{C as a,a as d,b as o,c as n,d as s,e as i}from"./Card-Bw6bXpJu.js";import{B as t}from"./Button-B6Tw_w99.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-CEmwZijL.js";import"./clsx-B-dksMZM.js";import"./Button-C0IOv5rp.js";import"./utils-RYKozMHl.js";import"./LiveAnnouncer-Cy654hVN.js";import"./Hidden-CH1P8Vzi.js";import"./useFocus-BiT5Gox3.js";import"./usePress-DiUNUHDM.js";import"./useFocusRing-D5p0vdZR.js";import"./index-p1uNkf2V.js";import"./index-ChX4Befs.js";import"./useFocusable-D5gnXe4-.js";const G={title:"Core/Card",component:a,tags:["autodocs"],parameters:{layout:"centered",docs:{description:{component:"Surface primitive for grouping related content. Covers both floating cards (elevated) and structural panels (outlined/flat). Compose with CardHeader, CardContent, and CardFooter for consistent layout."}}},args:{variant:"elevated",radius:"lg"},argTypes:{variant:{description:"Surface style. Elevated for floating cards, outlined/flat for structural panels.",control:"inline-radio",options:["elevated","outlined","flat","ghost"]},radius:{description:"Corner rounding token.",control:"inline-radio",options:["none","sm","md","lg","xl"]}}},c={render:r=>e.jsxs(a,{...r,className:"w-80",children:[e.jsxs(d,{children:[e.jsx(o,{children:"Project summary"}),e.jsx(n,{children:"Review the current project status and next action."})]}),e.jsx(s,{children:e.jsx("p",{className:"text-sm text-subtle",children:"3 tasks are ready for review."})}),e.jsxs(i,{divided:!0,children:[e.jsx(t,{variant:"outline",children:"Dismiss"}),e.jsx(t,{children:"Open project"})]})]}),parameters:{docs:{source:{code:`import {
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
}`}}}},l={name:"Outlined",args:{variant:"outlined"},render:r=>e.jsxs(a,{...r,className:"w-80",children:[e.jsxs(d,{children:[e.jsx(o,{children:"Outlined Card"}),e.jsx(n,{children:"Border only, no shadow. Common for form sections and settings panels."})]}),e.jsx(s,{children:e.jsx("p",{className:"text-sm text-subtle",children:"Card body content goes here."})})]}),parameters:{docs:{source:{code:`import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@d4ai/x1compoenents/core';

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
}`}}}},C={name:"Flat",args:{variant:"flat"},render:r=>e.jsxs(a,{...r,className:"w-80",children:[e.jsxs(d,{children:[e.jsx(o,{children:"Flat Card"}),e.jsx(n,{children:"Soft background, no border. Ideal for inner sections and sidebar areas."})]}),e.jsx(s,{children:e.jsx("p",{className:"text-sm text-subtle",children:"Card body content goes here."})})]}),parameters:{docs:{source:{code:`import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@d4ai/x1compoenents/core';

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
}`}}}},m={name:"Ghost",args:{variant:"ghost"},render:r=>e.jsxs(a,{...r,className:"w-80",children:[e.jsxs(d,{children:[e.jsx(o,{children:"Ghost Card"}),e.jsx(n,{children:"Transparent — structural grouping with no visual chrome."})]}),e.jsx(s,{children:e.jsx("p",{className:"text-sm text-subtle",children:"Card body content goes here."})})]}),parameters:{docs:{source:{code:`import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@d4ai/x1compoenents/core';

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
}`}}}},u={name:"Header with Actions",render:r=>e.jsxs(a,{...r,className:"w-96",children:[e.jsxs(d,{className:"flex-row items-start justify-between gap-4",children:[e.jsxs("div",{className:"flex flex-col gap-1",children:[e.jsx(o,{children:"Account Overview"}),e.jsx(n,{children:"Manage your personal details and preferences."})]}),e.jsx(t,{size:"sm",variant:"outline",children:"Edit"})]}),e.jsx(s,{children:e.jsx("p",{className:"text-sm text-subtle",children:"Content area."})})]}),parameters:{docs:{source:{code:`import { Button, Card, CardContent, CardDescription, CardHeader, CardTitle } from '@d4ai/x1compoenents/core';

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
}`}}}},p={name:"With Footer",render:r=>e.jsxs(a,{...r,className:"w-96",children:[e.jsxs(d,{children:[e.jsx(o,{children:"Confirm Action"}),e.jsx(n,{children:"This change cannot be undone."})]}),e.jsx(s,{children:e.jsx("p",{className:"text-sm text-subtle",children:"Are you sure you want to proceed?"})}),e.jsxs(i,{divided:!0,children:[e.jsx(t,{variant:"outline",children:"Cancel"}),e.jsx(t,{variant:"destructive",children:"Delete"})]})]}),parameters:{docs:{source:{code:`import { Button, Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@d4ai/x1compoenents/core';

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
}`}}}},x={name:"Footer Alignment",render:r=>e.jsx("div",{className:"flex flex-col gap-4 w-96",children:["start","center","end","between"].map(y=>N.createElement(a,{...r,key:y},e.jsxs(i,{align:y,divided:!0,children:[e.jsx(t,{size:"sm",variant:"outline",children:"Secondary"}),e.jsx(t,{size:"sm",children:"Primary"})]})))}),parameters:{docs:{source:{code:`import { Button, Card, CardFooter } from '@d4ai/x1compoenents/core';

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
}`}}}},g={name:"Flush Content",render:r=>e.jsxs(a,{...r,className:"w-80 overflow-hidden",children:[e.jsxs(d,{children:[e.jsx(o,{children:"Analytics"}),e.jsx(n,{children:"Full-bleed chart area — no padding."})]}),e.jsx(s,{flush:!0,children:e.jsx("div",{className:"h-32 bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center",children:e.jsx("span",{className:"text-sm text-subtle",children:"Chart / Image"})})})]}),parameters:{docs:{source:{code:`import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@d4ai/x1compoenents/core';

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
}`}}}},h={name:"Panel Pattern",parameters:{layout:"padded",docs:{description:{story:'Card covers the panel use case via variant="outlined" + w-full. No separate Panel component needed.'},source:{code:`import { Button, Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@d4ai/x1compoenents/core';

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
}`}}},render:()=>e.jsxs(a,{variant:"outlined",radius:"md",className:"w-full",children:[e.jsxs(d,{className:"flex-row items-start justify-between gap-4",children:[e.jsxs("div",{className:"flex flex-col gap-1",children:[e.jsx(o,{children:"Notification Settings"}),e.jsx(n,{children:"Control how and when you receive notifications."})]}),e.jsx(t,{size:"sm",variant:"ghost",children:"Save"})]}),e.jsx(s,{children:e.jsx("p",{className:"text-sm text-subtle",children:"Settings content goes here."})}),e.jsxs(i,{divided:!0,align:"end",children:[e.jsx(t,{variant:"outline",size:"sm",children:"Reset"}),e.jsx(t,{size:"sm",children:"Save changes"})]})]})},v={name:"Radius Variants",render:()=>e.jsx("div",{className:"flex items-start gap-4",children:["none","sm","md","lg","xl"].map(r=>e.jsx(a,{variant:"elevated",radius:r,className:"w-28",children:e.jsx(s,{children:e.jsx("p",{className:"text-xs text-center text-subtle",children:r})})},r))}),parameters:{docs:{source:{code:`import { Card, CardContent } from '@d4ai/x1compoenents/core';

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
}`}}}},f={name:"Playground",parameters:{docs:{description:{story:"Use controls to explore variant and radius combinations."},source:{code:`import { Button, Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@d4ai/x1compoenents/core';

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
}`}}},render:r=>e.jsxs(a,{...r,className:"w-80",children:[e.jsxs(d,{className:"flex-row items-start justify-between gap-4",children:[e.jsxs("div",{className:"flex flex-col gap-1",children:[e.jsx(o,{children:"Card Title"}),e.jsx(n,{children:"Supporting description text below the title."})]}),e.jsx(t,{size:"sm",variant:"ghost",children:"Action"})]}),e.jsx(s,{children:e.jsx("p",{className:"text-sm text-subtle",children:"Body content goes here."})}),e.jsxs(i,{divided:!0,children:[e.jsx(t,{variant:"outline",children:"Cancel"}),e.jsx(t,{children:"Confirm"})]})]})};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: args => <Card {...args} className="w-80">\r
      <CardHeader>\r
        <CardTitle>Project summary</CardTitle>\r
        <CardDescription>Review the current project status and next action.</CardDescription>\r
      </CardHeader>\r
      <CardContent>\r
        <p className="text-sm text-subtle">3 tasks are ready for review.</p>\r
      </CardContent>\r
      <CardFooter divided>\r
        <Button variant="outline">Dismiss</Button>\r
        <Button>Open project</Button>\r
      </CardFooter>\r
    </Card>,
  parameters: {
    docs: {
      source: {
        code: \`import {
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
}\`
      }
    }
  }
}`,...c.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: 'Outlined',
  args: {
    variant: 'outlined'
  },
  render: args => <Card {...args} className="w-80">\r
      <CardHeader>\r
        <CardTitle>Outlined Card</CardTitle>\r
        <CardDescription>\r
          Border only, no shadow. Common for form sections and settings panels.\r
        </CardDescription>\r
      </CardHeader>\r
      <CardContent>\r
        <p className="text-sm text-subtle">Card body content goes here.</p>\r
      </CardContent>\r
    </Card>,
  parameters: {
    docs: {
      source: {
        code: \`import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@d4ai/x1compoenents/core';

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
}\`
      }
    }
  }
}`,...l.parameters?.docs?.source}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  name: 'Flat',
  args: {
    variant: 'flat'
  },
  render: args => <Card {...args} className="w-80">\r
      <CardHeader>\r
        <CardTitle>Flat Card</CardTitle>\r
        <CardDescription>\r
          Soft background, no border. Ideal for inner sections and sidebar areas.\r
        </CardDescription>\r
      </CardHeader>\r
      <CardContent>\r
        <p className="text-sm text-subtle">Card body content goes here.</p>\r
      </CardContent>\r
    </Card>,
  parameters: {
    docs: {
      source: {
        code: \`import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@d4ai/x1compoenents/core';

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
}\`
      }
    }
  }
}`,...C.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: 'Ghost',
  args: {
    variant: 'ghost'
  },
  render: args => <Card {...args} className="w-80">\r
      <CardHeader>\r
        <CardTitle>Ghost Card</CardTitle>\r
        <CardDescription>Transparent — structural grouping with no visual chrome.</CardDescription>\r
      </CardHeader>\r
      <CardContent>\r
        <p className="text-sm text-subtle">Card body content goes here.</p>\r
      </CardContent>\r
    </Card>,
  parameters: {
    docs: {
      source: {
        code: \`import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@d4ai/x1compoenents/core';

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
}\`
      }
    }
  }
}`,...m.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: 'Header with Actions',
  render: args => <Card {...args} className="w-96">\r
      <CardHeader className="flex-row items-start justify-between gap-4">\r
        <div className="flex flex-col gap-1">\r
          <CardTitle>Account Overview</CardTitle>\r
          <CardDescription>Manage your personal details and preferences.</CardDescription>\r
        </div>\r
        <Button size="sm" variant="outline">\r
          Edit\r
        </Button>\r
      </CardHeader>\r
      <CardContent>\r
        <p className="text-sm text-subtle">Content area.</p>\r
      </CardContent>\r
    </Card>,
  parameters: {
    docs: {
      source: {
        code: \`import { Button, Card, CardContent, CardDescription, CardHeader, CardTitle } from '@d4ai/x1compoenents/core';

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
}\`
      }
    }
  }
}`,...u.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: 'With Footer',
  render: args => <Card {...args} className="w-96">\r
      <CardHeader>\r
        <CardTitle>Confirm Action</CardTitle>\r
        <CardDescription>This change cannot be undone.</CardDescription>\r
      </CardHeader>\r
      <CardContent>\r
        <p className="text-sm text-subtle">Are you sure you want to proceed?</p>\r
      </CardContent>\r
      <CardFooter divided>\r
        <Button variant="outline">Cancel</Button>\r
        <Button variant="destructive">Delete</Button>\r
      </CardFooter>\r
    </Card>,
  parameters: {
    docs: {
      source: {
        code: \`import { Button, Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@d4ai/x1compoenents/core';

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
}\`
      }
    }
  }
}`,...p.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: 'Footer Alignment',
  render: args => <div className="flex flex-col gap-4 w-96">\r
      {(['start', 'center', 'end', 'between'] as const).map(align => <Card {...args} key={align}>\r
          <CardFooter align={align} divided>\r
            <Button size="sm" variant="outline">\r
              Secondary\r
            </Button>\r
            <Button size="sm">Primary</Button>\r
          </CardFooter>\r
        </Card>)}\r
    </div>,
  parameters: {
    docs: {
      source: {
        code: \`import { Button, Card, CardFooter } from '@d4ai/x1compoenents/core';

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
}\`
      }
    }
  }
}`,...x.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: 'Flush Content',
  render: args => <Card {...args} className="w-80 overflow-hidden">\r
      <CardHeader>\r
        <CardTitle>Analytics</CardTitle>\r
        <CardDescription>Full-bleed chart area — no padding.</CardDescription>\r
      </CardHeader>\r
      <CardContent flush>\r
        <div className="h-32 bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">\r
          <span className="text-sm text-subtle">Chart / Image</span>\r
        </div>\r
      </CardContent>\r
    </Card>,
  parameters: {
    docs: {
      source: {
        code: \`import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@d4ai/x1compoenents/core';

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
}\`
      }
    }
  }
}`,...g.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: 'Panel Pattern',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'Card covers the panel use case via variant="outlined" + w-full. No separate Panel component needed.'
      },
      source: {
        code: \`import { Button, Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@d4ai/x1compoenents/core';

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
}\`
      }
    }
  },
  render: () => <Card variant="outlined" radius="md" className="w-full">\r
      <CardHeader className="flex-row items-start justify-between gap-4">\r
        <div className="flex flex-col gap-1">\r
          <CardTitle>Notification Settings</CardTitle>\r
          <CardDescription>Control how and when you receive notifications.</CardDescription>\r
        </div>\r
        <Button size="sm" variant="ghost">\r
          Save\r
        </Button>\r
      </CardHeader>\r
      <CardContent>\r
        <p className="text-sm text-subtle">Settings content goes here.</p>\r
      </CardContent>\r
      <CardFooter divided align="end">\r
        <Button variant="outline" size="sm">\r
          Reset\r
        </Button>\r
        <Button size="sm">Save changes</Button>\r
      </CardFooter>\r
    </Card>
}`,...h.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: 'Radius Variants',
  render: () => <div className="flex items-start gap-4">\r
      {(['none', 'sm', 'md', 'lg', 'xl'] as const).map(r => <Card key={r} variant="elevated" radius={r} className="w-28">\r
          <CardContent>\r
            <p className="text-xs text-center text-subtle">{r}</p>\r
          </CardContent>\r
        </Card>)}\r
    </div>,
  parameters: {
    docs: {
      source: {
        code: \`import { Card, CardContent } from '@d4ai/x1compoenents/core';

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
}\`
      }
    }
  }
}`,...v.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: 'Playground',
  parameters: {
    docs: {
      description: {
        story: 'Use controls to explore variant and radius combinations.'
      },
      source: {
        code: \`import { Button, Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@d4ai/x1compoenents/core';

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
}\`
      }
    }
  },
  render: args => <Card {...args} className="w-80">\r
      <CardHeader className="flex-row items-start justify-between gap-4">\r
        <div className="flex flex-col gap-1">\r
          <CardTitle>Card Title</CardTitle>\r
          <CardDescription>Supporting description text below the title.</CardDescription>\r
        </div>\r
        <Button size="sm" variant="ghost">\r
          Action\r
        </Button>\r
      </CardHeader>\r
      <CardContent>\r
        <p className="text-sm text-subtle">Body content goes here.</p>\r
      </CardContent>\r
      <CardFooter divided>\r
        <Button variant="outline">Cancel</Button>\r
        <Button>Confirm</Button>\r
      </CardFooter>\r
    </Card>
}`,...f.parameters?.docs?.source}}};const W=["Overview","Outlined","Flat","Ghost","WithActions","WithFooter","FooterAlignment","FlushContent","PanelPattern","RadiusVariants","Playground"];export{C as Flat,g as FlushContent,x as FooterAlignment,m as Ghost,l as Outlined,c as Overview,h as PanelPattern,f as Playground,v as RadiusVariants,u as WithActions,p as WithFooter,W as __namedExportsOrder,G as default};
