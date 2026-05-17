import{j as e}from"./jsx-runtime-u17CrQMm.js";import{D as a}from"./Divider-QNAH_XEO.js";import"./clsx-B-dksMZM.js";const c={title:"Layout/Divider",component:a,tags:["autodocs"],parameters:{docs:{description:{component:'Accessible separator with `role="separator"`. Supports horizontal (default) and vertical orientations.'}}}},r={render:()=>e.jsxs("div",{className:"p-8 space-y-4",children:[e.jsx("p",{children:"Above the divider"}),e.jsx(a,{}),e.jsx("p",{children:"Below the divider"})]}),parameters:{docs:{source:{code:`import { Divider, type DividerProps } from '@d4ai/x1compoenents/layout';

const horizontalDivider: DividerProps = { orientation: 'horizontal' };
const verticalDivider: DividerProps = { orientation: 'vertical' };

export function DividerExample() {
  return (
    <div className="space-y-8 p-8">
      {/* Horizontal */}
      <div className="space-y-4">
        <p>Section A</p>
        <Divider {...horizontalDivider} />
        <p>Section B</p>
      </div>

      {/* Vertical */}
      <div className="flex items-center gap-4 h-10">
        <span>Left</span>
        <Divider {...verticalDivider} />
        <span>Right</span>
      </div>
    </div>
  );
}`}}}},i={render:()=>e.jsxs("div",{className:"p-8 flex items-center gap-4 h-16",children:[e.jsx("span",{children:"Left"}),e.jsx(a,{orientation:"vertical"}),e.jsx("span",{children:"Right"})]})},t={render:()=>e.jsxs("div",{className:"flex items-center gap-4 bg-slate-900 px-6 py-3 rounded",children:[e.jsx("span",{className:"text-white font-bold",children:"Logo"}),e.jsx(a,{orientation:"vertical",className:"bg-white/20"}),e.jsxs("nav",{className:"flex gap-4",children:[e.jsx("a",{href:"/",className:"text-white/70 text-sm hover:text-white",children:"Home"}),e.jsx("a",{href:"/",className:"text-white/70 text-sm hover:text-white",children:"About"})]})]})};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render: () => <div className="p-8 space-y-4">\r
      <p>Above the divider</p>\r
      <Divider />\r
      <p>Below the divider</p>\r
    </div>,
  parameters: {
    docs: {
      source: {
        code: \`import { Divider, type DividerProps } from '@d4ai/x1compoenents/layout';

const horizontalDivider: DividerProps = { orientation: 'horizontal' };
const verticalDivider: DividerProps = { orientation: 'vertical' };

export function DividerExample() {
  return (
    <div className="space-y-8 p-8">
      {/* Horizontal */}
      <div className="space-y-4">
        <p>Section A</p>
        <Divider {...horizontalDivider} />
        <p>Section B</p>
      </div>

      {/* Vertical */}
      <div className="flex items-center gap-4 h-10">
        <span>Left</span>
        <Divider {...verticalDivider} />
        <span>Right</span>
      </div>
    </div>
  );
}\`
      }
    }
  }
}`,...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: () => <div className="p-8 flex items-center gap-4 h-16">\r
      <span>Left</span>\r
      <Divider orientation="vertical" />\r
      <span>Right</span>\r
    </div>
}`,...i.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: () => <div className="flex items-center gap-4 bg-slate-900 px-6 py-3 rounded">\r
      <span className="text-white font-bold">Logo</span>\r
      <Divider orientation="vertical" className="bg-white/20" />\r
      <nav className="flex gap-4">\r
        <a href="/" className="text-white/70 text-sm hover:text-white">\r
          Home\r
        </a>\r
        <a href="/" className="text-white/70 text-sm hover:text-white">\r
          About\r
        </a>\r
      </nav>\r
    </div>
}`,...t.parameters?.docs?.source}}};const d=["Horizontal","Vertical","InNavbar"];export{r as Horizontal,t as InNavbar,i as Vertical,d as __namedExportsOrder,c as default};
