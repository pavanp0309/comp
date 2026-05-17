import{j as r}from"./jsx-runtime-u17CrQMm.js";import{c as l}from"./clsx-B-dksMZM.js";const c={y:"overflow-y-auto overflow-x-hidden",x:"overflow-x-auto overflow-y-hidden",both:"overflow-auto"};function t({axis:s="y",as:e="div",className:d,children:i}){return r.jsx(e,{className:l("x1-scrollbar min-h-0 min-w-0",c[s],d),children:i})}t.__docgenInfo={description:"",methods:[],displayName:"ScrollArea",props:{axis:{required:!1,tsType:{name:"union",raw:"'y' | 'x' | 'both'",elements:[{name:"literal",value:"'y'"},{name:"literal",value:"'x'"},{name:"literal",value:"'both'"}]},description:"",defaultValue:{value:"'y'",computed:!1}},as:{required:!1,tsType:{name:"ElementType"},description:"",defaultValue:{value:"'div'",computed:!1}},className:{required:!1,tsType:{name:"string"},description:""},children:{required:!0,tsType:{name:"ReactNode"},description:""}}};const p={title:"Layout/ScrollArea",component:t,tags:["autodocs"],parameters:{layout:"centered",docs:{description:{component:"Reusable scroll container for vertical, horizontal, or bi-directional overflow regions."}}}},a={args:{axis:"y",className:"h-52 w-80 rounded-md border border-border bg-card p-3",children:r.jsx("div",{className:"space-y-2 text-sm text-subtle",children:Array.from({length:18},(s,e)=>r.jsxs("div",{className:"rounded bg-muted px-2 py-1.5",children:["Row ",e+1]},e))})},parameters:{docs:{source:{code:`import { ScrollArea, type ScrollAreaProps } from '@d4ai/x1compoenents/layout';

const props: ScrollAreaProps = {
  axis: 'y',
  className: 'h-52 w-80 rounded-md border p-3',
};

export function ScrollAreaExample() {
  const items = Array.from({ length: 18 }, (_, i) => \`Row \${i + 1}\`);

  return (
    <ScrollArea {...props}>
      <div className="space-y-2 text-sm">
        {items.map((item) => (
          <div key={item} className="rounded bg-muted px-2 py-1.5">{item}</div>
        ))}
      </div>
    </ScrollArea>
  );
}`}}}},o={args:{axis:"x",className:"w-80 rounded-md border border-border bg-card p-3",children:r.jsx("div",{className:"flex min-w-[900px] gap-2 text-sm text-subtle",children:Array.from({length:12},(s,e)=>r.jsxs("div",{className:"rounded bg-muted px-3 py-1.5",children:["Item ",e+1]},e))})}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    axis: 'y',
    className: 'h-52 w-80 rounded-md border border-border bg-card p-3',
    children: <div className="space-y-2 text-sm text-subtle">\r
        {Array.from({
        length: 18
      }, (_, i) =>
      // biome-ignore lint/suspicious/noArrayIndexKey: static generated rows with no identity
      <div key={i} className="rounded bg-muted px-2 py-1.5">\r
            Row {i + 1}\r
          </div>)}\r
      </div>
  },
  parameters: {
    docs: {
      source: {
        code: \`import { ScrollArea, type ScrollAreaProps } from '@d4ai/x1compoenents/layout';

const props: ScrollAreaProps = {
  axis: 'y',
  className: 'h-52 w-80 rounded-md border p-3',
};

export function ScrollAreaExample() {
  const items = Array.from({ length: 18 }, (_, i) => \\\`Row \\\${i + 1}\\\`);

  return (
    <ScrollArea {...props}>
      <div className="space-y-2 text-sm">
        {items.map((item) => (
          <div key={item} className="rounded bg-muted px-2 py-1.5">{item}</div>
        ))}
      </div>
    </ScrollArea>
  );
}\`
      }
    }
  }
}`,...a.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    axis: 'x',
    className: 'w-80 rounded-md border border-border bg-card p-3',
    children: <div className="flex min-w-[900px] gap-2 text-sm text-subtle">\r
        {Array.from({
        length: 12
      }, (_, i) =>
      // biome-ignore lint/suspicious/noArrayIndexKey: static generated items with no identity
      <div key={i} className="rounded bg-muted px-3 py-1.5">\r
            Item {i + 1}\r
          </div>)}\r
      </div>
  }
}`,...o.parameters?.docs?.source}}};const u=["Vertical","Horizontal"];export{o as Horizontal,a as Vertical,u as __namedExportsOrder,p as default};
