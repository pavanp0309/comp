import{j as e}from"./jsx-runtime-u17CrQMm.js";import{S as s}from"./Spacer-gGPBizxw.js";import{H as a,V as d}from"./Stack-QVmERWRT.js";import"./clsx-B-dksMZM.js";const S={title:"Layout/Spacer",component:s,tags:["autodocs"],parameters:{docs:{description:{component:"Fills available flex space (`flex-1`) when no `size` is given, or renders a fixed-size gap when `size` is provided. Always `aria-hidden`."}}}},r=({children:n,color:x="bg-blue-500"})=>e.jsx("div",{className:`${x} text-white px-4 py-3 rounded text-sm text-center whitespace-nowrap`,children:n}),t={parameters:{docs:{description:{story:"No `size` — renders `flex-1` and pushes siblings to opposite ends of the container."},source:{code:`import { HStack } from '@d4ai/x1compoenents/layout';
import { Spacer, type SpacerProps } from '@d4ai/x1compoenents/layout';

const spacerProps: SpacerProps = {
  // No size = flex-1, pushes siblings apart
};

export function SpacerExample() {
  return (
    <HStack align="center" className="p-4 border rounded">
      <span>Logo</span>
      <Spacer {...spacerProps} />
      <button type="button">Sign In</button>
    </HStack>
  );
}`}}},render:()=>e.jsxs(a,{align:"center",className:"p-4 border rounded bg-slate-50",children:[e.jsx(r,{children:"Logo"}),e.jsx(s,{}),e.jsx(r,{color:"bg-purple-500",children:"Sign In"})]})},o={parameters:{docs:{description:{story:"Classic navbar: logo left, nav centre-ish, actions right — using a single `Spacer` between logo and nav."}}},render:()=>e.jsxs(a,{align:"center",className:"px-6 py-3 bg-slate-900 rounded text-white",children:[e.jsx("span",{className:"font-bold text-lg",children:"Brand"}),e.jsx(s,{}),e.jsxs(a,{gap:6,align:"center",children:[e.jsx("a",{href:"/",className:"text-sm text-white/70 hover:text-white",children:"Home"}),e.jsx("a",{href:"/",className:"text-sm text-white/70 hover:text-white",children:"Docs"}),e.jsx("a",{href:"/",className:"text-sm text-white/70 hover:text-white",children:"Pricing"})]}),e.jsx(s,{}),e.jsx(r,{color:"bg-blue-500",children:"Get started"})]})},c={parameters:{docs:{description:{story:"Two `Spacer`s split the remaining space equally, centering the middle item."}}},render:()=>e.jsxs(a,{align:"center",className:"p-4 border rounded bg-slate-50",children:[e.jsx(r,{children:"Left"}),e.jsx(s,{}),e.jsx(r,{color:"bg-indigo-500",children:"Centre"}),e.jsx(s,{}),e.jsx(r,{color:"bg-purple-500",children:"Right"})]})},i={parameters:{docs:{description:{story:"`size={8}` renders a fixed `w-8` horizontal gap between siblings."}}},render:()=>e.jsxs(a,{align:"center",className:"p-4 border rounded bg-slate-50",children:[e.jsx(r,{children:"Item A"}),e.jsx(s,{size:8,axis:"horizontal"}),e.jsx(r,{color:"bg-purple-500",children:"Item B"}),e.jsx(s,{size:2,axis:"horizontal"}),e.jsx(r,{color:"bg-pink-500",children:"Item C"})]})},l={parameters:{docs:{description:{story:'`size={6} axis="vertical"` renders a fixed `h-6` vertical gap.'}}},render:()=>e.jsxs(d,{className:"p-4 border rounded bg-slate-50",children:[e.jsx(r,{children:"Section A"}),e.jsx(s,{size:6,axis:"vertical"}),e.jsx(r,{color:"bg-purple-500",children:"Section B"}),e.jsx(s,{size:2,axis:"vertical"}),e.jsx(r,{color:"bg-pink-500",children:"Section C"})]})},p={name:"Size Scale Reference",parameters:{docs:{description:{story:"Visual reference of all available `size` token values."}}},render:()=>e.jsx(d,{gap:3,className:"p-4",children:[1,2,3,4,5,6,7,8,10,12,14,16,20,24].map(n=>e.jsxs(a,{align:"center",gap:4,children:[e.jsx("span",{className:"w-12 text-right text-xs text-slate-500 font-mono",children:n}),e.jsxs("div",{className:"flex items-center bg-slate-100 rounded overflow-hidden h-8",children:[e.jsx("div",{className:"w-2 h-full bg-blue-400"}),e.jsx(s,{size:n,axis:"horizontal"}),e.jsx("div",{className:"w-2 h-full bg-blue-400"})]})]},n))})};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: 'No \`size\` — renders \`flex-1\` and pushes siblings to opposite ends of the container.'
      },
      source: {
        code: \`import { HStack } from '@d4ai/x1compoenents/layout';
import { Spacer, type SpacerProps } from '@d4ai/x1compoenents/layout';

const spacerProps: SpacerProps = {
  // No size = flex-1, pushes siblings apart
};

export function SpacerExample() {
  return (
    <HStack align="center" className="p-4 border rounded">
      <span>Logo</span>
      <Spacer {...spacerProps} />
      <button type="button">Sign In</button>
    </HStack>
  );
}\`
      }
    }
  },
  render: () => <HStack align="center" className="p-4 border rounded bg-slate-50">\r
      <Box>Logo</Box>\r
      <Spacer />\r
      <Box color="bg-purple-500">Sign In</Box>\r
    </HStack>
}`,...t.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: 'Classic navbar: logo left, nav centre-ish, actions right — using a single \`Spacer\` between logo and nav.'
      }
    }
  },
  render: () => <HStack align="center" className="px-6 py-3 bg-slate-900 rounded text-white">\r
      <span className="font-bold text-lg">Brand</span>\r
      <Spacer />\r
      <HStack gap={6} align="center">\r
        <a href="/" className="text-sm text-white/70 hover:text-white">\r
          Home\r
        </a>\r
        <a href="/" className="text-sm text-white/70 hover:text-white">\r
          Docs\r
        </a>\r
        <a href="/" className="text-sm text-white/70 hover:text-white">\r
          Pricing\r
        </a>\r
      </HStack>\r
      <Spacer />\r
      <Box color="bg-blue-500">Get started</Box>\r
    </HStack>
}`,...o.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: 'Two \`Spacer\`s split the remaining space equally, centering the middle item.'
      }
    }
  },
  render: () => <HStack align="center" className="p-4 border rounded bg-slate-50">\r
      <Box>Left</Box>\r
      <Spacer />\r
      <Box color="bg-indigo-500">Centre</Box>\r
      <Spacer />\r
      <Box color="bg-purple-500">Right</Box>\r
    </HStack>
}`,...c.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: '\`size={8}\` renders a fixed \`w-8\` horizontal gap between siblings.'
      }
    }
  },
  render: () => <HStack align="center" className="p-4 border rounded bg-slate-50">\r
      <Box>Item A</Box>\r
      <Spacer size={8} axis="horizontal" />\r
      <Box color="bg-purple-500">Item B</Box>\r
      <Spacer size={2} axis="horizontal" />\r
      <Box color="bg-pink-500">Item C</Box>\r
    </HStack>
}`,...i.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: '\`size={6} axis="vertical"\` renders a fixed \`h-6\` vertical gap.'
      }
    }
  },
  render: () => <VStack className="p-4 border rounded bg-slate-50">\r
      <Box>Section A</Box>\r
      <Spacer size={6} axis="vertical" />\r
      <Box color="bg-purple-500">Section B</Box>\r
      <Spacer size={2} axis="vertical" />\r
      <Box color="bg-pink-500">Section C</Box>\r
    </VStack>
}`,...l.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: 'Size Scale Reference',
  parameters: {
    docs: {
      description: {
        story: 'Visual reference of all available \`size\` token values.'
      }
    }
  },
  render: () => <VStack gap={3} className="p-4">\r
      {([1, 2, 3, 4, 5, 6, 7, 8, 10, 12, 14, 16, 20, 24] as const).map(size => <HStack key={size} align="center" gap={4}>\r
          <span className="w-12 text-right text-xs text-slate-500 font-mono">{size}</span>\r
          <div className="flex items-center bg-slate-100 rounded overflow-hidden h-8">\r
            <div className="w-2 h-full bg-blue-400" />\r
            <Spacer size={size} axis="horizontal" />\r
            <div className="w-2 h-full bg-blue-400" />\r
          </div>\r
        </HStack>)}\r
    </VStack>
}`,...p.parameters?.docs?.source}}};const b=["PushApart","NavbarWithSpacer","TwoSpacers","FixedHorizontal","FixedVertical","SizeScale"];export{i as FixedHorizontal,l as FixedVertical,o as NavbarWithSpacer,t as PushApart,p as SizeScale,c as TwoSpacers,b as __namedExportsOrder,S as default};
