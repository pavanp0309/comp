import{j as e}from"./jsx-runtime-u17CrQMm.js";import{B as r}from"./Button-B6Tw_w99.js";import{T as d}from"./trash-2-BBSuPD8V.js";import{S as p,D as v}from"./save-C8GOtKmh.js";import{P as B}from"./plus-D5VzJAM2.js";import"./iframe-C8Le9Kzu.js";import"./preload-helper-PPVm8Dsz.js";import"./Button-C0IOv5rp.js";import"./utils-RYKozMHl.js";import"./clsx-B-dksMZM.js";import"./LiveAnnouncer-Cy654hVN.js";import"./Hidden-CH1P8Vzi.js";import"./useFocus-BiT5Gox3.js";import"./usePress-DiUNUHDM.js";import"./useFocusRing-D5p0vdZR.js";import"./index-p1uNkf2V.js";import"./index-ChX4Befs.js";import"./useFocusable-D5gnXe4-.js";import"./cn-CEmwZijL.js";import"./createLucideIcon-DAqQKCFp.js";const l=["primary","secondary","outline","ghost","destructive"],m=["xs","sm","md","lg"],u={primary:"Primary",secondary:"Secondary",outline:"Outline",ghost:"Ghost",destructive:"Destructive"},k={title:"Core/Button",component:r,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Buttons trigger user actions. Use `primary` for the single most important action per context, `secondary` or `outline` for supporting actions, `ghost` for low-emphasis inline actions, and `destructive` for irreversible operations. Avoid showing more than one primary button in the same view."}}},args:{children:"Button",variant:"primary",size:"md",isDisabled:!1},argTypes:{children:{control:"text",description:"Visible button label or content. Accepts text or a React node with an icon."},variant:{control:"select",options:l,description:"Visual emphasis level and intent. Use `primary` once per context, `destructive` for irreversible actions."},size:{control:"inline-radio",options:m,description:"Predefined size token. `md` is the default for most product surfaces."},isDisabled:{control:"boolean",description:"Disables interaction and applies disabled styles. Preserves focus-ring behavior."},onPress:{control:!1,description:"Callback fired when the button is activated via click, Enter, or Space."}}},o={args:{variant:"primary",size:"md",children:"Save changes",onPress:()=>console.log("Button pressed")},parameters:{docs:{source:{code:`import { Button } from '@d4ai/x1compoenents/core';

export function SaveButton() {
  return (
    <Button variant="primary" size="md" onPress={() => console.log('pressed')}>
      Save changes
    </Button>
  );
}`}}}},s={render:()=>e.jsx("div",{className:"flex flex-wrap items-center gap-3",children:l.map(t=>e.jsx(r,{variant:t,onPress:()=>console.log(`${t} pressed`),children:u[t]},t))}),name:"Variants",parameters:{docs:{description:{story:"All five variants. Use one `primary` per surface; pair it with `secondary` or `outline` for secondary actions."},source:{code:`import { Button } from '@d4ai/x1compoenents/core';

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
}`}}}},n={render:()=>e.jsx("div",{className:"flex flex-wrap items-end gap-3",children:m.map(t=>e.jsx(r,{size:t,variant:"primary",children:t.toUpperCase()},t))}),name:"Sizes",parameters:{docs:{description:{story:"`xs` for dense toolbars, `sm` for compact rows, `md` for standard surfaces, `lg` for hero CTAs."},source:{code:`import { Button } from '@d4ai/x1compoenents/core';

export function ButtonSizesExample() {
  return (
    <div className="flex flex-wrap items-end gap-3">
      <Button size="xs">XS</Button>
      <Button size="sm">SM</Button>
      <Button size="md">MD</Button>
      <Button size="lg">LG</Button>
    </div>
  );
}`}}}},a={render:()=>e.jsxs("div",{className:"flex flex-wrap items-center gap-3",children:[e.jsxs(r,{variant:"primary",onPress:()=>console.log("save"),children:[e.jsx(p,{className:"mr-1.5 h-4 w-4"}),"Save"]}),e.jsxs(r,{variant:"secondary",onPress:()=>console.log("new"),children:[e.jsx(B,{className:"mr-1.5 h-4 w-4"}),"New record"]}),e.jsxs(r,{variant:"outline",onPress:()=>console.log("download"),children:[e.jsx(v,{className:"mr-1.5 h-4 w-4"}),"Export"]}),e.jsxs(r,{variant:"destructive",onPress:()=>console.log("delete"),children:[e.jsx(d,{className:"mr-1.5 h-4 w-4"}),"Delete"]})]}),name:"With icon",parameters:{docs:{description:{story:"Pair a 16 px icon with a label using `mr-1.5`. Keep the label — icon-only buttons need a tooltip."},source:{code:`import { Download, Plus, Save, Trash2 } from 'lucide-react';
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
}`}}}},i={render:()=>e.jsx("div",{className:"flex flex-wrap items-center gap-3",children:l.map(t=>e.jsx(r,{variant:t,isDisabled:!0,children:u[t]},t))}),name:"Disabled",parameters:{docs:{description:{story:"Disabled buttons are visible but non-interactive. Prefer showing disabled state over hiding the button; explain why via a tooltip or helper text when the reason is non-obvious."},source:{code:`import { Button } from '@d4ai/x1compoenents/core';

