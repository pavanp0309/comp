import{j as c}from"./jsx-runtime-u17CrQMm.js";import{r as o,R as x}from"./iframe-C8Le9Kzu.js";import{c as w}from"./clsx-B-dksMZM.js";import{I as S}from"./lucide-react-DrjJ5_bG.js";import{a as q,$ as R}from"./Button-C0IOv5rp.js";import{$ as k}from"./Heading-Do7cANPZ.js";import{C as _}from"./chevron-down-D6ru2PI8.js";import{a as y,l as W,$ as H,c as F,g as V,e as L,h as B,b as M}from"./utils-RYKozMHl.js";import{i as O}from"./useFocus-BiT5Gox3.js";import{$ as Y}from"./useControlledState-Dbpl-Qec.js";import{r as z}from"./index-p1uNkf2V.js";import{$ as G}from"./useEvent-CMMbQKZ3.js";import{c as J}from"./useFocusRing-D5p0vdZR.js";import"./preload-helper-PPVm8Dsz.js";import"./createLucideIcon-DAqQKCFp.js";import"./arrow-up-DxoOTM2U.js";import"./sun-L3se_IuR.js";import"./table-vhX7k6Kz.js";import"./calendar-hTtZWESZ.js";import"./check-CegvcdSf.js";import"./chevron-left-llkBUv2j.js";import"./chevron-right-BHj8igKs.js";import"./triangle-alert-Dv4B-MQw.js";import"./clock-CJ5Mbzav.js";import"./copy-DMBKI6we.js";import"./save-C8GOtKmh.js";import"./eye-BGY7QqBX.js";import"./thumbs-up-BQU-201G.js";import"./info-DglwgDyM.js";import"./loader-circle-r8PUFwiH.js";import"./minus-CPNj1cTm.js";import"./volume-x-DEVP021G.js";import"./plus-D5VzJAM2.js";import"./search-BxeUNYb7.js";import"./square-pen-D51-7h4q.js";import"./trash-2-BBSuPD8V.js";import"./x-XDQ8Xc9y.js";import"./LiveAnnouncer-Cy654hVN.js";import"./Hidden-CH1P8Vzi.js";import"./usePress-DiUNUHDM.js";import"./useFocusable-D5gnXe4-.js";import"./RSPContexts-z1I5Bp7u.js";import"./index-ChX4Befs.js";function K(s,e,a){let{isDisabled:n}=s,l=y(),r=y(),u=W(),i=o.useRef(null),d=o.useCallback(()=>{i.current=requestAnimationFrame(()=>{a.current&&a.current.setAttribute("hidden","until-found")}),z.flushSync(()=>{e.toggle()})},[a,e]);G(a,"beforematch",d);let p=o.useRef(null);return H(()=>{if(i.current&&cancelAnimationFrame(i.current),a.current&&!u){let t=a.current;p.current==null||typeof t.getAnimations!="function"?e.isExpanded?(t.removeAttribute("hidden"),t.style.setProperty("--disclosure-panel-width","auto"),t.style.setProperty("--disclosure-panel-height","auto")):(t.setAttribute("hidden","until-found"),t.style.setProperty("--disclosure-panel-width","0px"),t.style.setProperty("--disclosure-panel-height","0px")):e.isExpanded!==p.current&&(e.isExpanded?(t.removeAttribute("hidden"),t.style.setProperty("--disclosure-panel-width",t.scrollWidth+"px"),t.style.setProperty("--disclosure-panel-height",t.scrollHeight+"px"),Promise.all(t.getAnimations().map(f=>f.finished)).then(()=>{t.style.setProperty("--disclosure-panel-width","auto"),t.style.setProperty("--disclosure-panel-height","auto")}).catch(()=>{})):(t.style.setProperty("--disclosure-panel-width",t.scrollWidth+"px"),t.style.setProperty("--disclosure-panel-height",t.scrollHeight+"px"),window.getComputedStyle(t).height,t.style.setProperty("--disclosure-panel-width","0px"),t.style.setProperty("--disclosure-panel-height","0px"),Promise.all(t.getAnimations().map(f=>f.finished)).then(()=>t.setAttribute("hidden","until-found")).catch(()=>{}))),p.current=e.isExpanded}},[n,a,e.isExpanded,u]),o.useEffect(()=>()=>{i.current&&cancelAnimationFrame(i.current)},[]),{buttonProps:{id:l,"aria-expanded":e.isExpanded,"aria-controls":r,onPress:t=>{!n&&t.pointerType!=="keyboard"&&e.toggle()},isDisabled:n,onPressStart(t){t.pointerType==="keyboard"&&!n&&e.toggle()}},panelProps:{id:r,role:"group","aria-labelledby":l,"aria-hidden":!e.isExpanded,hidden:u?!e.isExpanded:void 0}}}function Q(s){let[e,a]=Y(s.isExpanded,s.defaultExpanded||!1,s.onExpandedChange);const n=o.useCallback(()=>{a(!0)},[a]),l=o.useCallback(()=>{a(!1)},[a]),r=o.useCallback(()=>{a(!e)},[a,e]);return{isExpanded:e,setExpanded:a,expand:n,collapse:l,toggle:r}}const U=o.createContext(null),X=o.createContext(null),Z=o.createContext(null),ee=o.createContext(null),te=o.forwardRef(function(e,a){[e,a]=F(e,a,X);let n=o.useContext(U),{id:l,...r}=e,u=y();l||(l=u);let i=n?n.expandedKeys.has(l):e.isExpanded,d=Q({...e,isExpanded:i,onExpandedChange(N){var h;n&&n.toggleKey(l),(h=e.onExpandedChange)===null||h===void 0||h.call(e,N)}}),p=x.useRef(null),t=e.isDisabled||n?.isDisabled||!1,{buttonProps:f,panelProps:C}=K({...e,isExpanded:i,isDisabled:t},d,p),{isFocusVisible:$,focusProps:D}=J({within:!0}),I=V({...e,id:void 0,defaultClassName:"react-aria-Disclosure",values:{isExpanded:d.isExpanded,isDisabled:t,isFocusVisibleWithin:$,state:d}}),j=O(r,{global:!0});return x.createElement(L,{values:[[q,{slots:{[B]:{},trigger:f}}],[ee,{panelProps:C,panelRef:p}],[Z,d]]},x.createElement("div",{...M(j,I,D),ref:a,"data-expanded":d.isExpanded||void 0,"data-disabled":t||void 0,"data-focus-visible-within":$||void 0},I.children))});function E({title:s,titleIcon:e,isExpanded:a,disabled:n,onClick:l}){const r=e?S[e]:null;return c.jsx(k,{children:c.jsxs(R,{slot:"trigger",isDisabled:n,onPress:l,"aria-expanded":a,className:"font-sans text-default text-sm flex w-full items-center justify-between px-5 py-4 font-semibold transition aria-expanded:bg-muted",children:[c.jsxs("div",{className:"flex items-center gap-2",children:[r&&c.jsx(r,{className:"h-4 w-4"}),c.jsx("span",{children:s})]}),c.jsx(_,{size:18,className:`transition-transform ${a?"rotate-180":""}`})]})})}E.__docgenInfo={description:"",methods:[],displayName:"AccordionHeader",props:{title:{required:!1,tsType:{name:"string"},description:""},titleIcon:{required:!1,tsType:{name:"union",raw:"IconName | ''",elements:[{name:"unknown"},{name:"literal",value:"''"}]},description:""},isExpanded:{required:!0,tsType:{name:"boolean"},description:""},disabled:{required:!1,tsType:{name:"boolean"},description:""},onClick:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},className:{required:!1,tsType:{name:"string"},description:""}}};function v({children:s,isOpen:e}){const a=o.useRef(null),[n,l]=o.useState("0px"),r=o.useCallback(()=>{a.current&&l(e?`${a.current.scrollHeight}px`:"0px")},[e]);return o.useEffect(()=>{r()},[r]),o.useEffect(()=>{if(e)return window.addEventListener("resize",r),()=>{window.removeEventListener("resize",r)}},[e,r]),c.jsx("div",{ref:a,style:{height:n},className:"overflow-hidden px-5 py-4 text-sm text-default duration-300 ease-in-out",children:s})}v.__docgenInfo={description:"",methods:[],displayName:"AccordionPanel",props:{children:{required:!0,tsType:{name:"ReactNode"},description:""},isOpen:{required:!1,tsType:{name:"boolean"},description:""}}};const A=({open:s,onOpenChange:e,children:a,...n})=>c.jsx(te,{...n,open:s,onOpenChange:e,defaultExpanded:s,children:a});A.__docgenInfo={description:"",methods:[],displayName:"ReactDisclosure",props:{open:{required:!0,tsType:{name:"boolean"},description:""},onOpenChange:{required:!0,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""}},composes:["AriaDisclosureProps"]};function T({item:s,isOpen:e,onToggle:a,className:n}){return c.jsxs(A,{open:e,onOpenChange:a,isDisabled:s.disabled,className:w("border border-border rounded-md",n,s.disabled&&"opacity-50 cursor-not-allowed bg-muted"),children:[c.jsx(E,{title:s.title,isExpanded:e,disabled:s.disabled,titleIcon:s.titleIcon,onClick:s.disabled?void 0:a,className:w(s.disabled&&"text-subtle")}),e&&c.jsx(v,{isOpen:e,children:s.description})]})}T.__docgenInfo={description:"",methods:[],displayName:"AccordionItem",props:{item:{required:!0,tsType:{name:"AccordionItemData"},description:""},isOpen:{required:!0,tsType:{name:"boolean"},description:""},onToggle:{required:!0,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},className:{required:!1,tsType:{name:"string"},description:""}}};function P({data:s=[],allowsMultipleExpanded:e=!0,itemSpacingClass:a="mt-3"}){const n=s.map((i,d)=>i.defaultExpanded&&!i.disabled?d:null).filter(i=>i!==null),[l,r]=o.useState(n),u=(i,d)=>{d||r(p=>{const t=p.includes(i);return e?t?p.filter(f=>f!==i):[...p,i]:t?[]:[i]})};return c.jsx("div",{className:"hs-accordion-group px-5 py-5",children:s.map((i,d)=>c.jsx(T,{item:i,isOpen:l.includes(d),onToggle:()=>u(d,i.disabled),className:d>0?a:""},d))})}P.__docgenInfo={description:"",methods:[],displayName:"Accordion",props:{data:{required:!1,tsType:{name:"Array",elements:[{name:"AccordionItemData"}],raw:"AccordionItemData[]"},description:"",defaultValue:{value:"[]",computed:!1}},allowsMultipleExpanded:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"true",computed:!1}},itemSpacingClass:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:"'mt-3'",computed:!1}}}};const Je={title:"Disclosure/Accordion",component:P,tags:["autodocs"],parameters:{layout:"fullscreen",docs:{description:{component:"Progressive disclosure of stacked content sections. Use for FAQs, settings groups, and collapsible content panels."}}}},ae=[{title:"What is included in the plan?",titleIcon:"",defaultExpanded:!0,disabled:!1,description:"The plan includes access to core features, priority support, and monthly usage reports."},{title:"Can I cancel at any time?",titleIcon:"",defaultExpanded:!1,disabled:!1,description:"Yes, you can cancel your subscription from account settings."},{title:"How do I upgrade my plan?",titleIcon:"",defaultExpanded:!1,disabled:!1,description:"Go to Billing and select a new plan to upgrade instantly."}],m={args:{data:ae},parameters:{docs:{source:{code:`import { Accordion, type AccordionItemData } from '@d4ai/x1compoenents/disclosure';

const items: AccordionItemData[] = [
  {
    title: 'What is included in the plan?',
    titleIcon: '',
    defaultExpanded: true,
    disabled: false,
    description: 'The plan includes unlimited access to all core features, priority support, and monthly usage reports.',
  },
  {
    title: 'Can I cancel at any time?',
    titleIcon: '',
    defaultExpanded: false,
    disabled: false,
    description: 'Yes, you can cancel your subscription at any time from your account settings.',
  },
  {
    title: 'How do I upgrade my plan?',
    titleIcon: '',
    defaultExpanded: false,
    disabled: false,
    description: 'Go to Billing in your account dashboard and select a new plan to upgrade instantly.',
  },
];

export function AccordionExample() {
  return <Accordion data={items} />;
}`}}}},se=[{title:"Twitter",titleIcon:"Twitter",defaultExpanded:!0,disabled:!1,description:"Twitter (now called X) is used as a microblogging and social networking platform for sharing short posts (tweets) of text, images, and videos, enabling real-time updates, news, opinions, and connecting with others globally through following, retweeting, hashtags, and direct messaging, serving purposes from personal communication to following live events, brands, and public figures."},{title:"Instagram",titleIcon:"Instagram",defaultExpanded:!1,disabled:!1,description:"Instagram is a popular mobile-first social media platform used for sharing photos, videos, and short-form Reels, alongside temporary 24-hour Stories and private messaging."},{title:"Facebook",titleIcon:"Facebook",defaultExpanded:!1,disabled:!1,description:"Facebook is a major social networking platform owned by Meta with over 3 billion monthly active users as of early 2026. It is primarily used to connect with friends and family, share photos, videos, and updates, and join groups based on shared interests."}],g={args:{data:se}},ne=[{title:"Accordion Item #1",titleIcon:"",defaultExpanded:!0,disabled:!0,description:" Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse malesuada lacus ex, sit amet blandit leo lobortis eget."},{title:"Accordion Item #2",titleIcon:"",defaultExpanded:!1,disabled:!1,description:" Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse malesuada lacus ex, sit amet blandit leo lobortis eget."},{title:"Accordion Item #3",titleIcon:"",defaultExpanded:!1,disabled:!1,description:"This is the second item's accordion body. It is hidden by default, until the collapse plugin adds the appropriate classes that we use to style each element. These classes control the overall appearance, as well as the showing and hiding via CSS transitions. You can modify any of this with custom CSS or overriding our default variables. It's also worth noting that just about any HTML can go within the accordion body , though the transition does limit overflow."}],b={args:{data:ne}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    data: overviewItems
  },
  parameters: {
    docs: {
      source: {
        code: \`import { Accordion, type AccordionItemData } from '@d4ai/x1compoenents/disclosure';

const items: AccordionItemData[] = [
  {
    title: 'What is included in the plan?',
    titleIcon: '',
    defaultExpanded: true,
    disabled: false,
    description: 'The plan includes unlimited access to all core features, priority support, and monthly usage reports.',
  },
  {
    title: 'Can I cancel at any time?',
    titleIcon: '',
    defaultExpanded: false,
    disabled: false,
    description: 'Yes, you can cancel your subscription at any time from your account settings.',
  },
  {
    title: 'How do I upgrade my plan?',
    titleIcon: '',
    defaultExpanded: false,
    disabled: false,
    description: 'Go to Billing in your account dashboard and select a new plan to upgrade instantly.',
  },
];

export function AccordionExample() {
  return <Accordion data={items} />;
}\`
      }
    }
  }
}`,...m.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    data: itemsWithTitleIcons
  }
}`,...g.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    data: disabledItems
  }
}`,...b.parameters?.docs?.source}}};const Ke=["Overview","WithTitleIcons","Disabled"];export{b as Disabled,m as Overview,g as WithTitleIcons,Ke as __namedExportsOrder,Je as default};
