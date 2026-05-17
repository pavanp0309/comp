import{j as o}from"./jsx-runtime-u17CrQMm.js";import{r as m}from"./iframe-C8Le9Kzu.js";import{$ as d,a as u,b as v,c as b}from"./Dialog-CVSvU4RY.js";import{B as g}from"./Button-B6Tw_w99.js";import{T as s}from"./trash-2-BBSuPD8V.js";import{B as P,F as f,T as B,S as y}from"./table-vhX7k6Kz.js";import{C as x}from"./copy-DMBKI6we.js";import"./preload-helper-PPVm8Dsz.js";import"./Button-C0IOv5rp.js";import"./utils-RYKozMHl.js";import"./clsx-B-dksMZM.js";import"./LiveAnnouncer-Cy654hVN.js";import"./Hidden-CH1P8Vzi.js";import"./useFocus-BiT5Gox3.js";import"./usePress-DiUNUHDM.js";import"./useFocusRing-D5p0vdZR.js";import"./index-p1uNkf2V.js";import"./index-ChX4Befs.js";import"./useFocusable-D5gnXe4-.js";import"./RSPContexts-z1I5Bp7u.js";import"./OverlayArrow-R_7qh4wL.js";import"./number-a7HNkVVw.js";import"./context-m5dWz-6A.js";import"./useControlledState-Dbpl-Qec.js";import"./Collection-BmTjrHl3.js";import"./index-LHJ7jyqM.js";import"./Separator-CIUBUYd7.js";import"./SelectionManager-Dp0k2QDO.js";import"./useEvent-CMMbQKZ3.js";import"./scrollIntoView-v1koilcZ.js";import"./FocusScope-DdfXvHxi.js";import"./useCollator-S1Td_-Dq.js";import"./SelectionIndicator-CfWI0rf_.js";import"./Text-DbIon1dC.js";import"./useLocalizedStringFormatter-D98AeMeK.js";import"./PortalProvider-CJut8jhi.js";import"./animation-i6jaHpuh.js";import"./ariaHideOutside-DbRBoZ9a.js";import"./useLabels-DgcQG9o5.js";import"./VisuallyHidden-CcON31UI.js";import"./cn-CEmwZijL.js";import"./createLucideIcon-DAqQKCFp.js";const i=m.forwardRef(({label:p,options:a,...c},l)=>o.jsxs(d,{children:[o.jsx(g,{ref:l,...c,children:p}),o.jsx(u,{className:"min-w-[150px] overflow-hidden rounded-md border border-border bg-background shadow-md",children:o.jsx(v,{className:"p-1 outline-none",children:a.map(e=>o.jsxs(b,{onAction:e.onAction,className:"flex cursor-pointer items-center gap-2 rounded-sm px-2 py-2 text-sm outline-none hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground",children:[e.icon&&o.jsx(e.icon,{className:"size-4"}),e.label]},e.id))})})]}));i.displayName="PopoverButton";i.__docgenInfo={description:"",methods:[],displayName:"PopoverButton",props:{label:{required:!0,tsType:{name:"string"},description:""},options:{required:!0,tsType:{name:"Array",elements:[{name:"PopoverOption"}],raw:"PopoverOption[]"},description:""}},composes:["Partial"]};const lo={title:"Core/PopoverButton",component:i,tags:["autodocs"],parameters:{layout:"centered",docs:{description:{component:"PopoverButton opens an action menu from a Button trigger. Use it for compact groups of related actions where each option can include an icon and callback."}}},args:{label:"Menu Options",variant:"outline",options:[{id:"copy",label:"Copy Link",icon:x,onAction:()=>{}},{id:"settings",label:"Settings",icon:y,onAction:()=>{}}]},argTypes:{label:{control:"text",description:"Button label that opens the menu."},variant:{control:"select",options:["primary","secondary","outline","ghost","destructive"],description:"Button visual variant inherited from Button."},options:{control:!1,description:"Menu options with id, label, optional lucide icon, and onAction callback."}}},t={parameters:{docs:{source:{code:`import { Copy, Settings } from 'lucide-react';
import { PopoverButton, type PopoverButtonProps } from '@d4ai/x1compoenents/core';

const props: PopoverButtonProps = {
  label: 'Menu Options',
  variant: 'outline',
  options: [
    { id: 'copy', label: 'Copy Link', icon: Copy, onAction: () => console.log('copy') },
    { id: 'settings', label: 'Settings', icon: Settings, onAction: () => console.log('settings') },
  ],
};

export function PopoverButtonExample() {
  return <PopoverButton {...props} />;
}`}}}},n={args:{label:"Export Data",variant:"secondary",options:[{id:"pdf",label:"Save as PDF",icon:f,onAction:()=>{}},{id:"csv",label:"Save as CSV",icon:B,onAction:()=>{}},{id:"delete",label:"Delete All",icon:s,onAction:()=>{}}]},parameters:{docs:{source:{code:`import { FileText, Table, Trash2 } from 'lucide-react';
import { PopoverButton, type PopoverButtonProps } from '@d4ai/x1compoenents/core';

const props: PopoverButtonProps = {
  label: 'Export Data',
  variant: 'secondary',
  options: [
    { id: 'pdf', label: 'Save as PDF', icon: FileText, onAction: () => console.log('pdf') },
    { id: 'csv', label: 'Save as CSV', icon: Table, onAction: () => console.log('csv') },
    { id: 'delete', label: 'Delete All', icon: Trash2, onAction: () => console.log('delete') },
  ],
};

export function PopoverButtonWithManyOptionsExample() {
  return <PopoverButton {...props} />;
}`}}}},r={args:{label:"Delete Options",variant:"destructive",options:[{id:"delete",label:"Delete Forever",icon:s,onAction:()=>{}},{id:"temp",label:"Delete Temporarily",icon:P,onAction:()=>{}}]},parameters:{docs:{source:{code:`import { BookTemplateIcon, Trash2 } from 'lucide-react';
import { PopoverButton, type PopoverButtonProps } from '@d4ai/x1compoenents/core';

const props: PopoverButtonProps = {
  label: 'Delete Options',
  variant: 'destructive',
  options: [
    { id: 'delete', label: 'Delete Forever', icon: Trash2, onAction: () => console.log('delete') },
    { id: 'temp', label: 'Delete Temporarily', icon: BookTemplateIcon, onAction: () => console.log('temp') },
  ],
};

export function DestructivePopoverButtonExample() {
  return <PopoverButton {...props} />;
}`}}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      source: {
        code: \`import { Copy, Settings } from 'lucide-react';
import { PopoverButton, type PopoverButtonProps } from '@d4ai/x1compoenents/core';

const props: PopoverButtonProps = {
  label: 'Menu Options',
  variant: 'outline',
  options: [
    { id: 'copy', label: 'Copy Link', icon: Copy, onAction: () => console.log('copy') },
    { id: 'settings', label: 'Settings', icon: Settings, onAction: () => console.log('settings') },
  ],
};

export function PopoverButtonExample() {
  return <PopoverButton {...props} />;
}\`
      }
    }
  }
}`,...t.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Export Data',
    variant: 'secondary',
    options: [{
      id: 'pdf',
      label: 'Save as PDF',
      icon: FileText,
      onAction: () => {}
    }, {
      id: 'csv',
      label: 'Save as CSV',
      icon: Table,
      onAction: () => {}
    }, {
      id: 'delete',
      label: 'Delete All',
      icon: Trash2,
      onAction: () => {}
    }]
  },
  parameters: {
    docs: {
      source: {
        code: \`import { FileText, Table, Trash2 } from 'lucide-react';
import { PopoverButton, type PopoverButtonProps } from '@d4ai/x1compoenents/core';

const props: PopoverButtonProps = {
  label: 'Export Data',
  variant: 'secondary',
  options: [
    { id: 'pdf', label: 'Save as PDF', icon: FileText, onAction: () => console.log('pdf') },
    { id: 'csv', label: 'Save as CSV', icon: Table, onAction: () => console.log('csv') },
    { id: 'delete', label: 'Delete All', icon: Trash2, onAction: () => console.log('delete') },
  ],
};

export function PopoverButtonWithManyOptionsExample() {
  return <PopoverButton {...props} />;
}\`
      }
    }
  }
}`,...n.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Delete Options',
    variant: 'destructive',
    options: [{
      id: 'delete',
      label: 'Delete Forever',
      icon: Trash2,
      onAction: () => {}
    }, {
      id: 'temp',
      label: 'Delete Temporarily',
      icon: BookTemplateIcon,
      onAction: () => {}
    }]
  },
  parameters: {
    docs: {
      source: {
        code: \`import { BookTemplateIcon, Trash2 } from 'lucide-react';
import { PopoverButton, type PopoverButtonProps } from '@d4ai/x1compoenents/core';

const props: PopoverButtonProps = {
  label: 'Delete Options',
  variant: 'destructive',
  options: [
    { id: 'delete', label: 'Delete Forever', icon: Trash2, onAction: () => console.log('delete') },
    { id: 'temp', label: 'Delete Temporarily', icon: BookTemplateIcon, onAction: () => console.log('temp') },
  ],
};

export function DestructivePopoverButtonExample() {
  return <PopoverButton {...props} />;
}\`
      }
    }
  }
}`,...r.parameters?.docs?.source}}};const mo=["Overview","WithManyOptions","Destructive"];export{r as Destructive,t as Overview,n as WithManyOptions,mo as __namedExportsOrder,lo as default};
