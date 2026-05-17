import{j as u}from"./jsx-runtime-u17CrQMm.js";import{I as Z}from"./lucide-react-DrjJ5_bG.js";import{r as c,R as p}from"./iframe-C8Le9Kzu.js";import{b as $,a as ee,c as te,f as k,g as M,$ as ae,e as A,i as ne}from"./utils-RYKozMHl.js";import{$ as ie,a as V,b as se,d as q,f as oe,i as re,e as le}from"./Collection-BmTjrHl3.js";import{$ as de,a as ce}from"./SelectionIndicator-CfWI0rf_.js";import{$ as L}from"./Hidden-CH1P8Vzi.js";import{i as I,C as ue}from"./useFocus-BiT5Gox3.js";import{$ as O}from"./inertValue-Cd5bIF6M.js";import{$ as fe,a as be}from"./animation-i6jaHpuh.js";import{$ as pe}from"./useFocusable-D5gnXe4-.js";import{c as me,h as he}from"./SelectionManager-Dp0k2QDO.js";import{$ as U}from"./useLabels-DgcQG9o5.js";import{$ as ye}from"./useHasTabbableChild-CXYTYnAz.js";import{$ as ge}from"./context-m5dWz-6A.js";import{c as F,d as ve}from"./useFocusRing-D5p0vdZR.js";import{$ as $e}from"./useListState-CQ5YYrNJ.js";import{$ as xe}from"./useControlledState-Dbpl-Qec.js";import"./createLucideIcon-DAqQKCFp.js";import"./arrow-up-DxoOTM2U.js";import"./sun-L3se_IuR.js";import"./table-vhX7k6Kz.js";import"./calendar-hTtZWESZ.js";import"./check-CegvcdSf.js";import"./chevron-down-D6ru2PI8.js";import"./chevron-left-llkBUv2j.js";import"./chevron-right-BHj8igKs.js";import"./triangle-alert-Dv4B-MQw.js";import"./clock-CJ5Mbzav.js";import"./copy-DMBKI6we.js";import"./save-C8GOtKmh.js";import"./eye-BGY7QqBX.js";import"./thumbs-up-BQU-201G.js";import"./info-DglwgDyM.js";import"./loader-circle-r8PUFwiH.js";import"./minus-CPNj1cTm.js";import"./volume-x-DEVP021G.js";import"./plus-D5VzJAM2.js";import"./search-BxeUNYb7.js";import"./square-pen-D51-7h4q.js";import"./trash-2-BBSuPD8V.js";import"./x-XDQ8Xc9y.js";import"./preload-helper-PPVm8Dsz.js";import"./clsx-B-dksMZM.js";import"./index-p1uNkf2V.js";import"./index-ChX4Befs.js";import"./index-LHJ7jyqM.js";import"./useEvent-CMMbQKZ3.js";import"./scrollIntoView-v1koilcZ.js";import"./FocusScope-DdfXvHxi.js";import"./usePress-DiUNUHDM.js";const _=new WeakMap;function R(e,t,a){return e?(typeof t=="string"&&(t=t.replace(/\s+/g,"")),`${_.get(e)}-${a}-${t}`):""}function we(e,t,a){let{key:n,isDisabled:o,shouldSelectOnPressUp:r}=e,{selectionManager:s,selectedKey:l}=t,i=n===l,d=o||t.isDisabled||t.selectionManager.isDisabled(n),{itemProps:f,isPressed:b}=me({selectionManager:s,key:n,ref:a,isDisabled:d,shouldSelectOnPressUp:r,linkBehavior:"selection"}),y=R(t,n,"tab"),g=R(t,n,"tabpanel"),{tabIndex:v}=f,m=t.collection.getItem(n),w=I(m?.props,{labelable:!0});delete w.id;let X=ue(m?.props),{focusableProps:Y}=pe({isDisabled:d},a);return{tabProps:$(w,Y,X,f,{id:y,"aria-selected":i,"aria-disabled":d||void 0,"aria-controls":i?g:void 0,tabIndex:d?void 0:v,role:"tab"}),isSelected:i,isDisabled:d,isPressed:b}}function Ie(e,t,a){let n=ye(a)?void 0:0;var o;const r=R(t,(o=e.id)!==null&&o!==void 0?o:t?.selectedKey,"tabpanel"),s=U({...e,id:r,"aria-labelledby":R(t,t?.selectedKey,"tab")});return{tabPanelProps:$(s,{tabIndex:n,role:"tabpanel","aria-describedby":e["aria-describedby"],"aria-details":e["aria-details"]})}}class Se{getKeyLeftOf(t){return this.flipDirection?this.getNextKey(t):this.getPreviousKey(t)}getKeyRightOf(t){return this.flipDirection?this.getPreviousKey(t):this.getNextKey(t)}isDisabled(t){var a,n;return this.disabledKeys.has(t)||!!(!((n=this.collection.getItem(t))===null||n===void 0||(a=n.props)===null||a===void 0)&&a.isDisabled)}getFirstKey(){let t=this.collection.getFirstKey();return t!=null&&this.isDisabled(t)&&(t=this.getNextKey(t)),t}getLastKey(){let t=this.collection.getLastKey();return t!=null&&this.isDisabled(t)&&(t=this.getPreviousKey(t)),t}getKeyAbove(t){return this.tabDirection?null:this.getPreviousKey(t)}getKeyBelow(t){return this.tabDirection?null:this.getNextKey(t)}getNextKey(t){let a=t;do a=this.collection.getKeyAfter(a),a==null&&(a=this.collection.getFirstKey());while(a!=null&&this.isDisabled(a));return a}getPreviousKey(t){let a=t;do a=this.collection.getKeyBefore(a),a==null&&(a=this.collection.getLastKey());while(a!=null&&this.isDisabled(a));return a}constructor(t,a,n,o=new Set){this.collection=t,this.flipDirection=a==="rtl"&&n==="horizontal",this.disabledKeys=o,this.tabDirection=n==="horizontal"}}function Te(e,t,a){let{orientation:n="horizontal",keyboardActivation:o="automatic"}=e,{collection:r,selectionManager:s,disabledKeys:l}=t,{direction:i}=ge(),d=c.useMemo(()=>new Se(r,i,n,l),[r,l,n,i]),{collectionProps:f}=he({ref:a,selectionManager:s,keyboardDelegate:d,selectOnFocus:o==="automatic",disallowEmptySelection:!0,scrollRef:a,linkBehavior:"selection"}),b=ee();_.set(t,b);let y=U({...e,id:b});return{tabListProps:{...$(f,y),role:"tablist","aria-orientation":n,tabIndex:void 0}}}function Pe(e){var t;let[a,n]=xe(e.selectedKey,(t=e.defaultSelectedKey)!==null&&t!==void 0?t:null,e.onSelectionChange),o=c.useMemo(()=>a!=null?[a]:[],[a]),{collection:r,disabledKeys:s,selectionManager:l}=$e({...e,selectionMode:"single",disallowEmptySelection:!0,allowDuplicateSelectionEvents:!0,selectedKeys:o,onSelectionChange:d=>{if(d==="all")return;var f;let b=(f=d.values().next().value)!==null&&f!==void 0?f:null;b===a&&e.onSelectionChange&&e.onSelectionChange(b),n(b)}}),i=a!=null?r.getItem(a):null;return{collection:r,disabledKeys:s,selectionManager:l,selectedKey:a,setSelectedKey:n,selectedItem:i}}function Ke(e){var t,a;let n=Pe({...e,onSelectionChange:e.onSelectionChange?i=>{var d;i!=null&&((d=e.onSelectionChange)===null||d===void 0||d.call(e,i))}:void 0,suppressTextValueWarning:!0,defaultSelectedKey:(a=(t=e.defaultSelectedKey)!==null&&t!==void 0?t:j(e.collection,e.disabledKeys?new Set(e.disabledKeys):new Set))!==null&&a!==void 0?a:void 0}),{selectionManager:o,collection:r,selectedKey:s}=n,l=c.useRef(s);return c.useEffect(()=>{let i=s;e.selectedKey==null&&(o.isEmpty||i==null||!r.getItem(i))&&(i=j(r,n.disabledKeys),i!=null&&o.setSelectedKeys([i])),(i!=null&&o.focusedKey==null||!o.isFocused&&i!==l.current)&&o.setFocusedKey(i),l.current=i}),{...n,isDisabled:e.isDisabled||!1}}function j(e,t){let a=null;if(e){var n,o,r,s;for(a=e.getFirstKey();a!=null&&(t.has(a)||!((o=e.getItem(a))===null||o===void 0||(n=o.props)===null||n===void 0)&&n.isDisabled)&&a!==e.getLastKey();)a=e.getKeyAfter(a);a!=null&&(t.has(a)||!((s=e.getItem(a))===null||s===void 0||(r=s.props)===null||r===void 0)&&r.isDisabled)&&a===e.getLastKey()&&(a=e.getFirstKey())}return a}const N=c.createContext(null),x=c.createContext(null),De=c.forwardRef(function(t,a){[t,a]=te(t,a,N);let{children:n,orientation:o="horizontal"}=t;return n=c.useMemo(()=>typeof n=="function"?n({orientation:o,defaultChildren:null}):n,[n,o]),p.createElement(ie,{content:n},r=>p.createElement(Ce,{props:t,collection:r,tabsRef:a}))});function Ce({props:e,tabsRef:t,collection:a}){let{orientation:n="horizontal"}=e,o=Ke({...e,collection:a,children:void 0}),{focusProps:r,isFocused:s,isFocusVisible:l}=F({within:!0}),i=c.useMemo(()=>({orientation:n,isFocusWithin:s,isFocusVisible:l}),[n,s,l]),d=M({...e,defaultClassName:"react-aria-Tabs",values:i}),f=I(e,{global:!0});return p.createElement("div",{...$(f,d,r),ref:t,slot:e.slot||void 0,"data-focused":s||void 0,"data-orientation":n,"data-focus-visible":l||void 0,"data-disabled":o.isDisabled||void 0},p.createElement(A,{values:[[N,e],[x,o]]},d.children))}const Ee=c.forwardRef(function(t,a){return c.useContext(x)?p.createElement(Re,{props:t,forwardedRef:a}):p.createElement(V,t)});function Re({props:e,forwardedRef:t}){let a=c.useContext(x),{CollectionRoot:n}=c.useContext(q),{orientation:o="horizontal",keyboardActivation:r="automatic"}=ne(N),s=k(t),{tabListProps:l}=Te({...e,orientation:o,keyboardActivation:r},a,s),i=M({...e,children:null,defaultClassName:"react-aria-TabList",values:{orientation:o,state:a}}),d=I(e,{global:!0});return delete d.id,p.createElement("div",{...$(d,i,l),ref:s,"data-orientation":o||void 0},p.createElement(ce,null,p.createElement(n,{collection:a.collection,persistedKeys:oe(a.selectionManager.focusedKey)})))}class B extends re{}B.type="item";const ke=se(B,(e,t,a)=>{let n=c.useContext(x),o=k(t),{tabProps:r,isSelected:s,isDisabled:l,isPressed:i}=we({key:a.key,...e},n,o),{focusProps:d,isFocused:f,isFocusVisible:b}=F(),{hoverProps:y,isHovered:g}=ve({isDisabled:l,onHoverStart:e.onHoverStart,onHoverEnd:e.onHoverEnd,onHoverChange:e.onHoverChange}),v=M({...e,id:void 0,children:a.rendered,defaultClassName:"react-aria-Tab",values:{isSelected:s,isDisabled:l,isFocused:f,isFocusVisible:b,isPressed:i,isHovered:g}}),m=a.props.href?"a":"div",w=I(e,{global:!0});return delete w.id,delete w.onClick,p.createElement(m,{...$(w,v,r,d,y),ref:o,"data-selected":s||void 0,"data-disabled":l||void 0,"data-focused":f||void 0,"data-focus-visible":b||void 0,"data-pressed":i||void 0,"data-hovered":g||void 0},p.createElement(de.Provider,{value:{isSelected:s}},v.children))}),Me=L(function(t,a){let n=c.useContext(x),o=k(a),r=c.useRef(n.selectedKey),s=c.useRef(null),l=c.useRef(null);return ae(()=>{let i=o.current;if(i){if(l.current==null&&(l.current=/width|height|all/.test(window.getComputedStyle(i).transition)),l.current&&r.current!=null&&r.current!==n.selectedKey){i.style.setProperty("--tab-panel-width","auto"),i.style.setProperty("--tab-panel-height","auto");let{width:d,height:f}=i.getBoundingClientRect();s.current&&(s.current.width!==d||s.current.height!==f)&&(i.style.setProperty("--tab-panel-width",s.current.width+"px"),i.style.setProperty("--tab-panel-height",s.current.height+"px"),window.getComputedStyle(i).height,i.style.setProperty("--tab-panel-width",d+"px"),i.style.setProperty("--tab-panel-height",f+"px"),Promise.all(i.getAnimations().map(b=>b.finished)).then(()=>{i.style.setProperty("--tab-panel-width","auto"),i.style.setProperty("--tab-panel-height","auto")}).catch(()=>{}))}r.current=n.selectedKey}},[o,n.selectedKey]),n.selectedKey!=null&&n.selectedKey!==r.current&&o.current&&l.current&&(s.current=o.current.getBoundingClientRect()),p.createElement("div",{...t,ref:o,className:t.className||"react-aria-TabPanels"},p.createElement(V,t))}),Ne=L(function(t,a){const n=c.useContext(x);let o=k(a),r=n.selectedKey===t.id,[s,l]=c.useState(n.selectedKey!=null?r:null);s==null&&n.selectedKey!=null?l(r):!r&&s&&l(!1);let i=fe(o,r);return!r&&!t.shouldForceMount&&!i?null:p.createElement(Fe,{...t,tabPanelRef:o,isInitiallySelected:s||!1,isExiting:i})});function Fe(e){let t=c.useContext(x),{id:a,tabPanelRef:n,isInitiallySelected:o,isExiting:r,...s}=e,{tabPanelProps:l}=Ie(e,t,n),{focusProps:i,isFocused:d,isFocusVisible:f}=F(),b=t.selectedKey===e.id,y=be(n)&&!o,g=M({...e,defaultClassName:"react-aria-TabPanel",values:{isFocused:d,isFocusVisible:f,isInert:O(!b),isEntering:y,isExiting:r,state:t}}),v=I(s,{global:!0});delete v.id;let m=b?$(v,l,i,g):$(v,g);return p.createElement("div",{...m,ref:n,"data-focused":d||void 0,"data-focus-visible":f||void 0,inert:O(!b||e.inert),"data-inert":b?void 0:"true","data-entering":y||void 0,"data-exiting":r||void 0},p.createElement(A,{values:[[N,null],[x,null]]},p.createElement(q.Provider,{value:le},g.children)))}function W(e){return u.jsx(De,{...e,className:`
          flex py-5 px-5 w-full
          data-[orientation=horizontal]:flex-col
          data-[orientation=vertical]:flex-row
          gap-4
        `})}function H(e){return u.jsx(Ee,{...e,className:`
          flex
          data-[orientation=horizontal]:flex-row
          data-[orientation=horizontal]:border-b
          data-[orientation=horizontal]:border-b-border
          data-[orientation=vertical]:flex-col
        `})}function J(e){const{orientation:t,variant:a="default",className:n,...o}=e,r=`
          inline-flex items-center px-4 py-2 text-center font-medium
          focus:outline-hidden
          cursor-pointer
          data-[disabled]:pointer-events-none
          data-[disabled]:opacity-50
          data-[disabled]:cursor-not-allowed
          hover:text-primary
          text-default
          rounded
    `,f=t==="vertical"?`
      data-[selected]:bg-primary
      data-[selected]:text-primary-foreground
      active:bg-primary
      data-[selected]:-mr-px
      data-[selected]:rounded-l
    `:{default:`
        data-[selected]:bg-card
        data-[selected]:border
        data-[selected]:border-border
        data-[selected]:border-b-card
        data-[selected]:text-default
        data-[selected]:-mb-px
    `,"colored-border":`
  data-[selected]:text-primary
  data-[selected]:border-b-2
  data-[selected]:border-b-primary
  data-[selected]:bg-transparent
  rounded-none
`}[a];return u.jsx(ke,{...o,className:`${r} ${f} ${n??""}`})}function G(e){return u.jsx(Me,{...e,className:"flex-1"})}function Q(e){return u.jsx(Ne,{...e,className:"text-default text-justify"})}W.__docgenInfo={description:"",methods:[],displayName:"TabsRoot"};H.__docgenInfo={description:"",methods:[],displayName:"TabList"};J.__docgenInfo={description:"",methods:[],displayName:"Tab",props:{orientation:{required:!1,tsType:{name:"union",raw:"'horizontal' | 'vertical'",elements:[{name:"literal",value:"'horizontal'"},{name:"literal",value:"'vertical'"}]},description:""},variant:{required:!1,tsType:{name:"union",raw:"'default' | 'colored-border'",elements:[{name:"literal",value:"'default'"},{name:"literal",value:"'colored-border'"}]},description:""}}};G.__docgenInfo={description:"",methods:[],displayName:"TabPanels"};Q.__docgenInfo={description:"",methods:[],displayName:"TabPanel"};const z=(e,t=0)=>e?.title||e?.titleIcon||String(t);function h({data:e=[],orientation:t="horizontal",isDisabled:a=!1,variant:n="default"}){const[o,r]=c.useState(z(e[0],0));return c.useEffect(()=>{r(z(e[0],0))},[e]),u.jsxs(W,{selectedKey:o,onSelectionChange:s=>r(s),orientation:t,isDisabled:a,children:[u.jsx(H,{"aria-label":"Tabs Component",children:e.map((s,l)=>{const i=s.titleIcon?Z[s.titleIcon]:null,d=s.title||s.titleIcon||String(l);return u.jsx(J,{id:d,isDisabled:s.disabled,orientation:t,variant:n,children:u.jsxs("div",{className:"flex items-center gap-2",children:[i&&u.jsx(i,{className:"h-4 w-4"}),u.jsx("span",{children:s.title})]})},d)})}),u.jsx(G,{children:e.map((s,l)=>{const i=s.title||s.titleIcon||String(l);return u.jsx(Q,{id:i,children:s.content},i)})})]})}h.__docgenInfo={description:"",methods:[],displayName:"Tabs",props:{data:{required:!1,tsType:{name:"Array",elements:[{name:"TabsItemData"}],raw:"TabsItemData[]"},description:"",defaultValue:{value:"[]",computed:!1}},orientation:{required:!1,tsType:{name:"union",raw:"'horizontal' | 'vertical'",elements:[{name:"literal",value:"'horizontal'"},{name:"literal",value:"'vertical'"}]},description:"",defaultValue:{value:"'horizontal'",computed:!1}},isDisabled:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},variant:{required:!1,tsType:{name:"union",raw:"'default' | 'colored-border'",elements:[{name:"literal",value:"'default'"},{name:"literal",value:"'colored-border'"}]},description:"",defaultValue:{value:"'default'",computed:!1}}}};const Oe=[{title:"Overview",content:"Review account health, recent activity, and open follow-ups before making changes."},{title:"Users",content:"Manage invited users, team roles, and access requests for this workspace."},{title:"Billing",content:"View invoices, payment details, and subscription limits for the current plan."}],je=`import { Tabs, type TabsItemData } from '@d4ai/x1compoenents/navigation';

const tabs: TabsItemData[] = [
  {
    title: 'Overview',
    content: 'Review account health, recent activity, and open follow-ups.',
  },
  {
    title: 'Users',
    content: 'Manage invited users, team roles, and access requests.',
  },
  {
    title: 'Billing',
    content: 'View invoices, payment details, and subscription limits.',
  },
];

export function TabsExample() {
  return <Tabs data={tabs} />;
}`,ze=`import { Tabs, type TabsItemData } from '@d4ai/x1compoenents/navigation';

const tabs: TabsItemData[] = [
  {
    title: 'Messages',
    titleIcon: 'MessageSquare',
    content: 'Read recent customer conversations and internal notes.',
  },
  {
    title: 'Reports',
    titleIcon: 'ChartNoAxesColumn',
    content: 'Track weekly usage, conversion, and revenue trends.',
  },
  {
    title: 'Settings',
    titleIcon: 'Settings',
    content: 'Configure workspace preferences and notification rules.',
  },
];

export function TabsWithIconsExample() {
  return <Tabs data={tabs} />;
}`,Ae=`import { Tabs, type TabsItemData } from '@d4ai/x1compoenents/navigation';

const tabs: TabsItemData[] = [
  {
    title: '',
    titleIcon: 'Inbox',
    content: 'Unread requests and conversations.',
  },
  {
    title: '',
    titleIcon: 'CalendarDays',
    content: 'Upcoming launches, meetings, and reviews.',
  },
  {
    title: '',
    titleIcon: 'Info',
    content: 'Workspace details and support information.',
  },
];

export function IconOnlyTabsExample() {
  return <Tabs data={tabs} />;
}`,Ve=`import { Tabs, type TabsItemData } from '@d4ai/x1compoenents/navigation';

const tabs: TabsItemData[] = [
  // Add your tab items here.
];

export function VerticalTabsExample() {
  return <Tabs data={tabs} orientation="vertical" />;
}`,qe=`import { Tabs, type TabsItemData } from '@d4ai/x1compoenents/navigation';

const tabs: TabsItemData[] = [
  {
    title: 'Profile',
    content: 'Update display name, contact details, and profile visibility.',
  },
  {
    title: 'Security',
    content: 'Configure password, two-factor authentication, and session controls.',
  },
  {
    title: 'SSO',
    content: 'Single sign-on settings become available on enterprise plans.',
    disabled: true,
  },
];

export function DisabledTabExample() {
  return <Tabs data={tabs} />;
}`,Le=`import { Tabs, type TabsItemData } from '@d4ai/x1compoenents/navigation';

const tabs: TabsItemData[] = [
  // Add your tab items here.
];

export function DisabledTabsExample() {
  return <Tabs data={tabs} isDisabled />;
}`,Vt={title:"Navigation/Tabs",component:h,tags:["autodocs"],decorators:[e=>u.jsx("div",{className:"w-full max-w-[720px]",children:u.jsx(e,{})})],parameters:{layout:"padded",docs:{description:{component:"Tabs organize related sections on the same page and let users switch between panels without leaving their current workflow. Use tabs when each panel belongs to the same context and users need quick comparison or repeated access."}}},args:{data:Oe,orientation:"horizontal",isDisabled:!1,variant:"default"},argTypes:{data:{control:!1,description:"Tab items to render. Each item includes a title, optional lucide icon name, panel content, and optional disabled state."},orientation:{control:"select",options:["horizontal","vertical"],description:"Layout direction for the tab list."},isDisabled:{control:"boolean",description:"Disables the entire tab set."},variant:{control:"select",options:["default","colored-border"],description:"Visual style variant for tabs."}}},S={render:e=>u.jsx(h,{...e}),parameters:{docs:{source:{code:je}}}},T={render:e=>u.jsx(h,{...e,data:[{title:"Messages",titleIcon:"MessageSquare",content:"Read recent customer conversations and internal notes."},{title:"Reports",titleIcon:"ChartNoAxesColumn",content:"Track weekly usage, conversion, and revenue trends."},{title:"Settings",titleIcon:"Settings",content:"Configure workspace preferences and notification rules."}]}),name:"With icons",parameters:{docs:{source:{code:ze}}}},P={render:e=>u.jsx(h,{...e,data:[{title:"",titleIcon:"Inbox",content:"Unread requests and conversations."},{title:"",titleIcon:"CalendarDays",content:"Upcoming launches, meetings, and reviews."},{title:"",titleIcon:"Info",content:"Workspace details and support information."}]}),name:"Icon only",parameters:{docs:{description:{story:"Icon-only tabs should be reserved for compact interfaces where the icons are familiar and the surrounding context is clear."},source:{code:Ae}}}},K={render:()=>u.jsx(h,{data:[{title:"Roadmap",content:"Review planned work by quarter and confirm delivery priorities."},{title:"Milestones",content:"Track release checkpoints, owners, and readiness status."},{title:"Risks",content:"Monitor blockers that could affect the current launch plan."}],orientation:"vertical"}),parameters:{docs:{source:{code:Ve}}}},D={render:e=>u.jsx(h,{...e,data:[{title:"Profile",content:"Update display name, contact details, and profile visibility."},{title:"Security",content:"Configure password, two-factor authentication, and session controls."},{title:"SSO",content:"Single sign-on settings become available on enterprise plans.",disabled:!0}]}),name:"Disabled tab",parameters:{docs:{source:{code:qe}}}},C={render:e=>u.jsx(h,{...e,data:[{title:"Import",content:"Import settings are unavailable while the sync is running."},{title:"Mapping",content:"Field mapping is locked until the current import finishes."},{title:"Review",content:"Review results after the import completes."}],isDisabled:!0}),name:"All disabled",parameters:{docs:{source:{code:Le}}}},E={render:e=>u.jsx(h,{...e,data:[{title:"Overview",content:"Overview content"},{title:"Analytics",content:"Analytics content"},{title:"Settings",content:"Settings content"}]})};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: args => <Tabs {...args} />,
  parameters: {
    docs: {
      source: {
        code: overviewCode
      }
    }
  }
}`,...S.parameters?.docs?.source}}};T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: args => <Tabs {...args} data={[{
    title: 'Messages',
    titleIcon: 'MessageSquare',
    content: 'Read recent customer conversations and internal notes.'
  }, {
    title: 'Reports',
    titleIcon: 'ChartNoAxesColumn',
    content: 'Track weekly usage, conversion, and revenue trends.'
  }, {
    title: 'Settings',
    titleIcon: 'Settings',
    content: 'Configure workspace preferences and notification rules.'
  }]} />,
  name: 'With icons',
  parameters: {
    docs: {
      source: {
        code: withIconsCode
      }
    }
  }
}`,...T.parameters?.docs?.source}}};P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  render: args => <Tabs {...args} data={[{
    title: '',
    titleIcon: 'Inbox',
    content: 'Unread requests and conversations.'
  }, {
    title: '',
    titleIcon: 'CalendarDays',
    content: 'Upcoming launches, meetings, and reviews.'
  }, {
    title: '',
    titleIcon: 'Info',
    content: 'Workspace details and support information.'
  }]} />,
  name: 'Icon only',
  parameters: {
    docs: {
      description: {
        story: 'Icon-only tabs should be reserved for compact interfaces where the icons are familiar and the surrounding context is clear.'
      },
      source: {
        code: iconOnlyCode
      }
    }
  }
}`,...P.parameters?.docs?.source}}};K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: () => <Tabs data={[{
    title: 'Roadmap',
    content: 'Review planned work by quarter and confirm delivery priorities.'
  }, {
    title: 'Milestones',
    content: 'Track release checkpoints, owners, and readiness status.'
  }, {
    title: 'Risks',
    content: 'Monitor blockers that could affect the current launch plan.'
  }]} orientation="vertical" />,
  parameters: {
    docs: {
      source: {
        code: verticalCode
      }
    }
  }
}`,...K.parameters?.docs?.source}}};D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: args => <Tabs {...args} data={[{
    title: 'Profile',
    content: 'Update display name, contact details, and profile visibility.'
  }, {
    title: 'Security',
    content: 'Configure password, two-factor authentication, and session controls.'
  }, {
    title: 'SSO',
    content: 'Single sign-on settings become available on enterprise plans.',
    disabled: true
  }]} />,
  name: 'Disabled tab',
  parameters: {
    docs: {
      source: {
        code: disabledTabCode
      }
    }
  }
}`,...D.parameters?.docs?.source}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: args => <Tabs {...args} data={[{
    title: 'Import',
    content: 'Import settings are unavailable while the sync is running.'
  }, {
    title: 'Mapping',
    content: 'Field mapping is locked until the current import finishes.'
  }, {
    title: 'Review',
    content: 'Review results after the import completes.'
  }]} isDisabled />,
  name: 'All disabled',
  parameters: {
    docs: {
      source: {
        code: allDisabledCode
      }
    }
  }
}`,...C.parameters?.docs?.source}}};E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: args => <Tabs {...args} data={[{
    title: 'Overview',
    content: 'Overview content'
  }, {
    title: 'Analytics',
    content: 'Analytics content'
  }, {
    title: 'Settings',
    content: 'Settings content'
  }]} />
}`,...E.parameters?.docs?.source}}};const qt=["Overview","WithIcons","IconOnly","Vertical","DisabledTab","AllDisabled","ColoredBorder"];export{C as AllDisabled,E as ColoredBorder,D as DisabledTab,P as IconOnly,S as Overview,K as Vertical,T as WithIcons,qt as __namedExportsOrder,Vt as default};
