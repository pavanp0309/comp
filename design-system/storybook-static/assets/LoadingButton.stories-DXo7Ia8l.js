import{j as n}from"./jsx-runtime-u17CrQMm.js";import{r as p}from"./iframe-C8Le9Kzu.js";import{B as m}from"./Button-B6Tw_w99.js";import{L as c}from"./loader-circle-r8PUFwiH.js";import{c as i}from"./cn-CEmwZijL.js";import"./preload-helper-PPVm8Dsz.js";import"./Button-C0IOv5rp.js";import"./utils-RYKozMHl.js";import"./clsx-B-dksMZM.js";import"./LiveAnnouncer-Cy654hVN.js";import"./Hidden-CH1P8Vzi.js";import"./useFocus-BiT5Gox3.js";import"./usePress-DiUNUHDM.js";import"./useFocusRing-D5p0vdZR.js";import"./index-p1uNkf2V.js";import"./index-ChX4Befs.js";import"./useFocusable-D5gnXe4-.js";import"./createLucideIcon-DAqQKCFp.js";const o=p.forwardRef(({isLoading:t,children:a,isDisabled:r,className:s,...d},l)=>n.jsxs(m,{ref:l,...d,isDisabled:r||t,className:i("relative gap-2",s),children:[t&&n.jsx(c,{className:"h-4 w-4 animate-spin"}),n.jsx("span",{className:i(t&&"opacity-70"),children:a})]}));o.displayName="LoadingButton";o.__docgenInfo={description:"",methods:[],displayName:"LoadingButton",props:{variant:{required:!1,tsType:{name:"union",raw:"'primary' | 'secondary' | 'outline' | 'ghost' | 'destructive'",elements:[{name:"literal",value:"'primary'"},{name:"literal",value:"'secondary'"},{name:"literal",value:"'outline'"},{name:"literal",value:"'ghost'"},{name:"literal",value:"'destructive'"}]},description:"Visual style variant of the button."},size:{required:!1,tsType:{name:"union",raw:"'xs' | 'sm' | 'md' | 'lg'",elements:[{name:"literal",value:"'xs'"},{name:"literal",value:"'sm'"},{name:"literal",value:"'md'"},{name:"literal",value:"'lg'"}]},description:"Predefined button size token."},children:{required:!0,tsType:{name:"ReactNode"},description:"Button label/content."},isLoading:{required:!1,tsType:{name:"boolean"},description:""}},composes:["ComponentProps"]};const E={title:"Core/LoadingButton",component:o,tags:["autodocs"],parameters:{layout:"centered",docs:{description:{component:"LoadingButton extends Button with an inline spinner and disabled interaction while an action is in progress. Use it for submit, save, and confirmation actions that need immediate pending feedback."}}},args:{isLoading:!0,children:"Click me",variant:"primary",isDisabled:!1},argTypes:{isLoading:{control:"boolean",description:"Shows a spinner and disables the button while work is in progress."},children:{control:"text",description:"Visible button label."},variant:{control:"select",options:["primary","secondary","outline","ghost","destructive"],description:"Button visual variant inherited from Button."},isDisabled:{control:"boolean",description:"Disables the button even when it is not loading."},onPress:{control:!1,description:"Callback fired when the button is activated."}}},e={args:{isLoading:!0,children:"Saving..."},parameters:{docs:{source:{code:`import { LoadingButton, type LoadingButtonProps } from '@d4ai/x1compoenents/core';

const props: LoadingButtonProps = {
  variant: 'primary',
  isLoading: true,
  isDisabled: false,
};

export function LoadingButtonExample() {
  return (
    <LoadingButton {...props}>
      Saving...
    </LoadingButton>
  );
}`}}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    isLoading: true,
    children: 'Saving...'
  },
  parameters: {
    docs: {
      source: {
        code: \`import { LoadingButton, type LoadingButtonProps } from '@d4ai/x1compoenents/core';

const props: LoadingButtonProps = {
  variant: 'primary',
  isLoading: true,
  isDisabled: false,
};

export function LoadingButtonExample() {
  return (
    <LoadingButton {...props}>
      Saving...
    </LoadingButton>
  );
}\`
      }
    }
  }
}`,...e.parameters?.docs?.source}}};const T=["Overview"];export{e as Overview,T as __namedExportsOrder,E as default};
