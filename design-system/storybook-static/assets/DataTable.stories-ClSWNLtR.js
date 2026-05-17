import{j as a}from"./jsx-runtime-u17CrQMm.js";import{P as D,a as z,D as d}from"./DataTable-D_t6PIkB.js";import{T as N}from"./Tooltip-BkKCuftX.js";import{I as S}from"./IconButton-BtzQrtcD.js";import{E as x,B as V,a as L,A as H,S as I}from"./lucide-react-DrjJ5_bG.js";import{E}from"./eye-BGY7QqBX.js";import{S as A}from"./square-pen-D51-7h4q.js";import{D as B}from"./save-C8GOtKmh.js";import{T as q}from"./trash-2-BBSuPD8V.js";import{C as w}from"./copy-DMBKI6we.js";import{c as y}from"./cn-CEmwZijL.js";import{F as M}from"./table-vhX7k6Kz.js";import"./iframe-C8Le9Kzu.js";import"./preload-helper-PPVm8Dsz.js";import"./Button-C0IOv5rp.js";import"./utils-RYKozMHl.js";import"./clsx-B-dksMZM.js";import"./LiveAnnouncer-Cy654hVN.js";import"./Hidden-CH1P8Vzi.js";import"./useFocus-BiT5Gox3.js";import"./usePress-DiUNUHDM.js";import"./useFocusRing-D5p0vdZR.js";import"./index-p1uNkf2V.js";import"./index-ChX4Befs.js";import"./useFocusable-D5gnXe4-.js";import"./normalizeValidationRules-aDCFdsPd.js";import"./Dialog-CVSvU4RY.js";import"./RSPContexts-z1I5Bp7u.js";import"./OverlayArrow-R_7qh4wL.js";import"./number-a7HNkVVw.js";import"./context-m5dWz-6A.js";import"./useControlledState-Dbpl-Qec.js";import"./Collection-BmTjrHl3.js";import"./index-LHJ7jyqM.js";import"./Separator-CIUBUYd7.js";import"./SelectionManager-Dp0k2QDO.js";import"./useEvent-CMMbQKZ3.js";import"./scrollIntoView-v1koilcZ.js";import"./FocusScope-DdfXvHxi.js";import"./useCollator-S1Td_-Dq.js";import"./SelectionIndicator-CfWI0rf_.js";import"./Text-DbIon1dC.js";import"./useLocalizedStringFormatter-D98AeMeK.js";import"./PortalProvider-CJut8jhi.js";import"./animation-i6jaHpuh.js";import"./ariaHideOutside-DbRBoZ9a.js";import"./useLabels-DgcQG9o5.js";import"./VisuallyHidden-CcON31UI.js";import"./Button-B6Tw_w99.js";import"./x-XDQ8Xc9y.js";import"./createLucideIcon-DAqQKCFp.js";import"./search-BxeUNYb7.js";import"./chevron-left-llkBUv2j.js";import"./plus-D5VzJAM2.js";import"./chevron-down-D6ru2PI8.js";import"./chevron-right-BHj8igKs.js";import"./check-CegvcdSf.js";import"./thumbs-up-BQU-201G.js";import"./GridList-BLb2-DGV.js";import"./DragAndDrop-QGm1HNdI.js";import"./ListBox-D1IIupcJ.js";import"./inertValue-Cd5bIF6M.js";import"./useLabel-CXpwvGqb.js";import"./useListState-CQ5YYrNJ.js";import"./useGridListItem-Fk6SQZCT.js";import"./useUpdateEffect-BUbR0CAF.js";import"./useHasTabbableChild-CXYTYnAz.js";import"./useGridListSelectionCheckbox-B57__4l-.js";import"./useDragAndDrop-ixo0gazZ.js";import"./Checkbox-DykgqxHP.js";import"./Checkbox-BFhpcG-f.js";import"./Form-BK7Q-Ldl.js";import"./useFormValidation-CQ4EFbV7.js";import"./useToggleState-fLZyjf_2.js";import"./useFormReset-BNEqiOfL.js";import"./FieldError-D2t4E4F5.js";import"./arrow-up-DxoOTM2U.js";import"./sun-L3se_IuR.js";import"./calendar-hTtZWESZ.js";import"./triangle-alert-Dv4B-MQw.js";import"./clock-CJ5Mbzav.js";import"./info-DglwgDyM.js";import"./loader-circle-r8PUFwiH.js";import"./minus-CPNj1cTm.js";import"./volume-x-DEVP021G.js";const P={archive:{icon:H,label:"Archive"},clone:{icon:w,label:"Clone"},copy:{icon:w,label:"Copy"},delete:{icon:q,label:"Delete"},download:{icon:B,label:"Download"},edit:{icon:A,label:"Edit"},open:{icon:L,label:"Open"},suspend:{icon:V,label:"Suspend"},view:{icon:E,label:"View"}};function F(i){return i.split(/[-_\s]+/).filter(Boolean).map(o=>o.charAt(0).toUpperCase()+o.slice(1)).join(" ")}function j(i){const o=i.type??i.key??"action",l=P[o];return{...i,key:i.key??o,type:o,icon:i.icon??l?.icon??x,label:i.label??l?.label??F(o),variant:i.variant??l?.variant??"default"}}function h({row:i,items:o,visibleCount:l=2}){const r=o.map(j),n=r.slice(0,l),t=r.slice(l),g=e=>typeof e.disabled=="function"?e.disabled(i):e.disabled??!1,f=t.filter(e=>e.variant!=="destructive"),v=t.filter(e=>e.variant==="destructive");return a.jsxs("div",{className:"flex items-center gap-1",children:[n.map(e=>{const c=e.icon,s=g(e);return a.jsx(N,{content:e.label,placement:"top",delay:100,element:a.jsx(S,{icon:a.jsx(c,{size:14}),"aria-label":e.label,size:"sm",variant:e.variant==="destructive"?"destructive":"ghost",isDisabled:s,onPress:()=>!s&&e.onClick(i),className:y("h-7 w-7 rounded-xl border border-border p-2 hover:border-dim",e.variant==="destructive"&&"text-error-600 hover:bg-error-50",e.className)})},e.key)}),t.length>0&&a.jsx(D,{isNonModal:!0,placement:"bottom end",trigger:a.jsx(S,{icon:a.jsx(x,{size:14}),"aria-label":"More actions",size:"sm",variant:"ghost",className:"h-7 w-7"}),children:a.jsx(z,{padding:"none",children:a.jsxs("div",{className:"min-w-32 py-0.5",children:[f.map(e=>{const c=e.icon,s=g(e);return a.jsxs("button",{type:"button",disabled:s,onClick:()=>e.onClick(i),className:y("w-full flex items-center gap-2 px-2.5 py-1.5 text-xs text-left","hover:bg-muted transition-colors cursor-pointer","disabled:opacity-50 disabled:cursor-not-allowed","text-soft"),children:[a.jsx(c,{size:12,className:"shrink-0 text-subtle"}),e.label]},e.key)}),f.length>0&&v.length>0&&a.jsx("div",{className:"border-t border-border"}),v.map(e=>{const c=e.icon,s=g(e);return a.jsxs("button",{type:"button",disabled:s,onClick:()=>e.onClick(i),className:y("w-full flex items-center gap-2 px-2.5 py-1.5 text-xs text-left","hover:bg-error-50 transition-colors cursor-pointer","disabled:opacity-50 disabled:cursor-not-allowed","text-error-600"),children:[a.jsx(c,{size:12,className:"shrink-0"}),e.label]},e.key)})]})})})]})}h.displayName="RowActions";h.__docgenInfo={description:"",methods:[],displayName:"RowActions",props:{row:{required:!0,tsType:{name:"TRow"},description:""},items:{required:!0,tsType:{name:"Array",elements:[{name:"intersection",raw:"RowActionBase<TRow> & RowActionIdentity",elements:[{name:"signature",type:"object",raw:`{
  label?: string;
  icon?: LucideIcon;
  onClick: (row: TRow) => void;
  variant?: 'default' | 'destructive';
  disabled?: boolean | ((row: TRow) => boolean);
  className?: string;
}`,signature:{properties:[{key:"label",value:{name:"string",required:!1}},{key:"icon",value:{name:"LucideIcon",required:!1}},{key:"onClick",value:{name:"signature",type:"function",raw:"(row: TRow) => void",signature:{arguments:[{type:{name:"TRow"},name:"row"}],return:{name:"void"}},required:!0}},{key:"variant",value:{name:"union",raw:"'default' | 'destructive'",elements:[{name:"literal",value:"'default'"},{name:"literal",value:"'destructive'"}],required:!1}},{key:"disabled",value:{name:"union",raw:"boolean | ((row: TRow) => boolean)",elements:[{name:"boolean"},{name:"unknown"}],required:!1}},{key:"className",value:{name:"string",required:!1}}]}},{name:"union",raw:`| {
    type: RowActionType;
    key?: string;
  }
| {
    type?: RowActionType;
    key: string;
  }`,elements:[{name:"signature",type:"object",raw:`{
  type: RowActionType;
  key?: string;
}`,signature:{properties:[{key:"type",value:{name:"union",raw:"RowActionPreset | (string & {})",elements:[{name:"union",raw:`| 'archive'
| 'clone'
| 'copy'
| 'delete'
| 'download'
| 'edit'
| 'open'
| 'suspend'
| 'view'`,elements:[{name:"literal",value:"'archive'"},{name:"literal",value:"'clone'"},{name:"literal",value:"'copy'"},{name:"literal",value:"'delete'"},{name:"literal",value:"'download'"},{name:"literal",value:"'edit'"},{name:"literal",value:"'open'"},{name:"literal",value:"'suspend'"},{name:"literal",value:"'view'"}]},{name:"unknown"}],required:!1}},{key:"key",value:{name:"string",required:!1}}]}},{name:"signature",type:"object",raw:`{
  type?: RowActionType;
  key: string;
}`,signature:{properties:[{key:"type",value:{name:"union",raw:"RowActionPreset | (string & {})",elements:[{name:"union",raw:`| 'archive'
| 'clone'
| 'copy'
| 'delete'
| 'download'
| 'edit'
| 'open'
| 'suspend'
| 'view'`,elements:[{name:"literal",value:"'archive'"},{name:"literal",value:"'clone'"},{name:"literal",value:"'copy'"},{name:"literal",value:"'delete'"},{name:"literal",value:"'download'"},{name:"literal",value:"'edit'"},{name:"literal",value:"'open'"},{name:"literal",value:"'suspend'"},{name:"literal",value:"'view'"}]},{name:"unknown"}],required:!1}},{key:"key",value:{name:"string",required:!0}}]}}]}]}],raw:"RowAction<TRow>[]"},description:""},visibleCount:{required:!1,tsType:{name:"number"},description:"",defaultValue:{value:"2",computed:!1}}}};const C=[{id:1,name:"2023 Toyota Camry XSE",mileage:12400,price:32500,dealerDiscount:8.5,brochureSize:2097152,certified:!0,actions:"row-actions"},{id:2,name:"2023 Ford F-150 Lariat",mileage:8200,price:58900,dealerDiscount:5,brochureSize:3145728,certified:!0,actions:"row-actions"},{id:3,name:"2022 Honda CR-V Sport",mileage:31500,price:24900,dealerDiscount:12,brochureSize:1572864,certified:!1,actions:"row-actions"},{id:4,name:"2024 BMW 3 Series 330i",mileage:3100,price:47200,dealerDiscount:2.5,brochureSize:4194304,certified:!0,actions:"row-actions"},{id:5,name:"2023 Tesla Model Y LR",mileage:9800,price:52990,dealerDiscount:0,brochureSize:5242880,certified:!1,actions:"row-actions"}],k=[{key:"id",label:"Hidden ID",type:"number",hidden:!0},{key:"name",label:"Text",type:"string",sortable:!0},{key:"mileage",label:"Number (Suffix)",type:"number",sortable:!0,options:{suffix:" mi"}},{key:"price",label:"Currency",type:"currency",sortable:!0,align:"right",options:{decimals:1}},{key:"dealerDiscount",label:"Percentage",type:"percentage",sortable:!0,options:{decimals:1}},{key:"brochureSize",label:"File Size",type:"filesize",sortable:!0,options:{decimals:1}},{key:"certified",label:"Boolean",type:"boolean",sortable:!0},{key:"actions",label:"Actions",type:"string",sortable:!1,filterable:!1,width:180}],R=[{id:1,vehicle:"2024 Mercedes-Benz C300",email:"c300@patterns.dev",listingStatus:"available",condition:"excellent",downloads:342,exteriorHex:"#1e293b",exteriorName:"obsidian",actions:"row-actions"},{id:2,vehicle:"2023 Audi Q5 Premium",email:"audi-q5@patterns.dev",listingStatus:"reserved",condition:"good",downloads:91,exteriorHex:"#dc2626",exteriorName:"red",actions:"row-actions"},{id:3,vehicle:"2022 Porsche Macan S",email:"macan-s@patterns.dev",listingStatus:"sold",condition:"good",downloads:615,exteriorHex:"#f5f5f5",exteriorName:"white",actions:"row-actions"},{id:4,vehicle:"2023 Jeep Wrangler Rubicon",email:"wrangler@patterns.dev",listingStatus:"incoming",condition:"excellent",downloads:0,exteriorHex:"#15803d",exteriorName:"green",actions:"row-actions"},{id:5,vehicle:"2024 Rivian R1T",email:"rivian-r1t@patterns.dev",listingStatus:"on-hold",condition:"fair",downloads:28,exteriorHex:"#2563eb",exteriorName:"blue",actions:"row-actions"},{id:6,vehicle:"2023 Lexus RX 350",email:"lexus-rx@patterns.dev",listingStatus:"available",condition:"excellent",downloads:487,exteriorHex:"#92400e",exteriorName:"bronze",actions:"row-actions"}],T=[{key:"vehicle",label:"Text",type:"string",sortable:!0,edit:{type:"text",validation:[{kind:"required",message:"Text is required"}]}},{key:"email",label:"Email",type:"string",sortable:!0,edit:{type:"email",validation:[{kind:"required",message:"Email is required"},{kind:"email",message:"Enter a valid email address"}],inputProps:{placeholder:"name@example.com",maxLength:80}}},{key:"listingStatus",label:"Badge (Variants)",type:"badge",sortable:!0,edit:{type:"select",options:[{label:"Available",value:"available"},{label:"Reserved",value:"reserved"},{label:"Sold",value:"sold"},{label:"Incoming",value:"incoming"},{label:"On Hold",value:"on-hold"}]},options:{badges:{available:"success",reserved:"warning",sold:"error",incoming:"info","on-hold":"secondary"},uppercase:!0}},{key:"condition",label:"Badge (Custom Styles)",type:"badge",sortable:!0,options:{badgeStyles:{excellent:{label:"Excellent",className:"bg-emerald-100 text-emerald-700 font-semibold"},good:{label:"Good",className:"bg-blue-100 text-blue-700"},fair:{label:"Fair",className:"bg-yellow-100 text-yellow-700"},poor:{label:"Poor",className:"bg-red-100 text-destructive"}}}},{key:"downloads",label:"Number (Custom Renderer)",type:"number",sortable:!0},{key:"exteriorHex",label:"Color (Raw Value)",type:"color",options:{showLabel:!0}},{key:"exteriorName",label:"Color (Mapped)",type:"color",options:{showLabel:!0,colors:{obsidian:"#1e293b",red:"#dc2626",white:"#f5f5f5",green:"#15803d",blue:"#2563eb",bronze:"#92400e"}}},{key:"actions",label:"Actions",type:"string",sortable:!1,filterable:!1,width:180}],vt={title:"DataTable/DataTable",component:d,tags:["autodocs"],parameters:{layout:"padded"}},u={parameters:{docs:{source:{code:`import { RowActions } from '@d4ai/x1compoenents/data-display';
import { DataTable, type TableDataResponse, type ColumnSchema } from '@d4ai/x1compoenents/data-table';
import { FileText, ShieldCheck } from 'lucide-react';

type VehicleSpecRow = {
  id: number;
  name: string;
  mileage: number;
  price: number;
  dealerDiscount: number;
  brochureSize: number;
  certified: boolean;
  actions: string;
};

const vehicleSpecData: VehicleSpecRow[] = [
  { id: 1, name: '2023 Toyota Camry XSE', mileage: 12400, price: 32500, dealerDiscount: 8.5, brochureSize: 2097152, certified: true },
  { id: 2, name: '2023 Ford F-150 Lariat', mileage: 8200, price: 58900, dealerDiscount: 5.0, brochureSize: 3145728, certified: true },
  { id: 3, name: '2022 Honda CR-V Sport', mileage: 31500, price: 24900, dealerDiscount: 12.0, brochureSize: 1572864, certified: false },
  { id: 4, name: '2024 BMW 3 Series 330i', mileage: 3100, price: 47200, dealerDiscount: 2.5, brochureSize: 4194304, certified: true },
  { id: 5, name: '2023 Tesla Model Y LR', mileage: 9800, price: 52990, dealerDiscount: 0.0, brochureSize: 5242880, certified: false },
];

const vehicleSpecColumns: ColumnSchema[] = [
  { key: 'id', label: 'Hidden ID', type: 'number', hidden: true },
  { key: 'name', label: 'Text', type: 'string', sortable: true },
  { key: 'mileage', label: 'Number (Suffix)', type: 'number', sortable: true, options: { suffix: ' mi' } },
  { key: 'price', label: 'Currency', type: 'currency', sortable: true, align: 'right', options: { decimals: 1 } },
  { key: 'dealerDiscount', label: 'Percentage', type: 'percentage', sortable: true, options: { decimals: 1 } },
  { key: 'brochureSize', label: 'File Size', type: 'filesize', sortable: true, options: { decimals: 1 } },
  { key: 'certified', label: 'Boolean', type: 'boolean', sortable: true },
];

export function VehicleSpecsTable() {
  const data: TableDataResponse<VehicleSpecRow> = {
    data: vehicleSpecData,
    columns: vehicleSpecColumns,
  };

  const config = {
    features: {
      sorting: true,
      pagination: { pageSize: 10, pageSizeOptions: [5, 10, 20] },
      columnManager: { enableVisibilityToggle: true },
    },
  };

  return (
    <DataTable
      data={data}
      tableId="vehicle-specs"
      title="Vehicle Specs"
      config={config}
      customRenderers={{
        actions: (_value, row) => (
          <RowActions
            row={row}
            visibleCount={3}
            items={[
              // Built-in RowActions types: view, edit, delete, clone, copy, open, suspend, archive, download.
              // Use any other type with icon + label for a fully custom action.
              { type: 'edit', onClick: (r) => console.log('Edit', r.id) },
              { type: 'view', onClick: (r) => console.log('View', r.id) },
              { type: 'clone', onClick: (r) => console.log('Clone', r.id) },
              { type: 'open', onClick: (r) => console.log('Open', r.id) },
              {
                type: 'certify-vehicle',
                icon: ShieldCheck,
                label: 'Certify vehicle',
                onClick: (r) => console.log('Certify vehicle', r.id),
                disabled: (r) => r.certified,
                className: 'text-success-700 hover:bg-success-100',
              },
              {
                type: 'brochure',
                icon: FileText,
                label: 'Brochure',
                onClick: (r) => console.log('Brochure', r.id),
                className: 'text-info-700 hover:bg-info-100',
              },
              { type: 'suspend', onClick: (r) => console.log('Suspend', r.id) },
              { type: 'delete', onClick: (r) => console.log('Delete', r.id) },
            ]}
          />
        ),
      }}
    />
  );
}`}}},render:()=>{const i={features:{sorting:!0,pagination:{pageSize:10,pageSizeOptions:[5,10,20]},columnManager:{enableVisibilityToggle:!0}}},o={data:C,columns:k},l={actions:(r,n)=>a.jsx(h,{row:n,visibleCount:3,items:[{type:"edit",onClick:t=>console.log("Edit",t.id)},{type:"view",onClick:t=>console.log("View",t.id)},{type:"clone",onClick:t=>console.log("Clone",t.id)},{type:"open",onClick:t=>console.log("Open",t.id)},{type:"certify-vehicle",icon:I,label:"Certify vehicle",onClick:t=>console.log("Certify vehicle",t.id),disabled:t=>t.certified,className:"text-success-700 hover:bg-success-100"},{type:"brochure",icon:M,label:"Brochure",onClick:t=>console.log("Brochure",t.id),className:"text-info-700 hover:bg-info-100"},{type:"suspend",onClick:t=>console.log("Suspend",t.id)},{type:"delete",onClick:t=>console.log("Delete",t.id)}]})};return a.jsx(d,{data:o,tableId:"vehicle-specs",title:"Vehicle Specs",description:"Number with suffix, currency, percentages, file sizes, and boolean values",config:i,customRenderers:l})}},p={parameters:{docs:{source:{code:`import { DataTable, type DataTableConfig, type TableDataResponse, type ColumnSchema } from '@d4ai/x1compoenents/data-table';

type ListingStatusRow = {
  id: number;
  vehicle: string;
  email: string;
  listingStatus: string;
  condition: string;
  downloads: number;
  exteriorHex: string;
  exteriorName: string;
  actions: string;
};

const listingStatusData: ListingStatusRow[] = [
  { id: 1, vehicle: '2024 Mercedes-Benz C300', email: 'c300@patterns.dev', listingStatus: 'available', condition: 'excellent', downloads: 342, exteriorHex: '#1e293b', exteriorName: 'obsidian', actions: 'row-actions' },
  { id: 2, vehicle: '2023 Audi Q5 Premium', email: 'audi-q5@patterns.dev', listingStatus: 'reserved', condition: 'good', downloads: 91, exteriorHex: '#dc2626', exteriorName: 'red', actions: 'row-actions' },
  { id: 3, vehicle: '2022 Porsche Macan S', email: 'macan-s@patterns.dev', listingStatus: 'sold', condition: 'good', downloads: 615, exteriorHex: '#f5f5f5', exteriorName: 'white', actions: 'row-actions' },
  { id: 4, vehicle: '2023 Jeep Wrangler Rubicon', email: 'wrangler@patterns.dev', listingStatus: 'incoming', condition: 'excellent', downloads: 0, exteriorHex: '#15803d', exteriorName: 'green', actions: 'row-actions' },
  { id: 5, vehicle: '2024 Rivian R1T', email: 'rivian-r1t@patterns.dev', listingStatus: 'on-hold', condition: 'fair', downloads: 28, exteriorHex: '#2563eb', exteriorName: 'blue', actions: 'row-actions' },
  { id: 6, vehicle: '2023 Lexus RX 350', email: 'lexus-rx@patterns.dev', listingStatus: 'available', condition: 'excellent', downloads: 487, exteriorHex: '#92400e', exteriorName: 'bronze', actions: 'row-actions' },
];

const listingStatusColumns: ColumnSchema[] = [
  {
    key: 'vehicle', label: 'Text', type: 'string', sortable: true,
    edit: { type: 'text', validation: [{ kind: 'required', message: 'Text is required' }] },
  },
  {
    key: 'email', label: 'Email', type: 'string', sortable: true,
    edit: {
      type: 'email',
      validation: [{ kind: 'required', message: 'Email is required' }, { kind: 'email', message: 'Enter a valid email address' }],
      inputProps: { placeholder: 'name@example.com', maxLength: 80 },
    },
  },
  {
    key: 'listingStatus', label: 'Badge (Variants)', type: 'badge', sortable: true,
    edit: {
      type: 'select',
      options: [
        { label: 'Available', value: 'available' },
        { label: 'Reserved', value: 'reserved' },
        { label: 'Sold', value: 'sold' },
        { label: 'Incoming', value: 'incoming' },
        { label: 'On Hold', value: 'on-hold' },
      ],
    },
    options: { badges: { available: 'success', reserved: 'warning', sold: 'error', incoming: 'info', 'on-hold': 'secondary' }, uppercase: true },
  },
  {
    key: 'condition', label: 'Badge (Custom Styles)', type: 'badge', sortable: true,
    options: {
      badgeStyles: {
        excellent: { label: 'Excellent', className: 'bg-emerald-100 text-emerald-700 font-semibold' },
        good: { label: 'Good', className: 'bg-blue-100 text-blue-700' },
        fair: { label: 'Fair', className: 'bg-yellow-100 text-yellow-700' },
        poor: { label: 'Poor', className: 'bg-red-100 text-destructive' },
      },
    },
  },
  { key: 'downloads', label: 'Number (Custom Renderer)', type: 'number', sortable: true },
  { key: 'exteriorHex', label: 'Color (Raw Value)', type: 'color', options: { showLabel: true } },
  {
    key: 'exteriorName', label: 'Color (Mapped)', type: 'color',
    options: { showLabel: true, colors: { obsidian: '#1e293b', red: '#dc2626', white: '#f5f5f5', green: '#15803d', blue: '#2563eb', bronze: '#92400e' } },
  },
  { key: 'actions', label: 'Actions', type: 'string', sortable: false, filterable: false, width: 180 },
];

export function ListingStatusTable() {
  const config: DataTableConfig<ListingStatusRow> = {
    features: {
      sorting: true,
      pagination: { pageSize: 10, pageSizeOptions: [5, 10, 20] },
      search: { placeholder: 'Search...' },
      filterManager: { enableQuickFilters: true },
      columnManager: { enableVisibilityToggle: true },
    },
  };

  const data: TableDataResponse<ListingStatusRow> = { data: listingStatusData, columns: listingStatusColumns };

  return (
    <DataTable
      data={data}
      tableId="listing-status"
      title="Listing Status"
      description="Badge variants, custom badge styles, raw/mapped colors, and editable fields"
      config={config}
      editing={{
        onSave: async ({ row, columnId, oldValue, newValue }) => {
          console.log('Cell updated', { id: row.original.id, columnId, oldValue, newValue });
        },
      }}
    />
  );
}`}}},render:()=>{const i={features:{sorting:!0,pagination:{pageSize:10,pageSizeOptions:[5,10,20]},search:{placeholder:"Search..."},filterManager:{enableQuickFilters:!0},columnManager:{enableVisibilityToggle:!0}}},o={data:R,columns:T};return a.jsx(d,{data:o,tableId:"listing-status",title:"Listing Status",description:"Badge variants, custom badge styles, raw/mapped colors, and editable fields",config:i,editing:{onSave:async({row:l,columnId:r,oldValue:n,newValue:t})=>{console.log("Cell updated",{id:l.original.id,columnId:r,oldValue:n,newValue:t})}}})}},m={parameters:{docs:{source:{code:`import { DataTable, type TableDataResponse, type ColumnSchema } from '@d4ai/x1compoenents/data-table';

type VehicleSpecRow = {
  id: number;
  name: string;
  mileage: number;
  price: number;
  dealerDiscount: number;
  brochureSize: number;
  certified: boolean;
  actions: string;
};

const vehicleSpecData: VehicleSpecRow[] = [
  { id: 1, name: '2023 Toyota Camry XSE', mileage: 12400, price: 32500, dealerDiscount: 8.5, brochureSize: 2097152, certified: true },
  { id: 2, name: '2023 Ford F-150 Lariat', mileage: 8200, price: 58900, dealerDiscount: 5.0, brochureSize: 3145728, certified: true },
  { id: 3, name: '2022 Honda CR-V Sport', mileage: 31500, price: 24900, dealerDiscount: 12.0, brochureSize: 1572864, certified: false },
  { id: 4, name: '2024 BMW 3 Series 330i', mileage: 3100, price: 47200, dealerDiscount: 2.5, brochureSize: 4194304, certified: true },
  { id: 5, name: '2023 Tesla Model Y LR', mileage: 9800, price: 52990, dealerDiscount: 0.0, brochureSize: 5242880, certified: false },
];

const vehicleSpecColumns: ColumnSchema[] = [
  { key: 'id', label: 'Hidden ID', type: 'number', hidden: true },
  { key: 'name', label: 'Text', type: 'string', sortable: true },
  { key: 'mileage', label: 'Number (Suffix)', type: 'number', sortable: true, options: { suffix: ' mi' } },
  { key: 'price', label: 'Currency', type: 'currency', sortable: true, align: 'right', options: { decimals: 1 } },
  { key: 'dealerDiscount', label: 'Percentage', type: 'percentage', sortable: true, options: { decimals: 1 } },
  { key: 'brochureSize', label: 'File Size', type: 'filesize', sortable: true, options: { decimals: 1 } },
  { key: 'certified', label: 'Boolean', type: 'boolean', sortable: true },
];

export function VehicleSpecsCompactTable() {
  const data: TableDataResponse<VehicleSpecRow> = {
    data: vehicleSpecData,
    columns: vehicleSpecColumns,
  };

  const config = {
    layout: { density: 'compact', striped: false },
    features: { pagination: { pageSize: 20 } },
  };

  return (
    <DataTable
      data={data}
      tableId="specs-compact"
      title="Vehicle Specs — Compact"
      description="number with suffix, currency, percentages, file sizes, and boolean in compact density"
      config={config}
    />
  );
}`}}},render:()=>{const i={layout:{density:"compact",striped:!1},features:{pagination:{pageSize:20}}},o={data:C,columns:k};return a.jsx(d,{data:o,tableId:"specs-compact",title:"Vehicle Specs — Compact",description:"number with suffix, currency, percentages, file sizes, and boolean in compact density",config:i})}},b={parameters:{docs:{source:{code:`import { DataTable, type DataTableConfig, type TableDataResponse, type ColumnSchema } from '@d4ai/x1compoenents/data-table';

type ListingStatusRow = {
  id: number;
  vehicle: string;
  email: string;
  listingStatus: string;
  condition: string;
  downloads: number;
  exteriorHex: string;
  exteriorName: string;
  actions: string;
};

const listingStatusData: ListingStatusRow[] = [
  { id: 1, vehicle: '2024 Mercedes-Benz C300', email: 'c300@patterns.dev', listingStatus: 'available', condition: 'excellent', downloads: 342, exteriorHex: '#1e293b', exteriorName: 'obsidian', actions: 'row-actions' },
  { id: 2, vehicle: '2023 Audi Q5 Premium', email: 'audi-q5@patterns.dev', listingStatus: 'reserved', condition: 'good', downloads: 91, exteriorHex: '#dc2626', exteriorName: 'red', actions: 'row-actions' },
  { id: 3, vehicle: '2022 Porsche Macan S', email: 'macan-s@patterns.dev', listingStatus: 'sold', condition: 'good', downloads: 615, exteriorHex: '#f5f5f5', exteriorName: 'white', actions: 'row-actions' },
  { id: 4, vehicle: '2023 Jeep Wrangler Rubicon', email: 'wrangler@patterns.dev', listingStatus: 'incoming', condition: 'excellent', downloads: 0, exteriorHex: '#15803d', exteriorName: 'green', actions: 'row-actions' },
  { id: 5, vehicle: '2024 Rivian R1T', email: 'rivian-r1t@patterns.dev', listingStatus: 'on-hold', condition: 'fair', downloads: 28, exteriorHex: '#2563eb', exteriorName: 'blue', actions: 'row-actions' },
  { id: 6, vehicle: '2023 Lexus RX 350', email: 'lexus-rx@patterns.dev', listingStatus: 'available', condition: 'excellent', downloads: 487, exteriorHex: '#92400e', exteriorName: 'bronze', actions: 'row-actions' },
];

const listingStatusColumns: ColumnSchema[] = [
  {
    key: 'vehicle', label: 'Text', type: 'string', sortable: true,
    edit: { type: 'text', validation: [{ kind: 'required', message: 'Text is required' }] },
  },
  {
    key: 'email', label: 'Email', type: 'string', sortable: true,
    edit: {
      type: 'email',
      validation: [{ kind: 'required', message: 'Email is required' }, { kind: 'email', message: 'Enter a valid email address' }],
      inputProps: { placeholder: 'name@example.com', maxLength: 80 },
    },
  },
  {
    key: 'listingStatus', label: 'Status', type: 'string', sortable: true,
    edit: {
      type: 'select',
      options: [
        { label: 'Available', value: 'available' },
        { label: 'Reserved', value: 'reserved' },
        { label: 'Sold', value: 'sold' },
        { label: 'Incoming', value: 'incoming' },
        { label: 'On Hold', value: 'on-hold' },
      ],
    },
  },
  {
    key: 'condition', label: 'Badge (Custom Styles)', type: 'badge', sortable: true,
    options: {
      badgeStyles: {
        excellent: { label: 'Excellent', className: 'bg-emerald-100 text-emerald-700 font-semibold' },
        good: { label: 'Good', className: 'bg-blue-100 text-blue-700' },
        fair: { label: 'Fair', className: 'bg-yellow-100 text-yellow-700' },
        poor: { label: 'Poor', className: 'bg-red-100 text-destructive' },
      },
    },
  },
  { key: 'downloads', label: 'Number', type: 'number', sortable: true },
  { key: 'exteriorHex', label: 'Color (Raw Value)', type: 'color', options: { showLabel: true } },
  {
    key: 'exteriorName', label: 'Color (Mapped)', type: 'color',
    options: { showLabel: true, colors: { obsidian: '#1e293b', red: '#dc2626', white: '#f5f5f5', green: '#15803d', blue: '#2563eb', bronze: '#92400e' } },
  },
  { key: 'actions', label: 'Actions', type: 'string', sortable: false, filterable: false, width: 180 },
];

export function ListingStatusEditableTable() {
  const config: DataTableConfig<ListingStatusRow> = {
    features: {
      sorting: true,
      pagination: { pageSize: 10 },
    },
  };

  const columns: ColumnSchema[] = listingStatusColumns.map((col) =>
    col.key === 'listingStatus' ? { ...col, options: undefined } : col
  );

  const data: TableDataResponse<ListingStatusRow> = { data: listingStatusData, columns };

  return (
    <DataTable
      data={data}
      tableId="listing-editable"
      title="Editable Listing Status"
      description="Click cells to edit text, email, or status"
      config={config}
      editing={{
        onSave: async ({ row, columnId, oldValue, newValue }) => {
          console.log('Cell updated', { id: row.original.id, columnId, oldValue, newValue });
        },
        highlightChanged: true,
      }}
    />
  );
}`}}},render:()=>{const i={features:{sorting:!0,pagination:{pageSize:10}}},o=T.map(r=>r.key==="listingStatus"?{...r,label:"Status",type:"string",options:void 0}:r),l={data:R,columns:o};return a.jsx(d,{data:l,tableId:"listing-editable",title:"Editable Listing Status",description:"Click cells to edit text, email, or status",config:i,editing:{onSave:async({columnId:r,oldValue:n,newValue:t})=>{console.log(`Updated ${r}: ${n} → ${t}`)},highlightChanged:!0}})}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      source: {
        code: \`import { RowActions } from '@d4ai/x1compoenents/data-display';
import { DataTable, type TableDataResponse, type ColumnSchema } from '@d4ai/x1compoenents/data-table';
import { FileText, ShieldCheck } from 'lucide-react';

type VehicleSpecRow = {
  id: number;
  name: string;
  mileage: number;
  price: number;
  dealerDiscount: number;
  brochureSize: number;
  certified: boolean;
  actions: string;
};

const vehicleSpecData: VehicleSpecRow[] = [
  { id: 1, name: '2023 Toyota Camry XSE', mileage: 12400, price: 32500, dealerDiscount: 8.5, brochureSize: 2097152, certified: true },
  { id: 2, name: '2023 Ford F-150 Lariat', mileage: 8200, price: 58900, dealerDiscount: 5.0, brochureSize: 3145728, certified: true },
  { id: 3, name: '2022 Honda CR-V Sport', mileage: 31500, price: 24900, dealerDiscount: 12.0, brochureSize: 1572864, certified: false },
  { id: 4, name: '2024 BMW 3 Series 330i', mileage: 3100, price: 47200, dealerDiscount: 2.5, brochureSize: 4194304, certified: true },
  { id: 5, name: '2023 Tesla Model Y LR', mileage: 9800, price: 52990, dealerDiscount: 0.0, brochureSize: 5242880, certified: false },
];

const vehicleSpecColumns: ColumnSchema[] = [
  { key: 'id', label: 'Hidden ID', type: 'number', hidden: true },
  { key: 'name', label: 'Text', type: 'string', sortable: true },
  { key: 'mileage', label: 'Number (Suffix)', type: 'number', sortable: true, options: { suffix: ' mi' } },
  { key: 'price', label: 'Currency', type: 'currency', sortable: true, align: 'right', options: { decimals: 1 } },
  { key: 'dealerDiscount', label: 'Percentage', type: 'percentage', sortable: true, options: { decimals: 1 } },
  { key: 'brochureSize', label: 'File Size', type: 'filesize', sortable: true, options: { decimals: 1 } },
  { key: 'certified', label: 'Boolean', type: 'boolean', sortable: true },
];

export function VehicleSpecsTable() {
  const data: TableDataResponse<VehicleSpecRow> = {
    data: vehicleSpecData,
    columns: vehicleSpecColumns,
  };

  const config = {
    features: {
      sorting: true,
      pagination: { pageSize: 10, pageSizeOptions: [5, 10, 20] },
      columnManager: { enableVisibilityToggle: true },
    },
  };

  return (
    <DataTable
      data={data}
      tableId="vehicle-specs"
      title="Vehicle Specs"
      config={config}
      customRenderers={{
        actions: (_value, row) => (
          <RowActions
            row={row}
            visibleCount={3}
            items={[
              // Built-in RowActions types: view, edit, delete, clone, copy, open, suspend, archive, download.
              // Use any other type with icon + label for a fully custom action.
              { type: 'edit', onClick: (r) => console.log('Edit', r.id) },
              { type: 'view', onClick: (r) => console.log('View', r.id) },
              { type: 'clone', onClick: (r) => console.log('Clone', r.id) },
              { type: 'open', onClick: (r) => console.log('Open', r.id) },
              {
                type: 'certify-vehicle',
                icon: ShieldCheck,
                label: 'Certify vehicle',
                onClick: (r) => console.log('Certify vehicle', r.id),
                disabled: (r) => r.certified,
                className: 'text-success-700 hover:bg-success-100',
              },
              {
                type: 'brochure',
                icon: FileText,
                label: 'Brochure',
                onClick: (r) => console.log('Brochure', r.id),
                className: 'text-info-700 hover:bg-info-100',
              },
              { type: 'suspend', onClick: (r) => console.log('Suspend', r.id) },
              { type: 'delete', onClick: (r) => console.log('Delete', r.id) },
            ]}
          />
        ),
      }}
    />
  );
}\`
      }
    }
  },
  render: () => {
    const config: DataTableConfig<VehicleSpecRow> = {
      features: {
        sorting: true,
        pagination: {
          pageSize: 10,
          pageSizeOptions: [5, 10, 20]
        },
        columnManager: {
          enableVisibilityToggle: true
        }
      }
    };
    const data: TableDataResponse<VehicleSpecRow> = {
      data: vehicleSpecData,
      columns: vehicleSpecColumns
    };
    const customRenderers: Record<string, CustomCellRenderer<VehicleSpecRow>> = {
      actions: (_value, row) => <RowActions row={row} visibleCount={3} items={[
      // Built-in RowActions types: view, edit, delete, clone, copy, open, suspend, archive, download.
      // Use any other type with icon + label for a fully custom action.
      {
        type: 'edit',
        onClick: (r: VehicleSpecRow) => console.log('Edit', r.id)
      }, {
        type: 'view',
        onClick: (r: VehicleSpecRow) => console.log('View', r.id)
      }, {
        type: 'clone',
        onClick: (r: VehicleSpecRow) => console.log('Clone', r.id)
      }, {
        type: 'open',
        onClick: (r: VehicleSpecRow) => console.log('Open', r.id)
      }, {
        type: 'certify-vehicle',
        icon: ShieldCheck,
        label: 'Certify vehicle',
        onClick: (r: VehicleSpecRow) => console.log('Certify vehicle', r.id),
        disabled: (r: VehicleSpecRow) => r.certified,
        className: 'text-success-700 hover:bg-success-100'
      }, {
        type: 'brochure',
        icon: FileText,
        label: 'Brochure',
        onClick: (r: VehicleSpecRow) => console.log('Brochure', r.id),
        className: 'text-info-700 hover:bg-info-100'
      }, {
        type: 'suspend',
        onClick: (r: VehicleSpecRow) => console.log('Suspend', r.id)
      }, {
        type: 'delete',
        onClick: (r: VehicleSpecRow) => console.log('Delete', r.id)
      }]} />
    };
    return <DataTable data={data} tableId="vehicle-specs" title="Vehicle Specs" description="Number with suffix, currency, percentages, file sizes, and boolean values" config={config} customRenderers={customRenderers} />;
  }
}`,...u.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      source: {
        code: \`import { DataTable, type DataTableConfig, type TableDataResponse, type ColumnSchema } from '@d4ai/x1compoenents/data-table';

type ListingStatusRow = {
  id: number;
  vehicle: string;
  email: string;
  listingStatus: string;
  condition: string;
  downloads: number;
  exteriorHex: string;
  exteriorName: string;
  actions: string;
};

const listingStatusData: ListingStatusRow[] = [
  { id: 1, vehicle: '2024 Mercedes-Benz C300', email: 'c300@patterns.dev', listingStatus: 'available', condition: 'excellent', downloads: 342, exteriorHex: '#1e293b', exteriorName: 'obsidian', actions: 'row-actions' },
  { id: 2, vehicle: '2023 Audi Q5 Premium', email: 'audi-q5@patterns.dev', listingStatus: 'reserved', condition: 'good', downloads: 91, exteriorHex: '#dc2626', exteriorName: 'red', actions: 'row-actions' },
  { id: 3, vehicle: '2022 Porsche Macan S', email: 'macan-s@patterns.dev', listingStatus: 'sold', condition: 'good', downloads: 615, exteriorHex: '#f5f5f5', exteriorName: 'white', actions: 'row-actions' },
  { id: 4, vehicle: '2023 Jeep Wrangler Rubicon', email: 'wrangler@patterns.dev', listingStatus: 'incoming', condition: 'excellent', downloads: 0, exteriorHex: '#15803d', exteriorName: 'green', actions: 'row-actions' },
  { id: 5, vehicle: '2024 Rivian R1T', email: 'rivian-r1t@patterns.dev', listingStatus: 'on-hold', condition: 'fair', downloads: 28, exteriorHex: '#2563eb', exteriorName: 'blue', actions: 'row-actions' },
  { id: 6, vehicle: '2023 Lexus RX 350', email: 'lexus-rx@patterns.dev', listingStatus: 'available', condition: 'excellent', downloads: 487, exteriorHex: '#92400e', exteriorName: 'bronze', actions: 'row-actions' },
];

const listingStatusColumns: ColumnSchema[] = [
  {
    key: 'vehicle', label: 'Text', type: 'string', sortable: true,
    edit: { type: 'text', validation: [{ kind: 'required', message: 'Text is required' }] },
  },
  {
    key: 'email', label: 'Email', type: 'string', sortable: true,
    edit: {
      type: 'email',
      validation: [{ kind: 'required', message: 'Email is required' }, { kind: 'email', message: 'Enter a valid email address' }],
      inputProps: { placeholder: 'name@example.com', maxLength: 80 },
    },
  },
  {
    key: 'listingStatus', label: 'Badge (Variants)', type: 'badge', sortable: true,
    edit: {
      type: 'select',
      options: [
        { label: 'Available', value: 'available' },
        { label: 'Reserved', value: 'reserved' },
        { label: 'Sold', value: 'sold' },
        { label: 'Incoming', value: 'incoming' },
        { label: 'On Hold', value: 'on-hold' },
      ],
    },
    options: { badges: { available: 'success', reserved: 'warning', sold: 'error', incoming: 'info', 'on-hold': 'secondary' }, uppercase: true },
  },
  {
    key: 'condition', label: 'Badge (Custom Styles)', type: 'badge', sortable: true,
    options: {
      badgeStyles: {
        excellent: { label: 'Excellent', className: 'bg-emerald-100 text-emerald-700 font-semibold' },
        good: { label: 'Good', className: 'bg-blue-100 text-blue-700' },
        fair: { label: 'Fair', className: 'bg-yellow-100 text-yellow-700' },
        poor: { label: 'Poor', className: 'bg-red-100 text-destructive' },
      },
    },
  },
  { key: 'downloads', label: 'Number (Custom Renderer)', type: 'number', sortable: true },
  { key: 'exteriorHex', label: 'Color (Raw Value)', type: 'color', options: { showLabel: true } },
  {
    key: 'exteriorName', label: 'Color (Mapped)', type: 'color',
    options: { showLabel: true, colors: { obsidian: '#1e293b', red: '#dc2626', white: '#f5f5f5', green: '#15803d', blue: '#2563eb', bronze: '#92400e' } },
  },
  { key: 'actions', label: 'Actions', type: 'string', sortable: false, filterable: false, width: 180 },
];

export function ListingStatusTable() {
  const config: DataTableConfig<ListingStatusRow> = {
    features: {
      sorting: true,
      pagination: { pageSize: 10, pageSizeOptions: [5, 10, 20] },
      search: { placeholder: 'Search...' },
      filterManager: { enableQuickFilters: true },
      columnManager: { enableVisibilityToggle: true },
    },
  };

  const data: TableDataResponse<ListingStatusRow> = { data: listingStatusData, columns: listingStatusColumns };

  return (
    <DataTable
      data={data}
      tableId="listing-status"
      title="Listing Status"
      description="Badge variants, custom badge styles, raw/mapped colors, and editable fields"
      config={config}
      editing={{
        onSave: async ({ row, columnId, oldValue, newValue }) => {
          console.log('Cell updated', { id: row.original.id, columnId, oldValue, newValue });
        },
      }}
    />
  );
}\`
      }
    }
  },
  render: () => {
    const config: DataTableConfig<ListingStatusRow> = {
      features: {
        sorting: true,
        pagination: {
          pageSize: 10,
          pageSizeOptions: [5, 10, 20]
        },
        search: {
          placeholder: 'Search...'
        },
        filterManager: {
          enableQuickFilters: true
        },
        columnManager: {
          enableVisibilityToggle: true
        }
      }
    };
    const data: TableDataResponse<ListingStatusRow> = {
      data: listingStatusData,
      columns: listingStatusColumns
    };
    return <DataTable data={data} tableId="listing-status" title="Listing Status" description="Badge variants, custom badge styles, raw/mapped colors, and editable fields" config={config} editing={{
      onSave: async ({
        row,
        columnId,
        oldValue,
        newValue
      }) => {
        console.log('Cell updated', {
          id: row.original.id,
          columnId,
          oldValue,
          newValue
        });
      }
    }} />;
  }
}`,...p.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      source: {
        code: \`import { DataTable, type TableDataResponse, type ColumnSchema } from '@d4ai/x1compoenents/data-table';

type VehicleSpecRow = {
  id: number;
  name: string;
  mileage: number;
  price: number;
  dealerDiscount: number;
  brochureSize: number;
  certified: boolean;
  actions: string;
};

const vehicleSpecData: VehicleSpecRow[] = [
  { id: 1, name: '2023 Toyota Camry XSE', mileage: 12400, price: 32500, dealerDiscount: 8.5, brochureSize: 2097152, certified: true },
  { id: 2, name: '2023 Ford F-150 Lariat', mileage: 8200, price: 58900, dealerDiscount: 5.0, brochureSize: 3145728, certified: true },
  { id: 3, name: '2022 Honda CR-V Sport', mileage: 31500, price: 24900, dealerDiscount: 12.0, brochureSize: 1572864, certified: false },
  { id: 4, name: '2024 BMW 3 Series 330i', mileage: 3100, price: 47200, dealerDiscount: 2.5, brochureSize: 4194304, certified: true },
  { id: 5, name: '2023 Tesla Model Y LR', mileage: 9800, price: 52990, dealerDiscount: 0.0, brochureSize: 5242880, certified: false },
];

const vehicleSpecColumns: ColumnSchema[] = [
  { key: 'id', label: 'Hidden ID', type: 'number', hidden: true },
  { key: 'name', label: 'Text', type: 'string', sortable: true },
  { key: 'mileage', label: 'Number (Suffix)', type: 'number', sortable: true, options: { suffix: ' mi' } },
  { key: 'price', label: 'Currency', type: 'currency', sortable: true, align: 'right', options: { decimals: 1 } },
  { key: 'dealerDiscount', label: 'Percentage', type: 'percentage', sortable: true, options: { decimals: 1 } },
  { key: 'brochureSize', label: 'File Size', type: 'filesize', sortable: true, options: { decimals: 1 } },
  { key: 'certified', label: 'Boolean', type: 'boolean', sortable: true },
];

export function VehicleSpecsCompactTable() {
  const data: TableDataResponse<VehicleSpecRow> = {
    data: vehicleSpecData,
    columns: vehicleSpecColumns,
  };

  const config = {
    layout: { density: 'compact', striped: false },
    features: { pagination: { pageSize: 20 } },
  };

  return (
    <DataTable
      data={data}
      tableId="specs-compact"
      title="Vehicle Specs — Compact"
      description="number with suffix, currency, percentages, file sizes, and boolean in compact density"
      config={config}
    />
  );
}\`
      }
    }
  },
  render: () => {
    const config: DataTableConfig<VehicleSpecRow> = {
      layout: {
        density: 'compact',
        striped: false
      },
      features: {
        pagination: {
          pageSize: 20
        }
      }
    };
    const data: TableDataResponse<VehicleSpecRow> = {
      data: vehicleSpecData,
      columns: vehicleSpecColumns
    };
    return <DataTable data={data} tableId="specs-compact" title="Vehicle Specs — Compact" description="number with suffix, currency, percentages, file sizes, and boolean in compact density" config={config} />;
  }
}`,...m.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      source: {
        code: \`import { DataTable, type DataTableConfig, type TableDataResponse, type ColumnSchema } from '@d4ai/x1compoenents/data-table';

type ListingStatusRow = {
  id: number;
  vehicle: string;
  email: string;
  listingStatus: string;
  condition: string;
  downloads: number;
  exteriorHex: string;
  exteriorName: string;
  actions: string;
};

const listingStatusData: ListingStatusRow[] = [
  { id: 1, vehicle: '2024 Mercedes-Benz C300', email: 'c300@patterns.dev', listingStatus: 'available', condition: 'excellent', downloads: 342, exteriorHex: '#1e293b', exteriorName: 'obsidian', actions: 'row-actions' },
  { id: 2, vehicle: '2023 Audi Q5 Premium', email: 'audi-q5@patterns.dev', listingStatus: 'reserved', condition: 'good', downloads: 91, exteriorHex: '#dc2626', exteriorName: 'red', actions: 'row-actions' },
  { id: 3, vehicle: '2022 Porsche Macan S', email: 'macan-s@patterns.dev', listingStatus: 'sold', condition: 'good', downloads: 615, exteriorHex: '#f5f5f5', exteriorName: 'white', actions: 'row-actions' },
  { id: 4, vehicle: '2023 Jeep Wrangler Rubicon', email: 'wrangler@patterns.dev', listingStatus: 'incoming', condition: 'excellent', downloads: 0, exteriorHex: '#15803d', exteriorName: 'green', actions: 'row-actions' },
  { id: 5, vehicle: '2024 Rivian R1T', email: 'rivian-r1t@patterns.dev', listingStatus: 'on-hold', condition: 'fair', downloads: 28, exteriorHex: '#2563eb', exteriorName: 'blue', actions: 'row-actions' },
  { id: 6, vehicle: '2023 Lexus RX 350', email: 'lexus-rx@patterns.dev', listingStatus: 'available', condition: 'excellent', downloads: 487, exteriorHex: '#92400e', exteriorName: 'bronze', actions: 'row-actions' },
];

const listingStatusColumns: ColumnSchema[] = [
  {
    key: 'vehicle', label: 'Text', type: 'string', sortable: true,
    edit: { type: 'text', validation: [{ kind: 'required', message: 'Text is required' }] },
  },
  {
    key: 'email', label: 'Email', type: 'string', sortable: true,
    edit: {
      type: 'email',
      validation: [{ kind: 'required', message: 'Email is required' }, { kind: 'email', message: 'Enter a valid email address' }],
      inputProps: { placeholder: 'name@example.com', maxLength: 80 },
    },
  },
  {
    key: 'listingStatus', label: 'Status', type: 'string', sortable: true,
    edit: {
      type: 'select',
      options: [
        { label: 'Available', value: 'available' },
        { label: 'Reserved', value: 'reserved' },
        { label: 'Sold', value: 'sold' },
        { label: 'Incoming', value: 'incoming' },
        { label: 'On Hold', value: 'on-hold' },
      ],
    },
  },
  {
    key: 'condition', label: 'Badge (Custom Styles)', type: 'badge', sortable: true,
    options: {
      badgeStyles: {
        excellent: { label: 'Excellent', className: 'bg-emerald-100 text-emerald-700 font-semibold' },
        good: { label: 'Good', className: 'bg-blue-100 text-blue-700' },
        fair: { label: 'Fair', className: 'bg-yellow-100 text-yellow-700' },
        poor: { label: 'Poor', className: 'bg-red-100 text-destructive' },
      },
    },
  },
  { key: 'downloads', label: 'Number', type: 'number', sortable: true },
  { key: 'exteriorHex', label: 'Color (Raw Value)', type: 'color', options: { showLabel: true } },
  {
    key: 'exteriorName', label: 'Color (Mapped)', type: 'color',
    options: { showLabel: true, colors: { obsidian: '#1e293b', red: '#dc2626', white: '#f5f5f5', green: '#15803d', blue: '#2563eb', bronze: '#92400e' } },
  },
  { key: 'actions', label: 'Actions', type: 'string', sortable: false, filterable: false, width: 180 },
];

export function ListingStatusEditableTable() {
  const config: DataTableConfig<ListingStatusRow> = {
    features: {
      sorting: true,
      pagination: { pageSize: 10 },
    },
  };

  const columns: ColumnSchema[] = listingStatusColumns.map((col) =>
    col.key === 'listingStatus' ? { ...col, options: undefined } : col
  );

  const data: TableDataResponse<ListingStatusRow> = { data: listingStatusData, columns };

  return (
    <DataTable
      data={data}
      tableId="listing-editable"
      title="Editable Listing Status"
      description="Click cells to edit text, email, or status"
      config={config}
      editing={{
        onSave: async ({ row, columnId, oldValue, newValue }) => {
          console.log('Cell updated', { id: row.original.id, columnId, oldValue, newValue });
        },
        highlightChanged: true,
      }}
    />
  );
}\`
      }
    }
  },
  render: () => {
    const config: DataTableConfig<ListingStatusRow> = {
      features: {
        sorting: true,
        pagination: {
          pageSize: 10
        }
      }
    };
    const columns = listingStatusColumns.map(col => col.key === 'listingStatus' ? {
      ...col,
      label: 'Status',
      type: 'string' as const,
      options: undefined
    } : col);
    const data: TableDataResponse<ListingStatusRow> = {
      data: listingStatusData,
      columns
    };
    return <DataTable data={data} tableId="listing-editable" title="Editable Listing Status" description="Click cells to edit text, email, or status" config={config} editing={{
      onSave: async ({
        columnId,
        oldValue,
        newValue
      }) => {
        console.log(\`Updated \${columnId}: \${oldValue} → \${newValue}\`);
      },
      highlightChanged: true
    }} />;
  }
}`,...b.parameters?.docs?.source}}};const St=["VehicleSpecs","ListingStatus","VehicleSpecsCompact","ListingStatusEditable"];export{p as ListingStatus,b as ListingStatusEditable,u as VehicleSpecs,m as VehicleSpecsCompact,St as __namedExportsOrder,vt as default};
