import{j as e}from"./jsx-runtime-u17CrQMm.js";import{I as a}from"./IconButton-BtzQrtcD.js";import{E as m}from"./lucide-react-DrjJ5_bG.js";import"./iframe-C8Le9Kzu.js";import"./preload-helper-PPVm8Dsz.js";import"./Button-C0IOv5rp.js";import"./utils-RYKozMHl.js";import"./clsx-B-dksMZM.js";import"./LiveAnnouncer-Cy654hVN.js";import"./Hidden-CH1P8Vzi.js";import"./useFocus-BiT5Gox3.js";import"./usePress-DiUNUHDM.js";import"./useFocusRing-D5p0vdZR.js";import"./index-p1uNkf2V.js";import"./index-ChX4Befs.js";import"./useFocusable-D5gnXe4-.js";import"./cn-CEmwZijL.js";import"./createLucideIcon-DAqQKCFp.js";import"./arrow-up-DxoOTM2U.js";import"./sun-L3se_IuR.js";import"./table-vhX7k6Kz.js";import"./calendar-hTtZWESZ.js";import"./check-CegvcdSf.js";import"./chevron-down-D6ru2PI8.js";import"./chevron-left-llkBUv2j.js";import"./chevron-right-BHj8igKs.js";import"./triangle-alert-Dv4B-MQw.js";import"./clock-CJ5Mbzav.js";import"./copy-DMBKI6we.js";import"./save-C8GOtKmh.js";import"./eye-BGY7QqBX.js";import"./thumbs-up-BQU-201G.js";import"./info-DglwgDyM.js";import"./loader-circle-r8PUFwiH.js";import"./minus-CPNj1cTm.js";import"./volume-x-DEVP021G.js";import"./plus-D5VzJAM2.js";import"./search-BxeUNYb7.js";import"./square-pen-D51-7h4q.js";import"./trash-2-BBSuPD8V.js";import"./x-XDQ8Xc9y.js";const Z={title:"Core/IconButton",component:a,parameters:{layout:"centered"},tags:["autodocs"],argTypes:{iconName:{control:"select",description:"The name of the Lucide icon"},variant:{control:"select",options:["primary","secondary","outline","ghost","destructive"]},size:{control:"inline-radio",options:["sm","md","lg"]}}},t={args:{iconName:"Search","aria-label":"Search",variant:"ghost",size:"md"},parameters:{docs:{source:{code:`import { IconButton, type IconButtonProps } from '@d4ai/x1compoenents/core';

const searchButton: IconButtonProps = {
  iconName: 'Search',
  'aria-label': 'Search',
  variant: 'ghost',
  size: 'md',
};

export function IconButtonExample() {
  return <IconButton {...searchButton} />;
}`}}}},i={args:{iconName:"Plus","aria-label":"Icon Button Variants"},render:o=>e.jsxs("div",{className:"flex items-center gap-4",children:[e.jsx(a,{...o,variant:"primary",iconName:"Plus","aria-label":"Add"}),e.jsx(a,{...o,variant:"outline",iconName:"Edit","aria-label":"Edit"}),e.jsx(a,{...o,variant:"destructive",iconName:"Trash","aria-label":"Delete"}),e.jsx(a,{...o,variant:"ghost",iconName:"Settings","aria-label":"Settings"})]}),parameters:{docs:{source:{code:`import { IconButton } from '@d4ai/x1compoenents/core';

export function IconButtonVariantsExample() {
  return (
    <div className="flex items-center gap-4">
      <IconButton variant="primary" iconName="Plus" aria-label="Add" />
      <IconButton variant="outline" iconName="Edit" aria-label="Edit" />
      <IconButton variant="destructive" iconName="Trash" aria-label="Delete" />
      <IconButton variant="ghost" iconName="Settings" aria-label="Settings" />
    </div>
  );
}`}}}},r={args:{iconName:"Plus","aria-label":"Icon Button Variants"},render:o=>e.jsxs("div",{className:"flex items-end gap-4",children:[e.jsx(a,{...o,size:"sm",iconName:"Bell","aria-label":"Notifications"}),e.jsx(a,{...o,size:"md",iconName:"Bell","aria-label":"Notifications"}),e.jsx(a,{...o,size:"lg",iconName:"Bell","aria-label":"Notifications"})]}),parameters:{docs:{source:{code:`import { IconButton } from '@d4ai/x1compoenents/core';

export function IconButtonSizesExample() {
  return (
    <div className="flex items-end gap-4">
      <IconButton size="sm" iconName="Bell" aria-label="Notifications" />
      <IconButton size="md" iconName="Bell" aria-label="Notifications" />
      <IconButton size="lg" iconName="Bell" aria-label="Notifications" />
    </div>
  );
}`}}}},n={args:{iconName:"Lock","aria-label":"Locked",isDisabled:!0,variant:"primary"}},s={args:{iconName:"Download",label:"Download Files",variant:"primary"}},c={args:{iconName:"Settings","aria-label":"Positioning example"},render:o=>e.jsxs("div",{className:"flex flex-col gap-4",children:[e.jsx(a,{...o,iconPosition:"left",variant:"destructive",label:"Manage Settings",iconName:"Settings"}),e.jsx(a,{...o,iconPosition:"right",variant:"destructive",label:"Sign Out",iconName:"LogOut"})]}),parameters:{docs:{source:{code:`import { IconButton } from '@d4ai/x1compoenents/core';

export function IconButtonPositionExample() {
  return (
    <div className="flex flex-col gap-4">
      <IconButton iconName="Settings" iconPosition="left" label="Manage Settings" />
      <IconButton iconName="LogOut" iconPosition="right" label="Sign Out" />
    </div>
  );
}`}}}},l={args:{"aria-label":"Custom Icon",variant:"outline"},render:o=>e.jsxs("div",{className:"flex flex-col gap-2",children:[e.jsx(a,{...o,icon:e.jsx(m,{size:20}),label:"Load More"}),e.jsx(a,{...o,variant:"primary",icon:e.jsx("svg",{"aria-hidden":"true",xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",className:"size-4",children:e.jsx("path",{d:"M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"})}),label:"Choose Format"})]}),parameters:{docs:{source:{code:`import { EllipsisVertical } from 'lucide-react';
import { IconButton } from '@d4ai/x1compoenents/core';

export function CustomIconButtonExample() {
  return (
    <IconButton
      icon={<EllipsisVertical size={20} />}
      label="Load More"
      variant="outline"
    />
  );
}`}}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    iconName: 'Search',
    'aria-label': 'Search',
    variant: 'ghost',
    size: 'md'
  },
  parameters: {
    docs: {
      source: {
        code: \`import { IconButton, type IconButtonProps } from '@d4ai/x1compoenents/core';

const searchButton: IconButtonProps = {
  iconName: 'Search',
  'aria-label': 'Search',
  variant: 'ghost',
  size: 'md',
};

export function IconButtonExample() {
  return <IconButton {...searchButton} />;
}\`
      }
    }
  }
}`,...t.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    iconName: 'Plus',
    'aria-label': 'Icon Button Variants'
  },
  render: args => <div className="flex items-center gap-4">\r
      <IconButton {...args} variant="primary" iconName="Plus" aria-label="Add" />\r
      <IconButton {...args} variant="outline" iconName="Edit" aria-label="Edit" />\r
      <IconButton {...args} variant="destructive" iconName="Trash" aria-label="Delete" />\r
      <IconButton {...args} variant="ghost" iconName="Settings" aria-label="Settings" />\r
    </div>,
  parameters: {
    docs: {
      source: {
        code: \`import { IconButton } from '@d4ai/x1compoenents/core';

export function IconButtonVariantsExample() {
  return (
    <div className="flex items-center gap-4">
      <IconButton variant="primary" iconName="Plus" aria-label="Add" />
      <IconButton variant="outline" iconName="Edit" aria-label="Edit" />
      <IconButton variant="destructive" iconName="Trash" aria-label="Delete" />
      <IconButton variant="ghost" iconName="Settings" aria-label="Settings" />
    </div>
  );
}\`
      }
    }
  }
}`,...i.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    iconName: 'Plus',
    'aria-label': 'Icon Button Variants'
  },
  render: args => <div className="flex items-end gap-4">\r
      <IconButton {...args} size="sm" iconName="Bell" aria-label="Notifications" />\r
      <IconButton {...args} size="md" iconName="Bell" aria-label="Notifications" />\r
      <IconButton {...args} size="lg" iconName="Bell" aria-label="Notifications" />\r
    </div>,
  parameters: {
    docs: {
      source: {
        code: \`import { IconButton } from '@d4ai/x1compoenents/core';

export function IconButtonSizesExample() {
  return (
    <div className="flex items-end gap-4">
      <IconButton size="sm" iconName="Bell" aria-label="Notifications" />
      <IconButton size="md" iconName="Bell" aria-label="Notifications" />
      <IconButton size="lg" iconName="Bell" aria-label="Notifications" />
    </div>
  );
}\`
      }
    }
  }
}`,...r.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    iconName: 'Lock',
    'aria-label': 'Locked',
    isDisabled: true,
    variant: 'primary'
  }
}`,...n.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    iconName: 'Download',
    label: 'Download Files',
    variant: 'primary'
  }
}`,...s.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    iconName: 'Settings',
    'aria-label': 'Positioning example'
  },
  render: args => <div className="flex flex-col gap-4">\r
      <IconButton {...args} iconPosition="left" variant="destructive" label="Manage Settings" iconName="Settings" />\r
      <IconButton {...args} iconPosition="right" variant="destructive" label="Sign Out" iconName="LogOut" />\r
    </div>,
  parameters: {
    docs: {
      source: {
        code: \`import { IconButton } from '@d4ai/x1compoenents/core';

export function IconButtonPositionExample() {
  return (
    <div className="flex flex-col gap-4">
      <IconButton iconName="Settings" iconPosition="left" label="Manage Settings" />
      <IconButton iconName="LogOut" iconPosition="right" label="Sign Out" />
    </div>
  );
}\`
      }
    }
  }
}`,...c.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Custom Icon',
    variant: 'outline'
  },
  render: args => <div className="flex flex-col gap-2">\r
      <IconButton {...args} icon={<EllipsisVertical size={20} />} label="Load More" />\r
\r
      <IconButton {...args} variant="primary" icon={<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-4">\r
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />\r
          </svg>} label="Choose Format" />\r
    </div>,
  parameters: {
    docs: {
      source: {
        code: \`import { EllipsisVertical } from 'lucide-react';
import { IconButton } from '@d4ai/x1compoenents/core';

export function CustomIconButtonExample() {
  return (
    <IconButton
      icon={<EllipsisVertical size={20} />}
      label="Load More"
      variant="outline"
    />
  );
}\`
      }
    }
  }
}`,...l.parameters?.docs?.source}}};const $=["Overview","Variants","Sizes","Disabled","WithLabel","ButtonPosition","CustomJSXIcon"];export{c as ButtonPosition,l as CustomJSXIcon,n as Disabled,t as Overview,r as Sizes,i as Variants,s as WithLabel,$ as __namedExportsOrder,Z as default};
