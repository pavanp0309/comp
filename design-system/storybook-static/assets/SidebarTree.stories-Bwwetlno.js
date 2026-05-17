import{j as o}from"./jsx-runtime-u17CrQMm.js";import{I as B}from"./lucide-react-DrjJ5_bG.js";import{r as y}from"./iframe-C8Le9Kzu.js";import{C as L}from"./chevron-down-D6ru2PI8.js";import{c}from"./cn-CEmwZijL.js";import"./createLucideIcon-DAqQKCFp.js";import"./arrow-up-DxoOTM2U.js";import"./sun-L3se_IuR.js";import"./table-vhX7k6Kz.js";import"./calendar-hTtZWESZ.js";import"./check-CegvcdSf.js";import"./chevron-left-llkBUv2j.js";import"./chevron-right-BHj8igKs.js";import"./triangle-alert-Dv4B-MQw.js";import"./clock-CJ5Mbzav.js";import"./copy-DMBKI6we.js";import"./save-C8GOtKmh.js";import"./eye-BGY7QqBX.js";import"./thumbs-up-BQU-201G.js";import"./info-DglwgDyM.js";import"./loader-circle-r8PUFwiH.js";import"./minus-CPNj1cTm.js";import"./volume-x-DEVP021G.js";import"./plus-D5VzJAM2.js";import"./search-BxeUNYb7.js";import"./square-pen-D51-7h4q.js";import"./trash-2-BBSuPD8V.js";import"./x-XDQ8Xc9y.js";import"./preload-helper-PPVm8Dsz.js";import"./clsx-B-dksMZM.js";const _=[];function I(s){return!!s.children?.length}function N(s){return s.flatMap(n=>[...I(n)&&n.expanded?[n.id]:[],...n.children?N(n.children):[]])}function A(s){const n=new Map;for(const l of s)if(I(l)&&l.expanded!==void 0&&n.set(l.id,l.expanded),l.children)for(const[h,x]of A(l.children))n.set(h,x);return n}function E({items:s=_,navData:n,sections:l,selectedKeys:h,onSelectionChange:x,onAction:P,className:v,sectionClassName:j,defaultExpandedKeys:D}){const m=n??l,S=y.useMemo(()=>m?.flatMap(e=>e.items)??s,[m,s]),[q,C]=y.useState(()=>{const e=N(S),t=D??[];return new Set([...e,...t])});y.useEffect(()=>{const e=A(S);e.size!==0&&C(t=>{const i=new Set(t);let a=!1;for(const[r,d]of e)d&&!i.has(r)&&(i.add(r),a=!0),!d&&i.has(r)&&(i.delete(r),a=!0);return a?i:t})},[S]);function M(e,t){C(i=>{const a=new Set(i);if(a.has(e))a.delete(e);else{for(const r of t)a.delete(r);a.add(e)}return a})}function F(e){x?.(new Set([e])),P?.(e)}function T(e,t=1,i=[]){const a=e.icon?B[e.icon]:null,r=!!e.children?.length,d=q.has(e.id),k=h?.has(e.id)??!1,O=i.filter(p=>p.id!==e.id&&p.children?.length).map(p=>p.id);return o.jsxs("li",{className:"flex flex-col",children:[o.jsxs("button",{type:"button",disabled:e.isDisabled,"aria-expanded":r?d:void 0,onClick:()=>r?M(e.id,O):F(e.id),style:{paddingLeft:`${(t-1)*14+8+(t>1?6:0)}px`,...!r&&{paddingRight:"2px"}},className:c("group/item flex w-full cursor-pointer items-center gap-1.5 rounded-md px-2 py-1.5 text-sm outline-none transition-colors",r?d?"bg-muted text-default":"text-subtle hover:bg-muted hover:text-soft":k?"font-medium text-default":"text-subtle hover:text-soft"),children:[a&&o.jsx(a,{className:c("w-3.5 shrink-0 transition-colors",d||k?"text-default":"text-subtle group-hover/item:text-soft")}),o.jsx("span",{className:c("flex-1 truncate text-left",r&&d&&"font-medium"),children:e.label}),r&&o.jsx(L,{className:c("w-3.5 shrink-0 transition-all duration-200",d?"rotate-180 text-default":"text-subtle group-hover/item:text-soft")})]}),r&&o.jsx("div",{className:c("grid transition-[grid-template-rows] duration-200 ease-in-out",d?"grid-rows-[1fr]":"grid-rows-[0fr]"),children:o.jsx("ul",{className:"overflow-hidden pt-0.5",children:e.children?.map(p=>T(p,t+1,e.children))})})]},e.id.toString())}function w(e,t,i){return o.jsx("div",{role:"tree","aria-label":t,className:c("w-full rounded-md bg-card p-1 outline-none",v),children:e.map(a=>T(a,1,i??e))})}if(m?.length){const e=m.flatMap(t=>t.items);return o.jsx("div",{className:c("flex w-full flex-col gap-4",v),children:m.map(t=>o.jsxs("section",{className:c("flex flex-col gap-2",j),children:[t.label&&o.jsx("h3",{className:"px-4 text-[10px] font-semibold uppercase tracking-[0.14em] text-subtle",children:t.label}),w(t.items,t.label??t.id.toString(),e)]},t.id.toString()))})}return w(s,"Sidebar navigation")}E.__docgenInfo={description:"",methods:[],displayName:"SidebarTree",props:{items:{required:!1,tsType:{name:"Array",elements:[{name:"SidebarTreeItem"}],raw:"SidebarTreeItem[]"},description:"",defaultValue:{value:"[]",computed:!1}},navData:{required:!1,tsType:{name:"Array",elements:[{name:"SidebarNavSection"}],raw:"SidebarNavSection[]"},description:""},sections:{required:!1,tsType:{name:"Array",elements:[{name:"SidebarNavSection"}],raw:"SidebarTreeSection[]"},description:""},selectedKeys:{required:!1,tsType:{name:"Set",elements:[{name:"Key"}],raw:"Set<Key>"},description:""},onSelectionChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(keys: Set<Key>) => void",signature:{arguments:[{type:{name:"Set",elements:[{name:"Key"}],raw:"Set<Key>"},name:"keys"}],return:{name:"void"}}},description:""},onAction:{required:!1,tsType:{name:"signature",type:"function",raw:"(key: Key) => void",signature:{arguments:[{type:{name:"Key"},name:"key"}],return:{name:"void"}}},description:""},className:{required:!1,tsType:{name:"string"},description:""},sectionClassName:{required:!1,tsType:{name:"string"},description:""},defaultExpandedKeys:{required:!1,tsType:{name:"Array",elements:[{name:"Key"}],raw:"Key[]"},description:""}}};const K=[{id:"catalog",label:"Catalog",icon:"FolderTree",children:[{id:"catalog-products",label:"Products",icon:"Package",children:[{id:"catalog-products-active",label:"Active Products",icon:"CheckCircle2"},{id:"catalog-products-archived",label:"Archived Products",icon:"Archive"}]},{id:"catalog-categories",label:"Categories",icon:"Tags"}]},{id:"orders",label:"Orders",icon:"ShoppingCart",children:[{id:"orders-pending",label:"Pending",icon:"Clock3"},{id:"orders-completed",label:"Completed",icon:"CircleCheckBig"}]},{id:"settings",label:"Settings",icon:"Settings"}],xe={title:"Navigation/SidebarTree",component:E,tags:["autodocs"],parameters:{layout:"centered",docs:{description:{component:"Multi-level sidebar navigation tree with expand/collapse support and right-side chevrons."}}},args:{items:K,className:"w-72"}},u={parameters:{docs:{source:{code:`import { SidebarTree, type SidebarTreeItem } from '@d4ai/x1compoenents/navigation';

const items: SidebarTreeItem[] = [
  {
    id: 'catalog',
    label: 'Catalog',
    icon: 'FolderTree',
    children: [
      {
        id: 'catalog-products',
        label: 'Products',
        icon: 'Package',
        children: [
          { id: 'catalog-products-active', label: 'Active Products', icon: 'CheckCircle2' },
          { id: 'catalog-products-archived', label: 'Archived Products', icon: 'Archive' },
        ],
      },
      { id: 'catalog-categories', label: 'Categories', icon: 'Tags' },
    ],
  },
  {
    id: 'orders',
    label: 'Orders',
    icon: 'ShoppingCart',
    children: [
      { id: 'orders-pending', label: 'Pending', icon: 'Clock3' },
      { id: 'orders-completed', label: 'Completed', icon: 'CircleCheckBig' },
    ],
  },
  { id: 'settings', label: 'Settings', icon: 'Settings' },
];

export function SidebarTreeExample() {
  return <SidebarTree items={items} className="w-72" />;
}`}}}},g={args:{defaultExpandedKeys:["catalog","catalog-products"]}},f={args:{items:[...K,{id:"admin",label:"Admin",isDisabled:!0,children:[{id:"admin-users",label:"Users"}]}]}},W=[{id:"main",label:"Main",items:[{id:"dashboard",label:"Dashboard",icon:"LayoutDashboard",children:[{id:"dashboard-overview",label:"Overview",icon:"ChartColumnBig"},{id:"dashboard-imports",label:"Imports",icon:"Download"}]}]},{id:"admin",label:"Admin",items:[{id:"app-config",label:"Application Config",icon:"PanelsTopLeft",children:[{id:"app-config-flags",label:"Feature Flags",icon:"Flag"},{id:"app-config-secrets",label:"Secrets",icon:"KeyRound"}]},{id:"system-config",label:"System Config",icon:"Settings",children:[{id:"system-config-audit",label:"Audit Logs",icon:"FileText"}]}]}],b={args:{items:void 0,sections:W,className:"w-72",defaultExpandedKeys:["dashboard","app-config"]}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      source: {
        code: \`import { SidebarTree, type SidebarTreeItem } from '@d4ai/x1compoenents/navigation';

const items: SidebarTreeItem[] = [
  {
    id: 'catalog',
    label: 'Catalog',
    icon: 'FolderTree',
    children: [
      {
        id: 'catalog-products',
        label: 'Products',
        icon: 'Package',
        children: [
          { id: 'catalog-products-active', label: 'Active Products', icon: 'CheckCircle2' },
          { id: 'catalog-products-archived', label: 'Archived Products', icon: 'Archive' },
        ],
      },
      { id: 'catalog-categories', label: 'Categories', icon: 'Tags' },
    ],
  },
  {
    id: 'orders',
    label: 'Orders',
    icon: 'ShoppingCart',
    children: [
      { id: 'orders-pending', label: 'Pending', icon: 'Clock3' },
      { id: 'orders-completed', label: 'Completed', icon: 'CircleCheckBig' },
    ],
  },
  { id: 'settings', label: 'Settings', icon: 'Settings' },
];

export function SidebarTreeExample() {
  return <SidebarTree items={items} className="w-72" />;
}\`
      }
    }
  }
}`,...u.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    defaultExpandedKeys: ['catalog', 'catalog-products']
  }
}`,...g.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    items: [...items, {
      id: 'admin',
      label: 'Admin',
      isDisabled: true,
      children: [{
        id: 'admin-users',
        label: 'Users'
      }]
    }]
  }
}`,...f.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    items: undefined,
    sections: sectionItems,
    className: 'w-72',
    defaultExpandedKeys: ['dashboard', 'app-config']
  }
}`,...b.parameters?.docs?.source}}};const Se=["Overview","DefaultExpanded","WithDisabledItem","WithSections"];export{g as DefaultExpanded,u as Overview,f as WithDisabledItem,b as WithSections,Se as __namedExportsOrder,xe as default};
