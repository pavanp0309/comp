import{j as e}from"./jsx-runtime-u17CrQMm.js";import{T as o}from"./Tooltip-BkKCuftX.js";import{S as p}from"./square-pen-D51-7h4q.js";import{C as d}from"./copy-DMBKI6we.js";import{I as m}from"./info-DglwgDyM.js";import"./clsx-B-dksMZM.js";import"./iframe-C8Le9Kzu.js";import"./preload-helper-PPVm8Dsz.js";import"./Button-C0IOv5rp.js";import"./utils-RYKozMHl.js";import"./LiveAnnouncer-Cy654hVN.js";import"./Hidden-CH1P8Vzi.js";import"./useFocus-BiT5Gox3.js";import"./usePress-DiUNUHDM.js";import"./useFocusRing-D5p0vdZR.js";import"./index-p1uNkf2V.js";import"./index-ChX4Befs.js";import"./useFocusable-D5gnXe4-.js";import"./OverlayArrow-R_7qh4wL.js";import"./number-a7HNkVVw.js";import"./context-m5dWz-6A.js";import"./useControlledState-Dbpl-Qec.js";import"./animation-i6jaHpuh.js";import"./PortalProvider-CJut8jhi.js";import"./createLucideIcon-DAqQKCFp.js";const t="inline-flex size-10 items-center justify-center rounded-md border border-border bg-card text-default shadow-sm outline-none transition hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring",u=`import { Edit } from 'lucide-react';
import { Tooltip, type ToolTipProps } from '@d4ai/x1compoenents/overlays';

const tooltipProps: ToolTipProps = {
  content: 'Edit this item',
  placement: 'top',
  offset: 10,
  delay: 0,
  element: (
    <button type="button" aria-label="Edit item">
      <Edit size={18} />
    </button>
  ),
};

export function TooltipExample() {
  return <Tooltip {...tooltipProps} />;
}`,y=`import { Info } from 'lucide-react';
import { Tooltip, type ToolTipProps } from '@d4ai/x1compoenents/overlays';

const tooltipProps: ToolTipProps = {
  content: 'Appears after delay',
  placement: 'top',
  delay: 1500,
  closeDelay: 1000,
  element: (
    <button type="button" aria-label="Info">
      <Info size={18} />
    </button>
  ),
};

export function DelayedTooltipExample() {
  return <Tooltip {...tooltipProps} />;
}`,g=`import { Edit } from 'lucide-react';
import { Tooltip, type ToolTipProps } from '@d4ai/x1compoenents/overlays';

const tooltipProps: ToolTipProps = {
  content: 'Shown on focus',
  trigger: 'focus',
  delay: 0,
  element: (
    <button type="button" aria-label="Edit">
      <Edit size={18} />
    </button>
  ),
};

export function FocusTooltipExample() {
  return <Tooltip {...tooltipProps} />;
}`,b=`import { Edit } from 'lucide-react';
import { Tooltip, type ToolTipProps } from '@d4ai/x1compoenents/overlays';

const tooltipProps: ToolTipProps = {
  content: 'Edit settings',
  delay: 0,
  shouldCloseOnPress: true,
  element: (
    <button type="button" aria-label="Edit settings">
      <Edit size={18} />
    </button>
  ),
};

export function CloseOnPressTooltipExample() {
  return <Tooltip {...tooltipProps} />;
}`,f=`import { Tooltip, type ToolTipProps } from '@d4ai/x1compoenents/overlays';

const tooltipProps: ToolTipProps = {
  content: (
    <div>
      <strong>Warning</strong>
      <p className="text-xs">Something went wrong</p>
    </div>
  ),
  delay: 0,
  tooltipClassName: 'bg-red-600 text-white p-3 rounded-xl',
  element: 'Styled trigger',
};

export function StyledTooltipExample() {
  return <Tooltip {...tooltipProps} />;
}`,k={title:"Overlays/Tooltip",component:o,tags:["autodocs"],parameters:{layout:"centered",docs:{description:{component:"Tooltip shows short contextual help when users hover or focus a trigger. Use it for labels, descriptions, and non-critical hints."}}},args:{content:"Edit this item",element:"Hover me",placement:"top",offset:10,delay:0,closeDelay:0,trigger:"hover",isDisabled:!1,shouldCloseOnPress:!1},argTypes:{content:{control:"text",description:"Tooltip content shown when the trigger is hovered or focused."},element:{control:!1,description:"Trigger element that receives the tooltip behavior."},trigger:{control:"inline-radio",options:["hover","focus"],description:"Interaction that opens the tooltip."},placement:{control:"select",options:["top","bottom","left","right"],description:"Preferred tooltip placement around the trigger."},offset:{control:"number",description:"Distance between the trigger and tooltip."},delay:{control:"number",description:"Delay before the tooltip opens."},closeDelay:{control:"number",description:"Delay before the tooltip closes."},isDisabled:{control:"boolean",description:"Prevents the tooltip from opening."},shouldCloseOnPress:{control:"boolean",description:"Closes the tooltip when the trigger is pressed."},tooltipClassName:{control:"text",description:"Additional classes for the tooltip surface."},triggerClassName:{control:"text",description:"Additional classes for wrapped non-button triggers."}}},r={render:c=>e.jsx(o,{...c,element:e.jsx("button",{type:"button","aria-label":"Edit item",className:t,children:e.jsx(p,{size:18})})}),parameters:{docs:{source:{code:u}}}},s={render:()=>e.jsx(o,{content:"Appears after delay",placement:"top",delay:1500,closeDelay:1e3,element:e.jsx("button",{type:"button","aria-label":"Info",className:t,children:e.jsx(m,{size:18})})}),name:"With delay",parameters:{docs:{source:{code:y}}}},n={render:()=>e.jsx(o,{content:"Shown on focus",placement:"top",trigger:"focus",delay:0,element:e.jsx("button",{type:"button","aria-label":"Edit",className:t,children:e.jsx(p,{size:18})})}),name:"Only on focus",parameters:{docs:{source:{code:g}}}},i={render:()=>e.jsx(o,{content:"Edit settings",placement:"top",delay:0,shouldCloseOnPress:!0,element:e.jsx("button",{type:"button","aria-label":"Edit settings",className:t,children:e.jsx(p,{size:18})})}),name:"Close on press",parameters:{docs:{source:{code:b}}}},l={render:()=>e.jsx(o,{content:"Copy ID",placement:"right",delay:0,shouldCloseOnPress:!1,element:e.jsx("button",{type:"button","aria-label":"Copy ID",className:t,children:e.jsx(d,{size:18})})}),name:"Remain on press",parameters:{docs:{source:{code:`import { Copy } from 'lucide-react';
import { Tooltip, type ToolTipProps } from '@d4ai/x1compoenents/overlays';

const tooltipProps: ToolTipProps = {
  content: 'Copy ID',
  placement: 'right',
  delay: 0,
  shouldCloseOnPress: false,
  element: (
    <button type="button" aria-label="Copy ID">
      <Copy size={18} />
    </button>
  ),
};

export function PersistentTooltipExample() {
  return <Tooltip {...tooltipProps} />;
}`}}}},a={render:()=>e.jsx(o,{content:e.jsxs("div",{children:[e.jsx("strong",{children:"Warning"}),e.jsx("p",{className:"text-xs",children:"Something went wrong"})]}),delay:0,tooltipClassName:"bg-red-600 text-white p-3 rounded-xl",element:"Styled trigger"}),name:"Styled tooltip",parameters:{docs:{source:{code:f}}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render: args => <Tooltip {...args} element={<button type="button" aria-label="Edit item" className={iconButtonClass}>\r
          <Edit size={18} />\r
        </button>} />,
  parameters: {
    docs: {
      source: {
        code: overviewCode
      }
    }
  }
}`,...r.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => <Tooltip content="Appears after delay" placement="top" delay={1500} closeDelay={1000} element={<button type="button" aria-label="Info" className={iconButtonClass}>\r
          <Info size={18} />\r
        </button>} />,
  name: 'With delay',
  parameters: {
    docs: {
      source: {
        code: delayCode
      }
    }
  }
}`,...s.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: () => <Tooltip content="Shown on focus" placement="top" trigger="focus" delay={0} element={<button type="button" aria-label="Edit" className={iconButtonClass}>\r
          <Edit size={18} />\r
        </button>} />,
  name: 'Only on focus',
  parameters: {
    docs: {
      source: {
        code: focusCode
      }
    }
  }
}`,...n.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: () => <Tooltip content="Edit settings" placement="top" delay={0} shouldCloseOnPress element={<button type="button" aria-label="Edit settings" className={iconButtonClass}>\r
          <Edit size={18} />\r
        </button>} />,
  name: 'Close on press',
  parameters: {
    docs: {
      source: {
        code: closeOnPressCode
      }
    }
  }
}`,...i.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <Tooltip content="Copy ID" placement="right" delay={0} shouldCloseOnPress={false} element={<button type="button" aria-label="Copy ID" className={iconButtonClass}>\r
          <Copy size={18} />\r
        </button>} />,
  name: 'Remain on press',
  parameters: {
    docs: {
      source: {
        code: \`import { Copy } from 'lucide-react';
import { Tooltip, type ToolTipProps } from '@d4ai/x1compoenents/overlays';

const tooltipProps: ToolTipProps = {
  content: 'Copy ID',
  placement: 'right',
  delay: 0,
  shouldCloseOnPress: false,
  element: (
    <button type="button" aria-label="Copy ID">
      <Copy size={18} />
    </button>
  ),
};

export function PersistentTooltipExample() {
  return <Tooltip {...tooltipProps} />;
}\`
      }
    }
  }
}`,...l.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  render: () => <Tooltip content={<div>\r
          <strong>Warning</strong>\r
          <p className="text-xs">Something went wrong</p>\r
        </div>} delay={0} tooltipClassName="bg-red-600 text-white p-3 rounded-xl" element="Styled trigger" />,
  name: 'Styled tooltip',
  parameters: {
    docs: {
      source: {
        code: styledCode
      }
    }
  }
}`,...a.parameters?.docs?.source}}};const G=["Overview","WithDelay","OnlyOnFocus","CloseOnPress","RemainOnPress","StyledTooltip"];export{i as CloseOnPress,n as OnlyOnFocus,r as Overview,l as RemainOnPress,a as StyledTooltip,s as WithDelay,G as __namedExportsOrder,k as default};
