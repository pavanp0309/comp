import{j as e}from"./jsx-runtime-u17CrQMm.js";import{I as m}from"./info-DglwgDyM.js";import{R as y,r as A}from"./iframe-C8Le9Kzu.js";import{$ as w}from"./Button-C0IOv5rp.js";import{X as J}from"./x-XDQ8Xc9y.js";import{M as R,S as O,P as B,a as q,b as W,B as V}from"./sun-L3se_IuR.js";import{C,T as M,a as Y}from"./triangle-alert-Dv4B-MQw.js";import"./createLucideIcon-DAqQKCFp.js";import"./preload-helper-PPVm8Dsz.js";import"./utils-RYKozMHl.js";import"./clsx-B-dksMZM.js";import"./LiveAnnouncer-Cy654hVN.js";import"./Hidden-CH1P8Vzi.js";import"./useFocus-BiT5Gox3.js";import"./usePress-DiUNUHDM.js";import"./useFocusRing-D5p0vdZR.js";import"./index-p1uNkf2V.js";import"./index-ChX4Befs.js";import"./useFocusable-D5gnXe4-.js";const k={primary:{tinted:"bg-[color-mix(in_oklab,var(--color-primary)_25%,transparent)] border-[var(--color-primary)] text-[var(--color-primary)]",solid:"bg-[var(--color-primary)] border-[var(--color-primary)] text-card"},success:{tinted:"bg-[color-mix(in_oklab,var(--color-success)_25%,transparent)] border-[var(--color-success)] text-[var(--color-success)]",solid:"bg-[var(--color-success)] border-[var(--color-success)] text-card"},error:{tinted:"bg-[color-mix(in_oklab,var(--color-error)_25%,transparent)] border-[var(--color-error)] text-[var(--color-error)]",solid:"bg-[var(--color-error)] border-[var(--color-error)] text-card"},warning:{tinted:"bg-[color-mix(in_oklab,var(--color-warning)_25%,transparent)] border-[var(--color-warning)] text-[var(--color-warning)]",solid:"bg-[var(--color-warning)] border-[var(--color-warning)] text-card"},info:{tinted:"bg-[color-mix(in_oklab,var(--color-info)_25%,transparent)] border-[var(--color-info)] text-[var(--color-info)]",solid:"bg-[var(--color-info)] border-[var(--color-info)] text-card"},light:{tinted:"bg-[color-mix(in_oklab,var(--color-inverse)_10%,transparent)] border-[color-mix(in_oklab,var(--color-inverse)_25%,transparent)] text-[var(--color-inverse)]",solid:"bg-[color-mix(in_oklab,var(--color-inverse)_50%,transparent)] border-[color-mix(in_oklab,var(--color-inverse)_25%,transparent)] text-card"},dark:{tinted:"bg-[color-mix(in_oklab,var(--color-inverse)_30%,transparent)] border-[color-mix(in_oklab,var(--color-inverse)_25%,transparent)] text-[var(--color-inverse)]",solid:"bg-[color-mix(in_oklab,var(--color-inverse)_80%,transparent)] border-[color-mix(in_oklab,var(--color-inverse)_25%,transparent)] text-card"}},o=y.forwardRef(({variant:r,title:u,description:x,footerText:g,icon:a,onClose:f,hasBorder:S=!1,isSolid:t=!1,action:v,...E},U)=>{const h=k[r]||k.info,[P,b]=A.useState(!1),[_,j]=A.useState(!1),I=t?h.solid:h.tinted;y.useEffect(()=>{const $=setTimeout(()=>b(!0),10);return()=>clearTimeout($)},[]);const N=()=>{b(!1),setTimeout(()=>{j(!0),f&&f()},300)};return _?null:e.jsxs("div",{ref:U,role:"alert",className:`
        h-max w-full min-h-fit flex flex-col p-4 rounded-lg transition-all duration-300 ease-out 
        ${I}
        ${S?"border":"!border-none"}
        ${P?"opacity-100 translate-y-0":"opacity-0 -translate-y-2"}
      `,...E,children:[e.jsxs("div",{className:"flex items-center gap-3",children:[a&&e.jsx(a,{className:`h-5 w-5 flex-shrink-0 ${t?"text-card":""}`}),e.jsx("div",{className:"flex-1",children:e.jsx("h3",{className:`text-sm font-sans leading-none ${g?"font-bold":"font-medium"}`,children:u})}),f&&e.jsx(w,{"aria-label":"Dismiss alert",onPress:N,className:`p-1.5 -mr-1 rounded-md outline-none transition-colors flex-shrink-0 cursor-pointer
              ${t?"hover:bg-card text-card":"hover:bg-input text-subtle"}`,children:e.jsx(J,{className:"h-5 w-5"})})]}),x&&e.jsx("div",{className:`mt-2 text-sm font-secondary ${t?"text-card":"opacity-90"} ${a?"pl-8":""}`,children:x}),g?e.jsx("div",{className:`mt-3 pt-3 border-t text-xs ${t?"border-text-card text-card":"border-input"} ${a?"ml-8":""}`,children:g}):v?e.jsx("div",{className:`mt-3 ${a?"ml-8":""}`,children:e.jsx(w,{onPress:v.onClick,style:{backgroundColor:"var(--btn-bg)"},className:`px-3 py-1.5 text-xs font-semibold rounded-md transition-all
              hover:brightness-95 active:brightness-90
              ${t?"text-default":"text-current"}
            `,children:v.label})}):null]})});o.__docgenInfo={description:"",methods:[],displayName:"Alert",props:{variant:{required:!0,tsType:{name:"union",raw:"'primary' | 'success' | 'error' | 'warning' | 'info' | 'light' | 'dark'",elements:[{name:"literal",value:"'primary'"},{name:"literal",value:"'success'"},{name:"literal",value:"'error'"},{name:"literal",value:"'warning'"},{name:"literal",value:"'info'"},{name:"literal",value:"'light'"},{name:"literal",value:"'dark'"}]},description:""},title:{required:!0,tsType:{name:"string"},description:""},description:{required:!1,tsType:{name:"string"},description:""},onClose:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},icon:{required:!1,tsType:{name:"ReactElementType",raw:"React.ElementType"},description:""},hasBorder:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},isSolid:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},footerText:{required:!1,tsType:{name:"string"},description:""},action:{required:!1,tsType:{name:"signature",type:"object",raw:`{
  label: string;
  onClick: () => void;
}`,signature:{properties:[{key:"label",value:{name:"string",required:!0}},{key:"onClick",value:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}},required:!0}}]}},description:""}}};const T=["primary","success","error","warning","info","light","dark"],F={primary:V,success:Y,error:C,warning:M,info:m,light:W,dark:q},D={primary:"Primary",success:"Success",error:"Error",warning:"Warning",info:"Info",light:"Light",dark:"Dark"},pe={title:"Core/Alert",component:o,tags:["autodocs"],decorators:[r=>e.jsx("div",{className:"w-full max-w-[610px]",children:e.jsx(r,{})})],parameters:{layout:"padded",docs:{description:{component:"Alerts show high-signal messages that users should notice and act on. Use them for system alerts, important announcements, warnings, and recoverable errors. Keep the message short, include one clear next step when action is needed, and prefer toast notifications for feedback about a completed user action."}}},args:{variant:"info",icon:m,title:"Alert message",description:"Use a short sentence to explain what changed or what the user should do next.",hasBorder:!1,isSolid:!1},argTypes:{variant:{control:"select",options:T,description:"Semantic color and intent of the alert."},title:{control:"text",description:"Main alert message."},description:{control:"text",description:"Optional supporting text."},icon:{control:!1,description:"Optional leading icon component."},hasBorder:{control:"boolean",description:"Adds a visible border around the alert."},isSolid:{control:"boolean",description:"Uses the solid filled treatment."},footerText:{control:"text",description:"Optional metadata or error code displayed below the message."},action:{control:!1,description:"Optional single call to action."},onClose:{control:!1,description:"Shows a dismiss control and runs when the alert closes."}}},n={args:{variant:"info",icon:m,title:"Alert banner message",description:"This is a short supporting message.",action:{label:"Call to action",onClick:()=>console.log("Alert action clicked")},onClose:()=>console.log("Alert closed")},parameters:{docs:{source:{code:`import { Info } from 'lucide-react';
import { Alert, type AlertProps } from '@d4ai/x1compoenents/core';

const alert: AlertProps = {
  variant: 'info',
  icon: Info,
  title: 'Alert banner message',
  description: 'This is a short supporting message.',
  action: { label: 'Call to action', onClick: () => console.log('clicked') },
  onClose: () => console.log('closed'),
};

export function AlertExample() {
  return <Alert {...alert} />;
}`}}}},i={render:()=>e.jsx("div",{className:"flex flex-col gap-4",children:T.map(r=>{const u=F[r];return e.jsx(o,{variant:r,icon:u,title:`${D[r]} alert message`,action:{label:"Call to action",onClick:()=>console.log(`${r} action clicked`)}},r)})}),name:"Types",parameters:{docs:{description:{story:"Use variants for meaning, not decoration. Keep the same intent-color mapping across products."},source:{code:`import { AlertCircle, AlertTriangle, Bell, CheckCircle2, Info } from 'lucide-react';
import { Alert } from '@d4ai/x1compoenents/core';

export function AlertTypesExample() {
  return (
    <div className="flex flex-col gap-4">
      <Alert variant="primary" icon={Bell} title="Primary alert message" />
      <Alert variant="success" icon={CheckCircle2} title="Success alert message" />
      <Alert variant="error" icon={AlertCircle} title="Error alert message" />
      <Alert variant="warning" icon={AlertTriangle} title="Warning alert message" />
      <Alert variant="info" icon={Info} title="Info alert message" />
    </div>
  );
}`}}}},l={render:()=>e.jsx(o,{variant:"warning",icon:B,title:"Update your billing details",description:"Your saved payment method expires soon.",action:{label:"Update now",onClick:()=>console.log("Update billing clicked")}}),name:"Alert with button",parameters:{docs:{source:{code:`import { Phone } from 'lucide-react';
import { Alert } from '@d4ai/x1compoenents/core';

export function AlertWithButtonExample() {
  return (
    <Alert
      variant="warning"
      icon={Phone}
      title="Update your billing details"
      description="Your saved payment method expires soon."
      action={{ label: 'Update now', onClick: () => console.log('update billing') }}
    />
  );
}`}}}},s={render:()=>e.jsx(o,{variant:"error",icon:C,title:"Payment failed",description:"Your credit card was declined. Please update your billing information.",footerText:"Error code: 4002",onClose:()=>console.log("Alert closed")}),name:"Alert with footer text",parameters:{docs:{source:{code:`import { AlertCircle } from 'lucide-react';
import { Alert } from '@d4ai/x1compoenents/core';

export function AlertWithFooterTextExample() {
  return (
    <Alert
      variant="error"
      icon={AlertCircle}
      title="Payment failed"
      description="Your credit card was declined. Please update your billing information."
      footerText="Error code: 4002"
      onClose={() => console.log('closed')}
    />
  );
}`}}}},c={render:()=>e.jsx(o,{variant:"dark",icon:R,title:"Join us at Elevate",description:"Registration is open for the product keynote.",isSolid:!0,action:{label:"RSVP now",onClick:()=>console.log("RSVP clicked")}}),name:"Alert as an announcement",parameters:{docs:{source:{code:`import { Megaphone } from 'lucide-react';
import { Alert } from '@d4ai/x1compoenents/core';

export function AnnouncementAlertExample() {
  return (
    <Alert
      variant="dark"
      icon={Megaphone}
      title="Join us at Elevate"
      description="Registration is open for the product keynote."
      isSolid
      action={{ label: 'RSVP now', onClick: () => console.log('rsvp') }}
    />
  );
}`}}}},d={render:()=>e.jsx(o,{variant:"primary",icon:O,title:"7 days left on your trial",description:"Upgrade now to keep access to automations and reporting.",action:{label:"Upgrade now",onClick:()=>console.log("Upgrade clicked")},onClose:()=>console.log("Upgrade alert closed")}),name:"Alert as an opportunity to upgrade",parameters:{docs:{source:{code:`import { Sparkles } from 'lucide-react';
import { Alert } from '@d4ai/x1compoenents/core';

export function UpgradeAlertExample() {
  return (
    <Alert
      variant="primary"
      icon={Sparkles}
      title="7 days left on your trial"
      description="Upgrade now to keep access to automations and reporting."
      action={{ label: 'Upgrade now', onClick: () => console.log('upgrade') }}
      onClose={() => console.log('closed')}
    />
  );
}`}}}},p={render:()=>e.jsx(o,{variant:"info",icon:m,title:"This is a really long alert message that should wrap cleanly when the available space is narrow",description:"The alert should remain readable and balanced even when product copy is longer than expected.",action:{label:"Call to action",onClick:()=>console.log("Overflow action clicked")}}),name:"Overflow text",decorators:[r=>e.jsx("div",{className:"w-[320px]",children:e.jsx(r,{})})],parameters:{docs:{source:{code:`import { Info } from 'lucide-react';
import { Alert } from '@d4ai/x1compoenents/core';

export function OverflowAlertExample() {
  return (
    <div className="max-w-[320px]">
      <Alert
        variant="info"
        icon={Info}
        title="This is a really long alert message that should wrap cleanly when the available space is narrow"
        description="The alert should remain readable and balanced even when product copy is longer than expected."
      />
    </div>
  );
}`}}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'info',
    icon: Info,
    title: 'Alert banner message',
    description: 'This is a short supporting message.',
    action: {
      label: 'Call to action',
      onClick: () => console.log('Alert action clicked')
    },
    onClose: () => console.log('Alert closed')
  },
  parameters: {
    docs: {
      source: {
        code: \`import { Info } from 'lucide-react';
import { Alert, type AlertProps } from '@d4ai/x1compoenents/core';

const alert: AlertProps = {
  variant: 'info',
  icon: Info,
  title: 'Alert banner message',
  description: 'This is a short supporting message.',
  action: { label: 'Call to action', onClick: () => console.log('clicked') },
  onClose: () => console.log('closed'),
};

export function AlertExample() {
  return <Alert {...alert} />;
}\`
      }
    }
  }
}`,...n.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: () => <div className="flex flex-col gap-4">\r
      {variants.map(variant => {
      const Icon = variantIcons[variant];
      return <Alert key={variant} variant={variant} icon={Icon} title={\`\${variantLabels[variant]} alert message\`} action={{
        label: 'Call to action',
        onClick: () => console.log(\`\${variant} action clicked\`)
      }} />;
    })}\r
    </div>,
  name: 'Types',
  parameters: {
    docs: {
      description: {
        story: 'Use variants for meaning, not decoration. Keep the same intent-color mapping across products.'
      },
      source: {
        code: \`import { AlertCircle, AlertTriangle, Bell, CheckCircle2, Info } from 'lucide-react';
import { Alert } from '@d4ai/x1compoenents/core';

export function AlertTypesExample() {
  return (
    <div className="flex flex-col gap-4">
      <Alert variant="primary" icon={Bell} title="Primary alert message" />
      <Alert variant="success" icon={CheckCircle2} title="Success alert message" />
      <Alert variant="error" icon={AlertCircle} title="Error alert message" />
      <Alert variant="warning" icon={AlertTriangle} title="Warning alert message" />
      <Alert variant="info" icon={Info} title="Info alert message" />
    </div>
  );
}\`
      }
    }
  }
}`,...i.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <Alert variant="warning" icon={Phone} title="Update your billing details" description="Your saved payment method expires soon." action={{
    label: 'Update now',
    onClick: () => console.log('Update billing clicked')
  }} />,
  name: 'Alert with button',
  parameters: {
    docs: {
      source: {
        code: \`import { Phone } from 'lucide-react';
import { Alert } from '@d4ai/x1compoenents/core';

export function AlertWithButtonExample() {
  return (
    <Alert
      variant="warning"
      icon={Phone}
      title="Update your billing details"
      description="Your saved payment method expires soon."
      action={{ label: 'Update now', onClick: () => console.log('update billing') }}
    />
  );
}\`
      }
    }
  }
}`,...l.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => <Alert variant="error" icon={AlertCircle} title="Payment failed" description="Your credit card was declined. Please update your billing information." footerText="Error code: 4002" onClose={() => console.log('Alert closed')} />,
  name: 'Alert with footer text',
  parameters: {
    docs: {
      source: {
        code: \`import { AlertCircle } from 'lucide-react';
import { Alert } from '@d4ai/x1compoenents/core';

export function AlertWithFooterTextExample() {
  return (
    <Alert
      variant="error"
      icon={AlertCircle}
      title="Payment failed"
      description="Your credit card was declined. Please update your billing information."
      footerText="Error code: 4002"
      onClose={() => console.log('closed')}
    />
  );
}\`
      }
    }
  }
}`,...s.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => <Alert variant="dark" icon={Megaphone} title="Join us at Elevate" description="Registration is open for the product keynote." isSolid action={{
    label: 'RSVP now',
    onClick: () => console.log('RSVP clicked')
  }} />,
  name: 'Alert as an announcement',
  parameters: {
    docs: {
      source: {
        code: \`import { Megaphone } from 'lucide-react';
import { Alert } from '@d4ai/x1compoenents/core';

export function AnnouncementAlertExample() {
  return (
    <Alert
      variant="dark"
      icon={Megaphone}
      title="Join us at Elevate"
      description="Registration is open for the product keynote."
      isSolid
      action={{ label: 'RSVP now', onClick: () => console.log('rsvp') }}
    />
  );
}\`
      }
    }
  }
}`,...c.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => <Alert variant="primary" icon={Sparkles} title="7 days left on your trial" description="Upgrade now to keep access to automations and reporting." action={{
    label: 'Upgrade now',
    onClick: () => console.log('Upgrade clicked')
  }} onClose={() => console.log('Upgrade alert closed')} />,
  name: 'Alert as an opportunity to upgrade',
  parameters: {
    docs: {
      source: {
        code: \`import { Sparkles } from 'lucide-react';
import { Alert } from '@d4ai/x1compoenents/core';

export function UpgradeAlertExample() {
  return (
    <Alert
      variant="primary"
      icon={Sparkles}
      title="7 days left on your trial"
      description="Upgrade now to keep access to automations and reporting."
      action={{ label: 'Upgrade now', onClick: () => console.log('upgrade') }}
      onClose={() => console.log('closed')}
    />
  );
}\`
      }
    }
  }
}`,...d.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => <Alert variant="info" icon={Info} title="This is a really long alert message that should wrap cleanly when the available space is narrow" description="The alert should remain readable and balanced even when product copy is longer than expected." action={{
    label: 'Call to action',
    onClick: () => console.log('Overflow action clicked')
  }} />,
  name: 'Overflow text',
  decorators: [Story => <div className="w-[320px]">\r
        <Story />\r
      </div>],
  parameters: {
    docs: {
      source: {
        code: \`import { Info } from 'lucide-react';
import { Alert } from '@d4ai/x1compoenents/core';

export function OverflowAlertExample() {
  return (
    <div className="max-w-[320px]">
      <Alert
        variant="info"
        icon={Info}
        title="This is a really long alert message that should wrap cleanly when the available space is narrow"
        description="The alert should remain readable and balanced even when product copy is longer than expected."
      />
    </div>
  );
}\`
      }
    }
  }
}`,...p.parameters?.docs?.source}}};const me=["Overview","Types","AlertWithButton","AlertWithFooterText","AlertAsAnAnnouncement","AlertAsAnOpportunityToUpgrade","OverflowText"];export{c as AlertAsAnAnnouncement,d as AlertAsAnOpportunityToUpgrade,l as AlertWithButton,s as AlertWithFooterText,p as OverflowText,n as Overview,i as Types,me as __namedExportsOrder,pe as default};
