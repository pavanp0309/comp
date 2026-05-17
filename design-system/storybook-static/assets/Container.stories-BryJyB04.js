import{j as e}from"./jsx-runtime-u17CrQMm.js";import{C as r}from"./Container-DVUQ7dlL.js";import"./clsx-B-dksMZM.js";const l={title:"Layout/Container",component:r,tags:["autodocs"],parameters:{layout:"fullscreen",docs:{description:{component:"Centers and constrains content width. Replaces `GridContainer`. Supports semantic `as` prop, token-aligned spacing, and responsive sizes."}}}},n={render:()=>e.jsx(r,{px:6,py:4,children:e.jsx("div",{className:"bg-blue-100 p-4 rounded",children:"Default (xl, centered)"})}),parameters:{docs:{source:{code:`import { Container, type ContainerProps } from '@d4ai/x1compoenents/layout';

const props: ContainerProps = {
  size: 'xl',
  px: 6,
  py: 4,
};

export function ContainerExample() {
  return (
    <Container {...props}>
      <div>Page content here</div>
    </Container>
  );
}`}}}},s={render:()=>e.jsx("div",{className:"space-y-4 py-4 bg-gray-50",children:["sm","md","lg","xl","2xl","full"].map(i=>e.jsx(r,{size:i,px:4,children:e.jsxs("div",{className:"bg-blue-200 p-3 rounded text-sm text-center",children:['size="',i,'"']})},i))})},a={render:()=>e.jsx(r,{fluid:!0,px:6,py:4,children:e.jsx("div",{className:"bg-green-100 p-4 rounded",children:"Fluid (100% width)"})})},t={parameters:{docs:{description:{story:"`center={false}` removes `mx-auto` — useful inside an already-positioned parent."}}},render:()=>e.jsx("div",{className:"bg-slate-100 p-4",children:e.jsx(r,{size:"sm",center:!1,px:4,py:3,children:e.jsx("div",{className:"bg-yellow-200 p-3 rounded text-sm",children:'Left-aligned (center=false, size="sm")'})})})},o={render:()=>e.jsxs(r,{as:"main",size:"xl",px:6,py:8,children:[e.jsx("h1",{className:"text-2xl font-bold mb-4",children:"Page Title"}),e.jsx("p",{children:"Rendered as <main> element."})]})};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: () => <Container px={6} py={4}>\r
      <div className="bg-blue-100 p-4 rounded">Default (xl, centered)</div>\r
    </Container>,
  parameters: {
    docs: {
      source: {
        code: \`import { Container, type ContainerProps } from '@d4ai/x1compoenents/layout';

const props: ContainerProps = {
  size: 'xl',
  px: 6,
  py: 4,
};

export function ContainerExample() {
  return (
    <Container {...props}>
      <div>Page content here</div>
    </Container>
  );
}\`
      }
    }
  }
}`,...n.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => <div className="space-y-4 py-4 bg-gray-50">\r
      {(['sm', 'md', 'lg', 'xl', '2xl', 'full'] as const).map(size => <Container key={size} size={size} px={4}>\r
          <div className="bg-blue-200 p-3 rounded text-sm text-center">size="{size}"</div>\r
        </Container>)}\r
    </div>
}`,...s.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  render: () => <Container fluid px={6} py={4}>\r
      <div className="bg-green-100 p-4 rounded">Fluid (100% width)</div>\r
    </Container>
}`,...a.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: '\`center={false}\` removes \`mx-auto\` — useful inside an already-positioned parent.'
      }
    }
  },
  render: () => <div className="bg-slate-100 p-4">\r
      <Container size="sm" center={false} px={4} py={3}>\r
        <div className="bg-yellow-200 p-3 rounded text-sm">\r
          Left-aligned (center=false, size="sm")\r
        </div>\r
      </Container>\r
    </div>
}`,...t.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: () => <Container as="main" size="xl" px={6} py={8}>\r
      <h1 className="text-2xl font-bold mb-4">Page Title</h1>\r
      <p>Rendered as &lt;main&gt; element.</p>\r
    </Container>
}`,...o.parameters?.docs?.source}}};const m=["Default","Sizes","Fluid","NotCentered","SemanticMain"];export{n as Default,a as Fluid,t as NotCentered,o as SemanticMain,s as Sizes,m as __namedExportsOrder,l as default};
