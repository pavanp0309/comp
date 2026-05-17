import{j as n}from"./jsx-runtime-u17CrQMm.js";import{c as ae,b as te,i as se,g as oe}from"./utils-RYKozMHl.js";import{d as de,$ as ue,a as ce,b as ne,i as ie}from"./Collection-BmTjrHl3.js";import{r as $,R as c}from"./iframe-C8Le9Kzu.js";import{i as v}from"./useFocus-BiT5Gox3.js";import{$ as be}from"./useLocalizedStringFormatter-D98AeMeK.js";import{C as le}from"./chevron-right-BHj8igKs.js";import{c as l}from"./cn-CEmwZijL.js";import"./clsx-B-dksMZM.js";import"./Hidden-CH1P8Vzi.js";import"./index-p1uNkf2V.js";import"./index-ChX4Befs.js";import"./useFocusable-D5gnXe4-.js";import"./index-LHJ7jyqM.js";import"./preload-helper-PPVm8Dsz.js";import"./context-m5dWz-6A.js";import"./createLucideIcon-DAqQKCFp.js";var h={};h={breadcrumbs:"عناصر الواجهة"};var g={};g={breadcrumbs:"Трохи хляб"};var B={};B={breadcrumbs:"Popis cesty"};var C={};C={breadcrumbs:"Brødkrummer"};var y={};y={breadcrumbs:"Breadcrumbs"};var D={};D={breadcrumbs:"Πλοηγήσεις breadcrumb"};var N={};N={breadcrumbs:"Breadcrumbs"};var E={};E={breadcrumbs:"Migas de pan"};var P={};P={breadcrumbs:"Lingiread"};var k={};k={breadcrumbs:"Navigointilinkit"};var I={};I={breadcrumbs:"Chemin de navigation"};var R={};R={breadcrumbs:"שבילי ניווט"};var j={};j={breadcrumbs:"Navigacijski putovi"};var A={};A={breadcrumbs:"Morzsamenü"};var S={};S={breadcrumbs:"Breadcrumb"};var L={};L={breadcrumbs:"パンくずリスト"};var M={};M={breadcrumbs:"탐색 표시"};var F={};F={breadcrumbs:"Naršymo kelias"};var w={};w={breadcrumbs:"Atpakaļceļi"};var K={};K={breadcrumbs:"Navigasjonsstier"};var O={};O={breadcrumbs:"Broodkruimels"};var T={};T={breadcrumbs:"Struktura nawigacyjna"};var _={};_={breadcrumbs:"Caminho detalhado"};var H={};H={breadcrumbs:"Categorias"};var U={};U={breadcrumbs:"Miez de pâine"};var z={};z={breadcrumbs:"Навигация"};var q={};q={breadcrumbs:"Navigačné prvky Breadcrumbs"};var J={};J={breadcrumbs:"Drobtine"};var G={};G={breadcrumbs:"Putanje navigacije"};var W={};W={breadcrumbs:"Sökvägar"};var V={};V={breadcrumbs:"İçerik haritaları"};var Z={};Z={breadcrumbs:"Навігаційна стежка"};var Q={};Q={breadcrumbs:"导航栏"};var X={};X={breadcrumbs:"導覽列"};var Y={};Y={"ar-AE":h,"bg-BG":g,"cs-CZ":B,"da-DK":C,"de-DE":y,"el-GR":D,"en-US":N,"es-ES":E,"et-EE":P,"fi-FI":k,"fr-FR":I,"he-IL":R,"hr-HR":j,"hu-HU":A,"it-IT":S,"ja-JP":L,"ko-KR":M,"lt-LT":F,"lv-LV":w,"nb-NO":K,"nl-NL":O,"pl-PL":T,"pt-BR":_,"pt-PT":H,"ro-RO":U,"ru-RU":z,"sk-SK":q,"sl-SI":J,"sr-SP":G,"sv-SE":W,"tr-TR":V,"uk-UA":Z,"zh-CN":Q,"zh-TW":X};function me(e){return e&&e.__esModule?e.default:e}function pe(e){let{"aria-label":a,...t}=e,s=be(me(Y),"@react-aria/breadcrumbs");return{navProps:{...v(t,{labelable:!0}),"aria-label":a||s.format("breadcrumbs")}}}const fe=$.createContext(null),x=$.createContext(null),$e=$.forwardRef(function(a,t){[a,t]=ae(a,t,x);let{CollectionRoot:s}=$.useContext(de),{navProps:o}=pe(a),r=v(a,{global:!0,labelable:!0});return c.createElement(ue,{content:c.createElement(ce,a)},d=>{var u;return c.createElement("ol",{ref:t,...te(r,o),slot:a.slot||void 0,style:a.style,className:(u=a.className)!==null&&u!==void 0?u:"react-aria-Breadcrumbs"},c.createElement(x.Provider,{value:a},c.createElement(s,{collection:d})))})});class ee extends ie{}ee.type="item";const xe=ne(ee,function(a,t,s){let o=s.nextKey==null,{isDisabled:r,onAction:d}=se(x),u={"aria-current":o?"page":null,isDisabled:r||o,onPress:()=>d?.(s.key)},i=oe({...s.props,children:s.rendered,values:{isDisabled:r||o,isCurrent:o},defaultClassName:"react-aria-Breadcrumb"}),b=v(a,{global:!0,labelable:!0});return delete b.id,c.createElement("li",{...b,...i,ref:t,"data-disabled":r||o||void 0,"data-current":o||void 0},c.createElement(fe.Provider,{value:u},i.children))});function ve(e){return e.button===0&&!e.defaultPrevented&&!e.metaKey&&!e.altKey&&!e.ctrlKey&&!e.shiftKey}function re({items:e,className:a,onNavigate:t,...s}){const o=(r,d)=>{!t||!ve(r)||(r.preventDefault(),t(d))};return n.jsx("nav",{"aria-label":"Breadcrumb",children:n.jsx($e,{className:l("flex items-center gap-1",a),...s,children:e.map((r,d)=>{const u=d===e.length-1,i=r.isCurrent??u;return n.jsxs(xe,{id:r.id,className:l("flex items-center gap-2 text-sm text-subtle"),children:[r.href&&!i?n.jsx("a",{href:r.href,onClick:b=>o(b,r.href??""),className:l("cursor-pointer outline-none transition-colors hover:text-default","focus-visible:rounded-sm focus-visible:ring-2 focus-visible:ring-soft"),children:r.label}):n.jsx("span",{className:l("cursor-default",i?"font-semibold text-default":"text-subtle"),children:r.label}),u?null:n.jsx(le,{"aria-hidden":!0,className:"h-3.5 w-3.5 text-default"})]},r.id)})})})}re.__docgenInfo={description:"",methods:[],displayName:"Breadcrumb",props:{items:{required:!0,tsType:{name:"Array",elements:[{name:"BreadcrumbItem"}],raw:"BreadcrumbItem[]"},description:""},className:{required:!1,tsType:{name:"string"},description:""},onNavigate:{required:!1,tsType:{name:"signature",type:"function",raw:"(href: string) => void",signature:{arguments:[{type:{name:"string"},name:"href"}],return:{name:"void"}}},description:"When provided, breadcrumb links use this instead of a full-page href navigation."}},composes:["Omit"]};const he=[{id:"dashboard",label:"Dashboard",href:"#"},{id:"imports",label:"Imports"}],we={title:"Navigation/Breadcrumb",component:re,tags:["autodocs"],parameters:{layout:"centered",docs:{description:{component:"Accessible breadcrumb navigation built with React Aria primitives."}}},args:{items:he,className:"px-1 py-1"}},m={parameters:{docs:{source:{code:`import { Breadcrumb, type BreadcrumbItem } from '@d4ai/x1compoenents/navigation';

const items: BreadcrumbItem[] = [
  { id: 'dashboard', label: 'Dashboard', href: '#' },
  { id: 'imports', label: 'Imports' },
];

export function BreadcrumbExample() {
  return <Breadcrumb items={items} className="px-1 py-1" />;
}`}}}},p={args:{items:[{id:"home",label:"Home",href:"#"},{id:"products",label:"Products",href:"#"},{id:"catalog",label:"Catalog",href:"#"},{id:"imports",label:"Imports"}]}},f={args:{items:[{id:"home",label:"Home",href:"#"},{id:"reports",label:"Reports",isCurrent:!0},{id:"monthly",label:"Monthly",href:"#"}]}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      source: {
        code: \`import { Breadcrumb, type BreadcrumbItem } from '@d4ai/x1compoenents/navigation';

const items: BreadcrumbItem[] = [
  { id: 'dashboard', label: 'Dashboard', href: '#' },
  { id: 'imports', label: 'Imports' },
];

export function BreadcrumbExample() {
  return <Breadcrumb items={items} className="px-1 py-1" />;
}\`
      }
    }
  }
}`,...m.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    items: [{
      id: 'home',
      label: 'Home',
      href: '#'
    }, {
      id: 'products',
      label: 'Products',
      href: '#'
    }, {
      id: 'catalog',
      label: 'Catalog',
      href: '#'
    }, {
      id: 'imports',
      label: 'Imports'
    }]
  }
}`,...p.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    items: [{
      id: 'home',
      label: 'Home',
      href: '#'
    }, {
      id: 'reports',
      label: 'Reports',
      isCurrent: true
    }, {
      id: 'monthly',
      label: 'Monthly',
      href: '#'
    }]
  }
}`,...f.parameters?.docs?.source}}};const Ke=["Overview","MultiLevel","CustomCurrentItem"];export{f as CustomCurrentItem,p as MultiLevel,m as Overview,Ke as __namedExportsOrder,we as default};