export function DisabledButtonExample() {
  return (
    <Button variant="primary" isDisabled>
      Save changes
    </Button>
  );
}`}}}},c={render:()=>e.jsxs("div",{className:"rounded-lg border border-border bg-card p-5",children:[e.jsx("p",{className:"mb-1 font-medium text-default",children:"Delete record?"}),e.jsx("p",{className:"mb-4 text-sm text-subtle",children:"This action cannot be undone."}),e.jsxs("div",{className:"flex gap-3",children:[e.jsx(r,{variant:"outline",onPress:()=>console.log("cancel"),children:"Cancel"}),e.jsxs(r,{variant:"destructive",onPress:()=>console.log("delete confirmed"),children:[e.jsx(d,{className:"mr-1.5 h-4 w-4"}),"Delete record"]})]})]}),name:"Button as destructive confirm",parameters:{docs:{description:{story:"Use `destructive` only for irreversible actions. Always pair it with a cancel path and a clear consequence statement."},source:{code:`import { Trash2 } from 'lucide-react';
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
}`}}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'primary',
    size: 'md',
    children: 'Save changes',
    onPress: () => console.log('Button pressed')
  },
  parameters: {
    docs: {
      source: {
        code: \`import { Button } from '@d4ai/x1compoenents/core';

export function SaveButton() {
  return (
    <Button variant="primary" size="md" onPress={() => console.log('pressed')}>
      Save changes
    </Button>
  );
}\`
      }
    }
  }
}`,...o.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => <div className="flex flex-wrap items-center gap-3">\r
      {variants.map(variant => <Button key={variant} variant={variant} onPress={() => console.log(\`\${variant} pressed\`)}>\r
          {variantLabels[variant]}\r
        </Button>)}\r
    </div>,
  name: 'Variants',
  parameters: {
    docs: {
      description: {
        story: 'All five variants. Use one \`primary\` per surface; pair it with \`secondary\` or \`outline\` for secondary actions.'
      },
      source: {
        code: \`import { Button } from '@d4ai/x1compoenents/core';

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
}\`
      }
    }
  }
}`,...s.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: () => <div className="flex flex-wrap items-end gap-3">\r
      {sizes.map(size => <Button key={size} size={size} variant="primary">\r
          {size.toUpperCase()}\r
        </Button>)}\r
    </div>,
  name: 'Sizes',
  parameters: {
    docs: {
      description: {
        story: '\`xs\` for dense toolbars, \`sm\` for compact rows, \`md\` for standard surfaces, \`lg\` for hero CTAs.'
      },
      source: {
        code: \`import { Button } from '@d4ai/x1compoenents/core';

export function ButtonSizesExample() {
  return (
    <div className="flex flex-wrap items-end gap-3">
      <Button size="xs">XS</Button>
      <Button size="sm">SM</Button>
      <Button size="md">MD</Button>
      <Button size="lg">LG</Button>
    </div>
  );
}\`
      }
    }
  }
}`,...n.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  render: () => <div className="flex flex-wrap items-center gap-3">\r
      <Button variant="primary" onPress={() => console.log('save')}>\r
        <Save className="mr-1.5 h-4 w-4" />\r
        Save\r
      </Button>\r
      <Button variant="secondary" onPress={() => console.log('new')}>\r
        <Plus className="mr-1.5 h-4 w-4" />\r
        New record\r
      </Button>\r
      <Button variant="outline" onPress={() => console.log('download')}>\r
        <Download className="mr-1.5 h-4 w-4" />\r
        Export\r
      </Button>\r
      <Button variant="destructive" onPress={() => console.log('delete')}>\r
        <Trash2 className="mr-1.5 h-4 w-4" />\r
        Delete\r
      </Button>\r
    </div>,
  name: 'With icon',
  parameters: {
    docs: {
      description: {
        story: 'Pair a 16 px icon with a label using \`mr-1.5\`. Keep the label — icon-only buttons need a tooltip.'
      },
      source: {
        code: \`import { Download, Plus, Save, Trash2 } from 'lucide-react';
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
}\`
      }
    }
  }
}`,...a.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: () => <div className="flex flex-wrap items-center gap-3">\r
      {variants.map(variant => <Button key={variant} variant={variant} isDisabled>\r
          {variantLabels[variant]}\r
        </Button>)}\r
    </div>,
  name: 'Disabled',
  parameters: {
    docs: {
      description: {
        story: 'Disabled buttons are visible but non-interactive. Prefer showing disabled state over hiding the button; explain why via a tooltip or helper text when the reason is non-obvious.'
      },
      source: {
        code: \`import { Button } from '@d4ai/x1compoenents/core';

export function DisabledButtonExample() {
  return (
    <Button variant="primary" isDisabled>
      Save changes
    </Button>
  );
}\`
      }
    }
  }
}`,...i.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => <div className="rounded-lg border border-border bg-card p-5">\r
      <p className="mb-1 font-medium text-default">Delete record?</p>\r
      <p className="mb-4 text-sm text-subtle">This action cannot be undone.</p>\r
      <div className="flex gap-3">\r
        <Button variant="outline" onPress={() => console.log('cancel')}>\r
          Cancel\r
        </Button>\r
        <Button variant="destructive" onPress={() => console.log('delete confirmed')}>\r
          <Trash2 className="mr-1.5 h-4 w-4" />\r
          Delete record\r
        </Button>\r
      </div>\r
    </div>,
  name: 'Button as destructive confirm',
  parameters: {
    docs: {
      description: {
        story: 'Use \`destructive\` only for irreversible actions. Always pair it with a cancel path and a clear consequence statement.'
      },
      source: {
        code: \`import { Trash2 } from 'lucide-react';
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
}\`
      }
    }
  }
}`,...c.parameters?.docs?.source}}};const O=["Overview","Variants","Sizes","WithIcon","Disabled","ButtonAsDestructiveConfirm"];export{c as ButtonAsDestructiveConfirm,i as Disabled,o as Overview,n as Sizes,s as Variants,a as WithIcon,O as __namedExportsOrder,k as default};
