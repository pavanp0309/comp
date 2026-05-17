import{j as e}from"./jsx-runtime-u17CrQMm.js";import{G as r,C as s}from"./Grid-De2NpInH.js";import"./clsx-B-dksMZM.js";import"./classMaps-5LtDcwe_.js";const v={title:"Layout/Grid",component:r,tags:["autodocs"],parameters:{layout:"fullscreen",docs:{description:{component:"24-column responsive layout grid. Uses static class maps — production-safe with Tailwind v4. Supports `base`, `sm`, `md`, `lg`, `xl`, `2xl` breakpoints."}}}},a={render:()=>e.jsxs(r,{cols:24,gutter:4,children:[e.jsx(s,{span:12,children:e.jsx("div",{className:"bg-purple-500 p-6 text-white text-center",children:"12"})}),e.jsx(s,{span:12,children:e.jsx("div",{className:"bg-pink-500 p-6 text-white text-center",children:"12"})})]}),parameters:{docs:{source:{code:`import { Col, Grid, type GridProps } from '@d4ai/x1compoenents/layout';

const gridProps: GridProps = {
  cols: 24,
  gutter: 4,
};

export function GridExample() {
  return (
    <Grid {...gridProps}>
      {/* Two equal columns */}
      <Col span={12}>
        <div className="bg-purple-500 p-6 text-white text-center">Left (12 cols)</div>
      </Col>
      <Col span={12}>
        <div className="bg-pink-500 p-6 text-white text-center">Right (12 cols)</div>
      </Col>
    </Grid>
  );
}

// Responsive example
export function ResponsiveGridExample() {
  return (
    <Grid cols={{ base: 1, sm: 2, md: 4, lg: 12 }} gutter={4}>
      {Array.from({ length: 12 }, (_, i) => (
        <Col key={i} span={1}>
          <div className="bg-blue-500 p-4 text-white text-center">{i + 1}</div>
        </Col>
      ))}
    </Grid>
  );
}`}}}},i={render:()=>e.jsx(r,{cols:{base:1,sm:2,md:4,lg:8,xl:12},gutter:4,className:"p-4",children:Array.from({length:12},(t,n)=>e.jsx(s,{span:1,children:e.jsx("div",{className:"bg-blue-500 p-4 text-white text-center text-sm",children:n+1})},n))})},d={render:()=>e.jsx(r,{cols:24,gutter:2,className:"p-4",children:[1,2,3,4,6,8,12,24].map(t=>e.jsx(s,{span:t,children:e.jsx("div",{className:"bg-indigo-500 p-2 text-white text-center text-xs",children:t})},t))})},l={render:()=>e.jsx("div",{className:"space-y-4 p-4",children:e.jsx(r,{cols:24,gutter:4,children:e.jsxs(s,{span:24,children:[e.jsx("div",{className:"bg-blue-500 p-4 text-white text-center",children:"24 (Full Width)"}),e.jsxs(r,{cols:24,gutter:4,className:"mt-2",children:[e.jsxs(s,{span:{base:24,md:12},children:[e.jsx("div",{className:"bg-purple-500 p-4 text-white text-center",children:"12 (Left)"}),e.jsxs(r,{cols:12,gutter:2,className:"mt-2",children:[e.jsx(s,{span:{base:6,md:6},children:e.jsx("div",{className:"bg-red-500 p-4 text-white text-center",children:"6 (Nested)"})}),e.jsx(s,{span:{base:6,md:6},children:e.jsx("div",{className:"bg-indigo-500 p-4 text-white text-center",children:"6 (Nested)"})})]})]}),e.jsx(s,{span:{base:24,md:12},children:e.jsx("div",{className:"bg-pink-500 p-4 text-white text-center",children:"12 (Right)"})})]})]})})})},c={render:()=>e.jsxs("div",{className:"space-y-4",children:[e.jsx(r,{cols:24,gutter:4,className:"bg-gray-100 p-4",children:e.jsx(s,{span:12,offset:3,children:e.jsx("div",{className:"bg-blue-400 p-4 text-white",children:"span=12 offset=3 → col-start-4"})})}),e.jsx(r,{cols:24,gutter:4,className:"bg-gray-100 p-4",children:e.jsx(s,{span:4,offset:20,children:e.jsx("div",{className:"bg-yellow-400 p-4",children:"span=4 offset=20 → col-start-21"})})})]})},o={render:()=>e.jsx("div",{className:"p-4 space-y-4",children:e.jsxs(r,{cols:24,gutter:4,children:[e.jsx(s,{span:{base:24,md:6},order:3,children:e.jsx("div",{className:"bg-purple-500 p-4 text-white text-center",children:"DOM 1 (order 3)"})}),e.jsx(s,{span:{base:24,md:6},order:1,children:e.jsx("div",{className:"bg-pink-500 p-4 text-white text-center",children:"DOM 2 (order 1)"})}),e.jsx(s,{span:{base:24,md:6},order:4,children:e.jsx("div",{className:"bg-teal-500 p-4 text-white text-center",children:"DOM 3 (order 4)"})}),e.jsx(s,{span:{base:24,md:6},order:2,children:e.jsx("div",{className:"bg-green-500 p-4 text-white text-center",children:"DOM 4 (order 2)"})})]})})},p={parameters:{docs:{description:{story:"`align` controls `align-items` and `justify` controls `justify-content` on the grid container itself."}}},render:()=>e.jsxs("div",{className:"space-y-4 p-4",children:[e.jsx("p",{className:"text-sm font-semibold text-slate-600",children:'align="center" justify="end"'}),e.jsxs(r,{cols:3,gutter:4,align:"center",justify:"end",className:"bg-slate-100 p-4 min-h-24",children:[e.jsx(s,{span:1,children:e.jsx("div",{className:"bg-blue-500 p-2 text-white text-center text-sm h-8",children:"Short"})}),e.jsx(s,{span:1,children:e.jsx("div",{className:"bg-purple-500 p-2 text-white text-center text-sm h-16",children:"Taller"})}),e.jsx(s,{span:1,children:e.jsx("div",{className:"bg-pink-500 p-2 text-white text-center text-sm h-10",children:"Mid"})})]})]})},m={name:"colGap / rowGap (split)",parameters:{docs:{description:{story:"Use `colGap` and `rowGap` independently when horizontal and vertical spacing should differ."}}},render:()=>e.jsx(r,{cols:3,colGap:2,rowGap:8,className:"p-4 bg-slate-50",children:Array.from({length:9},(t,n)=>e.jsx(s,{span:1,children:e.jsx("div",{className:"bg-indigo-400 p-4 text-white text-center text-sm rounded",children:n+1})},n))})},x={render:()=>e.jsxs(r,{cols:12,gutter:6,as:"section",children:[e.jsx(s,{span:{base:12,md:8},as:"article",children:e.jsxs("div",{className:"bg-slate-100 p-6 rounded",children:[e.jsx("h2",{className:"font-bold mb-2",children:"Main Article"}),e.jsx("p",{children:"Rendered as <article> inside <section> grid."})]})}),e.jsx(s,{span:{base:12,md:4},as:"aside",children:e.jsxs("div",{className:"bg-slate-50 p-6 rounded",children:[e.jsx("h3",{className:"font-semibold mb-2",children:"Sidebar"}),e.jsx("p",{children:"Rendered as <aside>."})]})})]})};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  render: () => <Grid cols={24} gutter={4}>\r
      <Col span={12}>\r
        <div className="bg-purple-500 p-6 text-white text-center">12</div>\r
      </Col>\r
      <Col span={12}>\r
        <div className="bg-pink-500 p-6 text-white text-center">12</div>\r
      </Col>\r
    </Grid>,
  parameters: {
    docs: {
      source: {
        code: \`import { Col, Grid, type GridProps } from '@d4ai/x1compoenents/layout';

const gridProps: GridProps = {
  cols: 24,
  gutter: 4,
};

export function GridExample() {
  return (
    <Grid {...gridProps}>
      {/* Two equal columns */}
      <Col span={12}>
        <div className="bg-purple-500 p-6 text-white text-center">Left (12 cols)</div>
      </Col>
      <Col span={12}>
        <div className="bg-pink-500 p-6 text-white text-center">Right (12 cols)</div>
      </Col>
    </Grid>
  );
}

// Responsive example
export function ResponsiveGridExample() {
  return (
    <Grid cols={{ base: 1, sm: 2, md: 4, lg: 12 }} gutter={4}>
      {Array.from({ length: 12 }, (_, i) => (
        <Col key={i} span={1}>
          <div className="bg-blue-500 p-4 text-white text-center">{i + 1}</div>
        </Col>
      ))}
    </Grid>
  );
}\`
      }
    }
  }
}`,...a.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: () => <Grid cols={{
    base: 1,
    sm: 2,
    md: 4,
    lg: 8,
    xl: 12
  }} gutter={4} className="p-4">\r
      {Array.from({
      length: 12
    }, (_, i) =>
    // biome-ignore lint/suspicious/noArrayIndexKey: index is stable for static story data
    <Col key={i} span={1}>\r
          <div className="bg-blue-500 p-4 text-white text-center text-sm">{i + 1}</div>\r
        </Col>)}\r
    </Grid>
}`,...i.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => <Grid cols={24} gutter={2} className="p-4">\r
      {[1, 2, 3, 4, 6, 8, 12, 24].map(span => <Col key={span} span={span as 1}>\r
          <div className="bg-indigo-500 p-2 text-white text-center text-xs">{span}</div>\r
        </Col>)}\r
    </Grid>
}`,...d.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <div className="space-y-4 p-4">\r
      <Grid cols={24} gutter={4}>\r
        <Col span={24}>\r
          <div className="bg-blue-500 p-4 text-white text-center">24 (Full Width)</div>\r
\r
          <Grid cols={24} gutter={4} className="mt-2">\r
            <Col span={{
            base: 24,
            md: 12
          }}>\r
              <div className="bg-purple-500 p-4 text-white text-center">12 (Left)</div>\r
\r
              <Grid cols={12} gutter={2} className="mt-2">\r
                <Col span={{
                base: 6,
                md: 6
              }}>\r
                  <div className="bg-red-500 p-4 text-white text-center">6 (Nested)</div>\r
                </Col>\r
                <Col span={{
                base: 6,
                md: 6
              }}>\r
                  <div className="bg-indigo-500 p-4 text-white text-center">6 (Nested)</div>\r
                </Col>\r
              </Grid>\r
            </Col>\r
\r
            <Col span={{
            base: 24,
            md: 12
          }}>\r
              <div className="bg-pink-500 p-4 text-white text-center">12 (Right)</div>\r
            </Col>\r
          </Grid>\r
        </Col>\r
      </Grid>\r
    </div>
}`,...l.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => <div className="space-y-4">\r
      <Grid cols={24} gutter={4} className="bg-gray-100 p-4">\r
        <Col span={12} offset={3}>\r
          <div className="bg-blue-400 p-4 text-white">span=12 offset=3 → col-start-4</div>\r
        </Col>\r
      </Grid>\r
      <Grid cols={24} gutter={4} className="bg-gray-100 p-4">\r
        <Col span={4} offset={20}>\r
          <div className="bg-yellow-400 p-4">span=4 offset=20 → col-start-21</div>\r
        </Col>\r
      </Grid>\r
    </div>
}`,...c.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: () => <div className="p-4 space-y-4">\r
      <Grid cols={24} gutter={4}>\r
        <Col span={{
        base: 24,
        md: 6
      }} order={3}>\r
          <div className="bg-purple-500 p-4 text-white text-center">DOM 1 (order 3)</div>\r
        </Col>\r
\r
        <Col span={{
        base: 24,
        md: 6
      }} order={1}>\r
          <div className="bg-pink-500 p-4 text-white text-center">DOM 2 (order 1)</div>\r
        </Col>\r
\r
        <Col span={{
        base: 24,
        md: 6
      }} order={4}>\r
          <div className="bg-teal-500 p-4 text-white text-center">DOM 3 (order 4)</div>\r
        </Col>\r
\r
        <Col span={{
        base: 24,
        md: 6
      }} order={2}>\r
          <div className="bg-green-500 p-4 text-white text-center">DOM 4 (order 2)</div>\r
        </Col>\r
      </Grid>\r
    </div>
}`,...o.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: '\`align\` controls \`align-items\` and \`justify\` controls \`justify-content\` on the grid container itself.'
      }
    }
  },
  render: () => <div className="space-y-4 p-4">\r
      <p className="text-sm font-semibold text-slate-600">align="center" justify="end"</p>\r
      <Grid cols={3} gutter={4} align="center" justify="end" className="bg-slate-100 p-4 min-h-24">\r
        <Col span={1}>\r
          <div className="bg-blue-500 p-2 text-white text-center text-sm h-8">Short</div>\r
        </Col>\r
        <Col span={1}>\r
          <div className="bg-purple-500 p-2 text-white text-center text-sm h-16">Taller</div>\r
        </Col>\r
        <Col span={1}>\r
          <div className="bg-pink-500 p-2 text-white text-center text-sm h-10">Mid</div>\r
        </Col>\r
      </Grid>\r
    </div>
}`,...p.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: 'colGap / rowGap (split)',
  parameters: {
    docs: {
      description: {
        story: 'Use \`colGap\` and \`rowGap\` independently when horizontal and vertical spacing should differ.'
      }
    }
  },
  render: () => <Grid cols={3} colGap={2} rowGap={8} className="p-4 bg-slate-50">\r
      {Array.from({
      length: 9
    }, (_, i) =>
    // biome-ignore lint/suspicious/noArrayIndexKey: index is stable for static story data
    <Col key={i} span={1}>\r
          <div className="bg-indigo-400 p-4 text-white text-center text-sm rounded">{i + 1}</div>\r
        </Col>)}\r
    </Grid>
}`,...m.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () => <Grid cols={12} gutter={6} as="section">\r
      <Col span={{
      base: 12,
      md: 8
    }} as="article">\r
        <div className="bg-slate-100 p-6 rounded">\r
          <h2 className="font-bold mb-2">Main Article</h2>\r
          <p>Rendered as &lt;article&gt; inside &lt;section&gt; grid.</p>\r
        </div>\r
      </Col>\r
      <Col span={{
      base: 12,
      md: 4
    }} as="aside">\r
        <div className="bg-slate-50 p-6 rounded">\r
          <h3 className="font-semibold mb-2">Sidebar</h3>\r
          <p>Rendered as &lt;aside&gt;.</p>\r
        </div>\r
      </Col>\r
    </Grid>
}`,...x.parameters?.docs?.source}}};const N=["Default","ResponsiveBreakpoints","FullWidth24Cols","Nested","Offset","Order","AlignAndJustify","ColRowGapSplit","SemanticHTML"];export{p as AlignAndJustify,m as ColRowGapSplit,a as Default,d as FullWidth24Cols,l as Nested,c as Offset,o as Order,i as ResponsiveBreakpoints,x as SemanticHTML,N as __namedExportsOrder,v as default};
