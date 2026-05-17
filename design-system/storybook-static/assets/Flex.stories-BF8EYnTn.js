import{j as e}from"./jsx-runtime-u17CrQMm.js";import{c as F}from"./clsx-B-dksMZM.js";const N={row:"flex-row",column:"flex-col","row-reverse":"flex-row-reverse","column-reverse":"flex-col-reverse"},R={row:"sm:flex-row",column:"sm:flex-col","row-reverse":"sm:flex-row-reverse","column-reverse":"sm:flex-col-reverse"},T={row:"md:flex-row",column:"md:flex-col","row-reverse":"md:flex-row-reverse","column-reverse":"md:flex-col-reverse"},k={row:"lg:flex-row",column:"lg:flex-col","row-reverse":"lg:flex-row-reverse","column-reverse":"lg:flex-col-reverse"},S={row:"xl:flex-row",column:"xl:flex-col","row-reverse":"xl:flex-row-reverse","column-reverse":"xl:flex-col-reverse"},M={row:"2xl:flex-row",column:"2xl:flex-col","row-reverse":"2xl:flex-row-reverse","column-reverse":"2xl:flex-col-reverse"},P={base:N,sm:R,md:T,lg:k,xl:S,"2xl":M},A={start:"items-start",end:"items-end",center:"items-center",stretch:"items-stretch",baseline:"items-baseline"},G={start:"sm:items-start",end:"sm:items-end",center:"sm:items-center",stretch:"sm:items-stretch",baseline:"sm:items-baseline"},I={start:"md:items-start",end:"md:items-end",center:"md:items-center",stretch:"md:items-stretch",baseline:"md:items-baseline"},q={start:"lg:items-start",end:"lg:items-end",center:"lg:items-center",stretch:"lg:items-stretch",baseline:"lg:items-baseline"},D={start:"xl:items-start",end:"xl:items-end",center:"xl:items-center",stretch:"xl:items-stretch",baseline:"xl:items-baseline"},E={start:"2xl:items-start",end:"2xl:items-end",center:"2xl:items-center",stretch:"2xl:items-stretch",baseline:"2xl:items-baseline"},_={base:A,sm:G,md:I,lg:q,xl:D,"2xl":E},O={start:"justify-start",end:"justify-end",center:"justify-center",between:"justify-between",around:"justify-around",evenly:"justify-evenly"},C={start:"sm:justify-start",end:"sm:justify-end",center:"sm:justify-center",between:"sm:justify-between",around:"sm:justify-around",evenly:"sm:justify-evenly"},L={start:"md:justify-start",end:"md:justify-end",center:"md:justify-center",between:"md:justify-between",around:"md:justify-around",evenly:"md:justify-evenly"},J={start:"lg:justify-start",end:"lg:justify-end",center:"lg:justify-center",between:"lg:justify-between",around:"lg:justify-around",evenly:"lg:justify-evenly"},X={start:"xl:justify-start",end:"xl:justify-end",center:"xl:justify-center",between:"xl:justify-between",around:"xl:justify-around",evenly:"xl:justify-evenly"},W={start:"2xl:justify-start",end:"2xl:justify-end",center:"2xl:justify-center",between:"2xl:justify-between",around:"2xl:justify-around",evenly:"2xl:justify-evenly"},K={base:O,sm:C,md:L,lg:J,xl:X,"2xl":W},U={0:"gap-0",1:"gap-1",2:"gap-2",3:"gap-3",4:"gap-4",5:"gap-5",6:"gap-6",7:"gap-7",8:"gap-8",10:"gap-10",12:"gap-12",14:"gap-14",16:"gap-16",20:"gap-20",24:"gap-24"},z={0:"sm:gap-0",1:"sm:gap-1",2:"sm:gap-2",3:"sm:gap-3",4:"sm:gap-4",5:"sm:gap-5",6:"sm:gap-6",7:"sm:gap-7",8:"sm:gap-8",10:"sm:gap-10",12:"sm:gap-12",14:"sm:gap-14",16:"sm:gap-16",20:"sm:gap-20",24:"sm:gap-24"},V={0:"md:gap-0",1:"md:gap-1",2:"md:gap-2",3:"md:gap-3",4:"md:gap-4",5:"md:gap-5",6:"md:gap-6",7:"md:gap-7",8:"md:gap-8",10:"md:gap-10",12:"md:gap-12",14:"md:gap-14",16:"md:gap-16",20:"md:gap-20",24:"md:gap-24"},H={0:"lg:gap-0",1:"lg:gap-1",2:"lg:gap-2",3:"lg:gap-3",4:"lg:gap-4",5:"lg:gap-5",6:"lg:gap-6",7:"lg:gap-7",8:"lg:gap-8",10:"lg:gap-10",12:"lg:gap-12",14:"lg:gap-14",16:"lg:gap-16",20:"lg:gap-20",24:"lg:gap-24"},Y={0:"xl:gap-0",1:"xl:gap-1",2:"xl:gap-2",3:"xl:gap-3",4:"xl:gap-4",5:"xl:gap-5",6:"xl:gap-6",7:"xl:gap-7",8:"xl:gap-8",10:"xl:gap-10",12:"xl:gap-12",14:"xl:gap-14",16:"xl:gap-16",20:"xl:gap-20",24:"xl:gap-24"},$={0:"2xl:gap-0",1:"2xl:gap-1",2:"2xl:gap-2",3:"2xl:gap-3",4:"2xl:gap-4",5:"2xl:gap-5",6:"2xl:gap-6",7:"2xl:gap-7",8:"2xl:gap-8",10:"2xl:gap-10",12:"2xl:gap-12",14:"2xl:gap-14",16:"2xl:gap-16",20:"2xl:gap-20",24:"2xl:gap-24"},f={base:U,sm:z,md:V,lg:H,xl:Y,"2xl":$},Q={0:"gap-x-0",1:"gap-x-1",2:"gap-x-2",3:"gap-x-3",4:"gap-x-4",5:"gap-x-5",6:"gap-x-6",7:"gap-x-7",8:"gap-x-8",10:"gap-x-10",12:"gap-x-12",14:"gap-x-14",16:"gap-x-16",20:"gap-x-20",24:"gap-x-24"},Z={0:"gap-y-0",1:"gap-y-1",2:"gap-y-2",3:"gap-y-3",4:"gap-y-4",5:"gap-y-5",6:"gap-y-6",7:"gap-y-7",8:"gap-y-8",10:"gap-y-10",12:"gap-y-12",14:"gap-y-14",16:"gap-y-16",20:"gap-y-20",24:"gap-y-24"},ee={1:"flex-1",auto:"flex-auto",none:"flex-none"},ae={wrap:"flex-wrap",nowrap:"flex-nowrap","wrap-reverse":"flex-wrap-reverse"},w=["base","sm","md","lg","xl","2xl"];function x(l,a){if(!a)return[];if(typeof a=="string")return[l.base[a]];const n=[];for(const s of w){const i=a[s];i!==void 0&&n.push(l[s][i])}return n}function le(l){if(l===void 0)return[];if(typeof l=="number")return[f.base[l]];const a=[];for(const n of w){const s=l[n];s!==void 0&&a.push(f[n][s])}return a}function t({direction:l,wrap:a,gap:n,rowGap:s,colGap:i,align:y,justify:b,flex:v,as:j="div",className:h,children:B}){return e.jsx(j,{className:F("flex",x(P,l),a&&ae[a],le(n),s!==void 0&&n===void 0&&Z[s],i!==void 0&&n===void 0&&Q[i],x(_,y),x(K,b),v&&ee[v],h),children:B})}t.__docgenInfo={description:"",methods:[],displayName:"Flex",props:{direction:{required:!1,tsType:{name:"union",raw:"T | Partial<Record<Breakpoint, T>>",elements:[{name:"union",raw:"'row' | 'column' | 'row-reverse' | 'column-reverse'",elements:[{name:"literal",value:"'row'"},{name:"literal",value:"'column'"},{name:"literal",value:"'row-reverse'"},{name:"literal",value:"'column-reverse'"}]},{name:"Partial",elements:[{name:"Record",elements:[{name:"union",raw:"'base' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'",elements:[{name:"literal",value:"'base'"},{name:"literal",value:"'sm'"},{name:"literal",value:"'md'"},{name:"literal",value:"'lg'"},{name:"literal",value:"'xl'"},{name:"literal",value:"'2xl'"}]},{name:"union",raw:"'row' | 'column' | 'row-reverse' | 'column-reverse'",elements:[{name:"literal",value:"'row'"},{name:"literal",value:"'column'"},{name:"literal",value:"'row-reverse'"},{name:"literal",value:"'column-reverse'"}]}],raw:"Record<Breakpoint, T>"}],raw:"Partial<Record<Breakpoint, T>>"}]},description:""},wrap:{required:!1,tsType:{name:"union",raw:"'wrap' | 'nowrap' | 'wrap-reverse'",elements:[{name:"literal",value:"'wrap'"},{name:"literal",value:"'nowrap'"},{name:"literal",value:"'wrap-reverse'"}]},description:""},gap:{required:!1,tsType:{name:"union",raw:"T | Partial<Record<Breakpoint, T>>",elements:[{name:"union",raw:"0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 10 | 12 | 14 | 16 | 20 | 24",elements:[{name:"literal",value:"0"},{name:"literal",value:"1"},{name:"literal",value:"2"},{name:"literal",value:"3"},{name:"literal",value:"4"},{name:"literal",value:"5"},{name:"literal",value:"6"},{name:"literal",value:"7"},{name:"literal",value:"8"},{name:"literal",value:"10"},{name:"literal",value:"12"},{name:"literal",value:"14"},{name:"literal",value:"16"},{name:"literal",value:"20"},{name:"literal",value:"24"}]},{name:"Partial",elements:[{name:"Record",elements:[{name:"union",raw:"'base' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'",elements:[{name:"literal",value:"'base'"},{name:"literal",value:"'sm'"},{name:"literal",value:"'md'"},{name:"literal",value:"'lg'"},{name:"literal",value:"'xl'"},{name:"literal",value:"'2xl'"}]},{name:"union",raw:"0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 10 | 12 | 14 | 16 | 20 | 24",elements:[{name:"literal",value:"0"},{name:"literal",value:"1"},{name:"literal",value:"2"},{name:"literal",value:"3"},{name:"literal",value:"4"},{name:"literal",value:"5"},{name:"literal",value:"6"},{name:"literal",value:"7"},{name:"literal",value:"8"},{name:"literal",value:"10"},{name:"literal",value:"12"},{name:"literal",value:"14"},{name:"literal",value:"16"},{name:"literal",value:"20"},{name:"literal",value:"24"}]}],raw:"Record<Breakpoint, T>"}],raw:"Partial<Record<Breakpoint, T>>"}]},description:""},rowGap:{required:!1,tsType:{name:"union",raw:"0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 10 | 12 | 14 | 16 | 20 | 24",elements:[{name:"literal",value:"0"},{name:"literal",value:"1"},{name:"literal",value:"2"},{name:"literal",value:"3"},{name:"literal",value:"4"},{name:"literal",value:"5"},{name:"literal",value:"6"},{name:"literal",value:"7"},{name:"literal",value:"8"},{name:"literal",value:"10"},{name:"literal",value:"12"},{name:"literal",value:"14"},{name:"literal",value:"16"},{name:"literal",value:"20"},{name:"literal",value:"24"}]},description:""},colGap:{required:!1,tsType:{name:"union",raw:"0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 10 | 12 | 14 | 16 | 20 | 24",elements:[{name:"literal",value:"0"},{name:"literal",value:"1"},{name:"literal",value:"2"},{name:"literal",value:"3"},{name:"literal",value:"4"},{name:"literal",value:"5"},{name:"literal",value:"6"},{name:"literal",value:"7"},{name:"literal",value:"8"},{name:"literal",value:"10"},{name:"literal",value:"12"},{name:"literal",value:"14"},{name:"literal",value:"16"},{name:"literal",value:"20"},{name:"literal",value:"24"}]},description:""},align:{required:!1,tsType:{name:"union",raw:"T | Partial<Record<Breakpoint, T>>",elements:[{name:"union",raw:"'start' | 'end' | 'center' | 'stretch' | 'baseline'",elements:[{name:"literal",value:"'start'"},{name:"literal",value:"'end'"},{name:"literal",value:"'center'"},{name:"literal",value:"'stretch'"},{name:"literal",value:"'baseline'"}]},{name:"Partial",elements:[{name:"Record",elements:[{name:"union",raw:"'base' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'",elements:[{name:"literal",value:"'base'"},{name:"literal",value:"'sm'"},{name:"literal",value:"'md'"},{name:"literal",value:"'lg'"},{name:"literal",value:"'xl'"},{name:"literal",value:"'2xl'"}]},{name:"union",raw:"'start' | 'end' | 'center' | 'stretch' | 'baseline'",elements:[{name:"literal",value:"'start'"},{name:"literal",value:"'end'"},{name:"literal",value:"'center'"},{name:"literal",value:"'stretch'"},{name:"literal",value:"'baseline'"}]}],raw:"Record<Breakpoint, T>"}],raw:"Partial<Record<Breakpoint, T>>"}]},description:""},justify:{required:!1,tsType:{name:"union",raw:"T | Partial<Record<Breakpoint, T>>",elements:[{name:"union",raw:"'start' | 'end' | 'center' | 'between' | 'around' | 'evenly'",elements:[{name:"literal",value:"'start'"},{name:"literal",value:"'end'"},{name:"literal",value:"'center'"},{name:"literal",value:"'between'"},{name:"literal",value:"'around'"},{name:"literal",value:"'evenly'"}]},{name:"Partial",elements:[{name:"Record",elements:[{name:"union",raw:"'base' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'",elements:[{name:"literal",value:"'base'"},{name:"literal",value:"'sm'"},{name:"literal",value:"'md'"},{name:"literal",value:"'lg'"},{name:"literal",value:"'xl'"},{name:"literal",value:"'2xl'"}]},{name:"union",raw:"'start' | 'end' | 'center' | 'between' | 'around' | 'evenly'",elements:[{name:"literal",value:"'start'"},{name:"literal",value:"'end'"},{name:"literal",value:"'center'"},{name:"literal",value:"'between'"},{name:"literal",value:"'around'"},{name:"literal",value:"'evenly'"}]}],raw:"Record<Breakpoint, T>"}],raw:"Partial<Record<Breakpoint, T>>"}]},description:""},flex:{required:!1,tsType:{name:"union",raw:"'1' | 'auto' | 'none'",elements:[{name:"literal",value:"'1'"},{name:"literal",value:"'auto'"},{name:"literal",value:"'none'"}]},description:""},as:{required:!1,tsType:{name:"ElementType"},description:"",defaultValue:{value:"'div'",computed:!1}},className:{required:!1,tsType:{name:"string"},description:""},children:{required:!0,tsType:{name:"ReactNode"},description:""}}};const te={title:"Layout/Flex",component:t,tags:["autodocs"],parameters:{docs:{description:{component:"Low-level flex container with full control over direction, wrap, gap, align, and justify. Use `Stack`/`HStack`/`VStack` for common patterns."}}}},r=({children:l,color:a="bg-blue-500"})=>e.jsx("div",{className:`${a} text-white p-4 rounded min-w-16 text-center text-sm`,children:l}),o={render:()=>e.jsxs(t,{gap:4,className:"p-4",children:[e.jsx(r,{children:"A"}),e.jsx(r,{color:"bg-purple-500",children:"B"}),e.jsx(r,{color:"bg-pink-500",children:"C"})]}),parameters:{docs:{source:{code:`import { Flex, type FlexProps } from '@d4ai/x1compoenents/layout';

const rowProps: FlexProps = {
  direction: 'row',
  gap: 4,
  align: 'center',
  justify: 'between',
};

export function FlexExample() {
  return (
    <div className="space-y-6">
      {/* Row layout */}
      <Flex {...rowProps}>
        <div className="bg-blue-500 text-white p-4 rounded">Start</div>
        <div className="bg-purple-500 text-white p-4 rounded">Middle</div>
        <div className="bg-pink-500 text-white p-4 rounded">End</div>
      </Flex>

      {/* Wrapping layout */}
      <Flex wrap="wrap" gap={3}>
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} className="bg-indigo-500 text-white p-4 rounded">Item {i + 1}</div>
        ))}
      </Flex>
    </div>
  );
}`}}}},m={render:()=>e.jsxs(t,{direction:"row-reverse",gap:4,className:"p-4",children:[e.jsx(r,{children:"First DOM"}),e.jsx(r,{color:"bg-purple-500",children:"Second DOM"}),e.jsx(r,{color:"bg-pink-500",children:"Third DOM"})]})},p={render:()=>e.jsx(t,{wrap:"wrap",gap:3,className:"p-4 border rounded",children:Array.from({length:12},(l,a)=>e.jsxs(r,{color:a%2===0?"bg-blue-500":"bg-indigo-500",children:["Item ",a+1]},a))})},c={render:()=>e.jsxs(t,{align:"center",justify:"between",gap:4,className:"p-4 border rounded min-h-24",children:[e.jsx(r,{children:"Start"}),e.jsx(r,{color:"bg-purple-500",children:"Middle"}),e.jsx(r,{color:"bg-pink-500",children:"End"})]})},d={name:"colGap / rowGap (split)",parameters:{docs:{description:{story:"Use `colGap` and `rowGap` independently when wrapping — more horizontal space than vertical."}}},render:()=>e.jsx(t,{wrap:"wrap",colGap:8,rowGap:2,className:"p-4 border rounded",children:Array.from({length:8},(l,a)=>e.jsxs(r,{color:a%2===0?"bg-teal-500":"bg-cyan-600",children:["Item ",a+1]},a))})},u={name:'flex="1" (grow to fill)',parameters:{docs:{description:{story:'`flex="1"` makes the Flex container itself grow to fill its parent — useful inside another flex row.'}}},render:()=>e.jsxs("div",{className:"flex gap-4 p-4 border rounded h-24 bg-slate-50",children:[e.jsx("div",{className:"w-20 bg-slate-300 rounded flex items-center justify-center text-xs",children:"Fixed"}),e.jsx(t,{flex:"1",align:"center",justify:"center",className:"bg-blue-100 rounded",children:e.jsx("span",{className:"text-sm text-blue-700",children:'flex="1" — fills remaining width'})})]})},g={render:()=>e.jsxs(t,{direction:{base:"column",md:"row"},gap:4,className:"p-4",children:[e.jsx(r,{children:"Column on mobile"}),e.jsx(r,{color:"bg-purple-500",children:"Row on md+"})]})};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: () => <Flex gap={4} className="p-4">\r
      <Box>A</Box>\r
      <Box color="bg-purple-500">B</Box>\r
      <Box color="bg-pink-500">C</Box>\r
    </Flex>,
  parameters: {
    docs: {
      source: {
        code: \`import { Flex, type FlexProps } from '@d4ai/x1compoenents/layout';

const rowProps: FlexProps = {
  direction: 'row',
  gap: 4,
  align: 'center',
  justify: 'between',
};

export function FlexExample() {
  return (
    <div className="space-y-6">
      {/* Row layout */}
      <Flex {...rowProps}>
        <div className="bg-blue-500 text-white p-4 rounded">Start</div>
        <div className="bg-purple-500 text-white p-4 rounded">Middle</div>
        <div className="bg-pink-500 text-white p-4 rounded">End</div>
      </Flex>

      {/* Wrapping layout */}
      <Flex wrap="wrap" gap={3}>
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} className="bg-indigo-500 text-white p-4 rounded">Item {i + 1}</div>
        ))}
      </Flex>
    </div>
  );
}\`
      }
    }
  }
}`,...o.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => <Flex direction="row-reverse" gap={4} className="p-4">\r
      <Box>First DOM</Box>\r
      <Box color="bg-purple-500">Second DOM</Box>\r
      <Box color="bg-pink-500">Third DOM</Box>\r
    </Flex>
}`,...m.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => <Flex wrap="wrap" gap={3} className="p-4 border rounded">\r
      {Array.from({
      length: 12
    }, (_, i) =>
    // biome-ignore lint/suspicious/noArrayIndexKey: index is stable for static story data
    <Box key={i} color={i % 2 === 0 ? 'bg-blue-500' : 'bg-indigo-500'}>\r
          Item {i + 1}\r
        </Box>)}\r
    </Flex>
}`,...p.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => <Flex align="center" justify="between" gap={4} className="p-4 border rounded min-h-24">\r
      <Box>Start</Box>\r
      <Box color="bg-purple-500">Middle</Box>\r
      <Box color="bg-pink-500">End</Box>\r
    </Flex>
}`,...c.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: 'colGap / rowGap (split)',
  parameters: {
    docs: {
      description: {
        story: 'Use \`colGap\` and \`rowGap\` independently when wrapping — more horizontal space than vertical.'
      }
    }
  },
  render: () => <Flex wrap="wrap" colGap={8} rowGap={2} className="p-4 border rounded">\r
      {Array.from({
      length: 8
    }, (_, i) =>
    // biome-ignore lint/suspicious/noArrayIndexKey: index is stable for static story data
    <Box key={i} color={i % 2 === 0 ? 'bg-teal-500' : 'bg-cyan-600'}>\r
          Item {i + 1}\r
        </Box>)}\r
    </Flex>
}`,...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: 'flex="1" (grow to fill)',
  parameters: {
    docs: {
      description: {
        story: '\`flex="1"\` makes the Flex container itself grow to fill its parent — useful inside another flex row.'
      }
    }
  },
  render: () => <div className="flex gap-4 p-4 border rounded h-24 bg-slate-50">\r
      <div className="w-20 bg-slate-300 rounded flex items-center justify-center text-xs">\r
        Fixed\r
      </div>\r
      <Flex flex="1" align="center" justify="center" className="bg-blue-100 rounded">\r
        <span className="text-sm text-blue-700">flex="1" — fills remaining width</span>\r
      </Flex>\r
    </div>
}`,...u.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => <Flex direction={{
    base: 'column',
    md: 'row'
  }} gap={4} className="p-4">\r
      <Box>Column on mobile</Box>\r
      <Box color="bg-purple-500">Row on md+</Box>\r
    </Flex>
}`,...g.parameters?.docs?.source}}};const se=["Default","RowReverse","WrapItems","AlignAndJustify","ColRowGapSplit","FlexSelf","ResponsiveDirection"];export{c as AlignAndJustify,d as ColRowGapSplit,o as Default,u as FlexSelf,g as ResponsiveDirection,m as RowReverse,p as WrapItems,se as __namedExportsOrder,te as default};
