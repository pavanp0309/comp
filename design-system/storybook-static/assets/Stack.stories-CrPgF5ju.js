import{j as e}from"./jsx-runtime-u17CrQMm.js";import{S as p,H as a,V as m}from"./Stack-QVmERWRT.js";import"./clsx-B-dksMZM.js";const b={title:"Layout/Stack",component:p,tags:["autodocs"],parameters:{docs:{description:{component:"Flex-based stacking component. `Stack` is responsive. `HStack` is always row. `VStack` is always column."}}}},t=({children:d,color:r="bg-blue-500"})=>e.jsx("div",{className:`${r} text-white p-4 rounded text-sm text-center min-w-16`,children:d}),o={render:()=>e.jsxs(m,{gap:4,className:"p-4",children:[e.jsx(t,{children:"Item 1"}),e.jsx(t,{color:"bg-purple-500",children:"Item 2"}),e.jsx(t,{color:"bg-pink-500",children:"Item 3"})]}),parameters:{docs:{source:{code:`import { HStack, Stack, VStack, type StackProps } from '@d4ai/x1compoenents/layout';

const vProps: StackProps = { gap: 4 };
const hProps: StackProps = { gap: 4, align: 'center', justify: 'between' };

export function StackExample() {
  return (
    <div className="space-y-8">
      {/* Vertical stack */}
      <VStack {...vProps}>
        <div className="bg-blue-500 text-white p-4 rounded">Item 1</div>
        <div className="bg-purple-500 text-white p-4 rounded">Item 2</div>
        <div className="bg-pink-500 text-white p-4 rounded">Item 3</div>
      </VStack>

      {/* Horizontal stack */}
      <HStack {...hProps}>
        <div className="bg-blue-500 text-white p-4 rounded">Left</div>
        <div className="bg-purple-500 text-white p-4 rounded">Right</div>
      </HStack>

      {/* Responsive stack */}
      <Stack direction={{ base: 'vertical', md: 'horizontal' }} gap={4}>
        <div className="bg-teal-500 text-white p-4 rounded">Vertical on mobile</div>
        <div className="bg-cyan-500 text-white p-4 rounded">Horizontal on md+</div>
      </Stack>
    </div>
  );
}`}}}},s={render:()=>e.jsxs(a,{gap:4,className:"p-4",children:[e.jsx(t,{children:"Item 1"}),e.jsx(t,{color:"bg-purple-500",children:"Item 2"}),e.jsx(t,{color:"bg-pink-500",children:"Item 3"})]})},c={render:()=>e.jsxs(p,{direction:{base:"vertical",md:"horizontal"},gap:4,className:"p-4",children:[e.jsx(t,{children:"Vertical on mobile"}),e.jsx(t,{color:"bg-purple-500",children:"Horizontal on md+"}),e.jsx(t,{color:"bg-pink-500",children:"Item 3"})]})},n={render:()=>e.jsxs(a,{gap:4,align:"center",justify:"between",className:"p-4 border rounded min-h-20",children:[e.jsx(t,{children:"Left"}),e.jsx(t,{color:"bg-purple-500",children:"Center"}),e.jsx(t,{color:"bg-pink-500",children:"Right"})]})},i={render:()=>e.jsxs(a,{align:"center",justify:"between",className:"p-4 bg-slate-900 text-white rounded",children:[e.jsx("span",{className:"font-bold text-lg",children:"Logo"}),e.jsxs(a,{gap:6,align:"center",children:[e.jsx("a",{href:"/",className:"text-sm hover:text-blue-400",children:"Home"}),e.jsx("a",{href:"/",className:"text-sm hover:text-blue-400",children:"About"}),e.jsx("a",{href:"/",className:"text-sm hover:text-blue-400",children:"Contact"})]}),e.jsx("button",{type:"button",className:"bg-blue-500 text-white px-4 py-2 rounded text-sm",children:"Sign In"})]})},l={render:()=>e.jsx(a,{gap:3,wrap:!0,className:"p-4 border rounded",children:Array.from({length:10},(d,r)=>e.jsxs(t,{color:r%2===0?"bg-blue-500":"bg-purple-500",children:["Tag ",r+1]},r))})};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: () => <VStack gap={4} className="p-4">\r
      <Box>Item 1</Box>\r
      <Box color="bg-purple-500">Item 2</Box>\r
      <Box color="bg-pink-500">Item 3</Box>\r
    </VStack>,
  parameters: {
    docs: {
      source: {
        code: \`import { HStack, Stack, VStack, type StackProps } from '@d4ai/x1compoenents/layout';

const vProps: StackProps = { gap: 4 };
const hProps: StackProps = { gap: 4, align: 'center', justify: 'between' };

export function StackExample() {
  return (
    <div className="space-y-8">
      {/* Vertical stack */}
      <VStack {...vProps}>
        <div className="bg-blue-500 text-white p-4 rounded">Item 1</div>
        <div className="bg-purple-500 text-white p-4 rounded">Item 2</div>
        <div className="bg-pink-500 text-white p-4 rounded">Item 3</div>
      </VStack>

      {/* Horizontal stack */}
      <HStack {...hProps}>
        <div className="bg-blue-500 text-white p-4 rounded">Left</div>
        <div className="bg-purple-500 text-white p-4 rounded">Right</div>
      </HStack>

      {/* Responsive stack */}
      <Stack direction={{ base: 'vertical', md: 'horizontal' }} gap={4}>
        <div className="bg-teal-500 text-white p-4 rounded">Vertical on mobile</div>
        <div className="bg-cyan-500 text-white p-4 rounded">Horizontal on md+</div>
      </Stack>
    </div>
  );
}\`
      }
    }
  }
}`,...o.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => <HStack gap={4} className="p-4">\r
      <Box>Item 1</Box>\r
      <Box color="bg-purple-500">Item 2</Box>\r
      <Box color="bg-pink-500">Item 3</Box>\r
    </HStack>
}`,...s.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => <Stack direction={{
    base: 'vertical',
    md: 'horizontal'
  }} gap={4} className="p-4">\r
      <Box>Vertical on mobile</Box>\r
      <Box color="bg-purple-500">Horizontal on md+</Box>\r
      <Box color="bg-pink-500">Item 3</Box>\r
    </Stack>
}`,...c.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: () => <HStack gap={4} align="center" justify="between" className="p-4 border rounded min-h-20">\r
      <Box>Left</Box>\r
      <Box color="bg-purple-500">Center</Box>\r
      <Box color="bg-pink-500">Right</Box>\r
    </HStack>
}`,...n.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: () => <HStack align="center" justify="between" className="p-4 bg-slate-900 text-white rounded">\r
      <span className="font-bold text-lg">Logo</span>\r
      <HStack gap={6} align="center">\r
        <a href="/" className="text-sm hover:text-blue-400">\r
          Home\r
        </a>\r
        <a href="/" className="text-sm hover:text-blue-400">\r
          About\r
        </a>\r
        <a href="/" className="text-sm hover:text-blue-400">\r
          Contact\r
        </a>\r
      </HStack>\r
      <button type="button" className="bg-blue-500 text-white px-4 py-2 rounded text-sm">\r
        Sign In\r
      </button>\r
    </HStack>
}`,...i.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <HStack gap={3} wrap className="p-4 border rounded">\r
      {Array.from({
      length: 10
    }, (_, i) =>
    // biome-ignore lint/suspicious/noArrayIndexKey: index is stable for static story data
    <Box key={i} color={i % 2 === 0 ? 'bg-blue-500' : 'bg-purple-500'}>\r
          Tag {i + 1}\r
        </Box>)}\r
    </HStack>
}`,...l.parameters?.docs?.source}}};const h=["Vertical","Horizontal","ResponsiveDirection","AlignAndJustify","NavbarPattern","Wrapped"];export{n as AlignAndJustify,s as Horizontal,i as NavbarPattern,c as ResponsiveDirection,o as Vertical,l as Wrapped,h as __namedExportsOrder,b as default};
