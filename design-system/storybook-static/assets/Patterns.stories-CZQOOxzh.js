import{j as e}from"./jsx-runtime-u17CrQMm.js";import{C as d}from"./Container-DVUQ7dlL.js";import{H as l,V as r}from"./Stack-QVmERWRT.js";import{S as c}from"./Spacer-gGPBizxw.js";import{G as i,C as o}from"./Grid-De2NpInH.js";import{D as n}from"./Divider-QNAH_XEO.js";import"./clsx-B-dksMZM.js";import"./classMaps-5LtDcwe_.js";const w={title:"Layout/Patterns",tags:["autodocs"],parameters:{layout:"fullscreen",docs:{description:{component:"Real-world composition patterns using Container, Grid, Col, Stack, HStack, VStack, Spacer, and Divider together."}}}},s=({label:t,height:a="h-full",color:x="bg-slate-100",textColor:u="text-slate-500"})=>e.jsx("div",{className:`${x} ${u} ${a} flex items-center justify-center rounded text-sm font-medium border border-slate-200 p-4`,children:t}),p={name:"Page Shell",parameters:{docs:{description:{story:"Complete page skeleton: sticky header, responsive content + sidebar grid, footer. Uses `Container`, `HStack`, `Spacer`, `Grid`, `Col`, `Divider`, and `VStack`."}}},render:()=>e.jsxs(r,{className:"min-h-screen bg-white",children:[e.jsx("header",{className:"sticky top-0 z-10 border-b border-slate-200 bg-white/95 backdrop-blur-sm",children:e.jsx(d,{size:"xl",px:6,children:e.jsxs(l,{align:"center",gap:6,className:"h-14",children:[e.jsx("span",{className:"font-bold text-slate-900 text-lg",children:"Brand"}),e.jsx(n,{orientation:"vertical",className:"bg-slate-200"}),e.jsxs(l,{gap:5,align:"center",children:[e.jsx("a",{href:"/",className:"text-sm text-slate-600 hover:text-slate-900",children:"Product"}),e.jsx("a",{href:"/",className:"text-sm text-slate-600 hover:text-slate-900",children:"Pricing"}),e.jsx("a",{href:"/",className:"text-sm text-slate-600 hover:text-slate-900",children:"Docs"})]}),e.jsx(c,{}),e.jsxs(l,{gap:3,align:"center",children:[e.jsx("button",{type:"button",className:"text-sm text-slate-600 hover:text-slate-900 px-3 py-1.5",children:"Sign in"}),e.jsx("button",{type:"button",className:"text-sm bg-slate-900 text-white px-4 py-1.5 rounded-md hover:bg-slate-700",children:"Get started"})]})]})})}),e.jsx(d,{size:"xl",px:6,py:8,as:"main",children:e.jsxs(i,{cols:{base:1,lg:12},colGap:8,rowGap:6,children:[e.jsx(o,{span:{base:1,lg:8},as:"article",children:e.jsxs(r,{gap:6,children:[e.jsx(s,{label:"Hero / Page title",height:"h-40",color:"bg-blue-50",textColor:"text-blue-600"}),e.jsx(s,{label:"Content block",height:"h-32"}),e.jsxs(i,{cols:2,gutter:4,children:[e.jsx(o,{span:1,children:e.jsx(s,{label:"Card A",height:"h-28",color:"bg-purple-50",textColor:"text-purple-600"})}),e.jsx(o,{span:1,children:e.jsx(s,{label:"Card B",height:"h-28",color:"bg-purple-50",textColor:"text-purple-600"})})]}),e.jsx(s,{label:"More content",height:"h-24"})]})}),e.jsx(o,{span:{base:1,lg:4},as:"aside",children:e.jsxs(r,{gap:4,children:[e.jsx(s,{label:"Sidebar widget",height:"h-36",color:"bg-amber-50",textColor:"text-amber-700"}),e.jsx(n,{}),e.jsx(s,{label:"Related links",height:"h-28",color:"bg-amber-50",textColor:"text-amber-700"})]})})]})}),e.jsx(c,{}),e.jsx("footer",{className:"border-t border-slate-200 bg-slate-50",children:e.jsx(d,{size:"xl",px:6,py:6,children:e.jsxs(l,{align:"center",children:[e.jsx("span",{className:"text-sm text-slate-500",children:"© 2026 Brand Inc."}),e.jsx(c,{}),e.jsxs(l,{gap:4,children:[e.jsx("a",{href:"/",className:"text-sm text-slate-400 hover:text-slate-600",children:"Privacy"}),e.jsx("a",{href:"/",className:"text-sm text-slate-400 hover:text-slate-600",children:"Terms"}),e.jsx("a",{href:"/",className:"text-sm text-slate-400 hover:text-slate-600",children:"Contact"})]})]})})})]})},m={name:"Dashboard Layout",parameters:{docs:{description:{story:"Fixed sidebar + scrollable main area. Uses `HStack` for the outer shell and `VStack` for each column."}}},render:()=>e.jsxs(l,{className:"h-[540px] bg-slate-100 rounded overflow-hidden",children:[e.jsxs(r,{gap:1,className:"w-56 shrink-0 bg-slate-900 p-4 h-full",children:[e.jsx("span",{className:"font-bold text-white text-base mb-4",children:"Dashboard"}),["Overview","Analytics","Reports","Users","Settings"].map(t=>e.jsx("button",{type:"button",className:"text-left text-sm text-slate-400 hover:text-white hover:bg-slate-800 px-3 py-2 rounded w-full",children:t},t)),e.jsx(c,{}),e.jsx(n,{className:"bg-slate-700"}),e.jsx("button",{type:"button",className:"text-left text-sm text-slate-500 hover:text-white px-3 py-2 rounded w-full",children:"Sign out"})]}),e.jsxs(r,{gap:6,className:"flex-1 p-6 overflow-y-auto bg-white",children:[e.jsxs(l,{align:"center",children:[e.jsx("h1",{className:"text-xl font-bold text-slate-900",children:"Overview"}),e.jsx(c,{}),e.jsx("button",{type:"button",className:"text-sm bg-slate-900 text-white px-4 py-2 rounded-md",children:"Export"})]}),e.jsx(i,{cols:{base:1,sm:2,lg:4},gutter:4,children:["Revenue","Users","Conversion","Avg. Order"].map((t,a)=>e.jsx(o,{span:1,children:e.jsx(s,{label:t,height:"h-24",color:["bg-blue-50","bg-purple-50","bg-green-50","bg-amber-50"][a],textColor:["text-blue-600","text-purple-600","text-green-600","text-amber-600"][a]})},t))}),e.jsxs(i,{cols:{base:1,lg:3},gutter:4,children:[e.jsx(o,{span:{base:1,lg:2},children:e.jsx(s,{label:"Chart",height:"h-48"})}),e.jsx(o,{span:{base:1,lg:1},children:e.jsx(s,{label:"Recent Activity",height:"h-48",color:"bg-slate-50"})})]})]})]})},h={name:"Settings Page",parameters:{docs:{description:{story:"Two-column settings layout: nav list left, form content right. Uses `Divider` as a visual separator between sections."}}},render:()=>e.jsxs(d,{size:"lg",px:6,py:8,children:[e.jsxs(r,{gap:2,className:"mb-6",children:[e.jsx("h1",{className:"text-2xl font-bold text-slate-900",children:"Settings"}),e.jsx("p",{className:"text-sm text-slate-500",children:"Manage your account preferences."})]}),e.jsx(n,{className:"mb-6"}),e.jsxs(i,{cols:{base:1,md:4},gutter:8,children:[e.jsx(o,{span:{base:1,md:1},children:e.jsx(r,{gap:1,children:["Profile","Security","Notifications","Billing","Integrations"].map((t,a)=>e.jsx("button",{type:"button",className:`text-left text-sm px-3 py-2 rounded w-full ${a===0?"bg-slate-100 text-slate-900 font-medium":"text-slate-500 hover:text-slate-900 hover:bg-slate-50"}`,children:t},t))})}),e.jsx(o,{span:{base:1,md:3},children:e.jsxs(r,{gap:6,children:[e.jsx(s,{label:"Profile fields",height:"h-40",color:"bg-slate-50"}),e.jsx(n,{}),e.jsx(s,{label:"Danger zone",height:"h-24",color:"bg-red-50",textColor:"text-red-500"}),e.jsxs(l,{justify:"end",gap:3,children:[e.jsx("button",{type:"button",className:"text-sm px-4 py-2 border border-slate-200 rounded hover:bg-slate-50",children:"Cancel"}),e.jsx("button",{type:"button",className:"text-sm px-4 py-2 bg-slate-900 text-white rounded hover:bg-slate-700",children:"Save changes"})]})]})})]})]})},b={name:"Card Grid",parameters:{docs:{description:{story:"Responsive card grid using `Grid` + `Col`. Cards use `VStack` internally. A `Stack` with `wrap` handles tag badges."}}},render:()=>{const t=[{title:"Getting Started",tags:["Guide","Beginner"],color:"bg-blue-500"},{title:"API Reference",tags:["API","Advanced"],color:"bg-purple-500"},{title:"Component Library",tags:["UI","React"],color:"bg-pink-500"},{title:"Design Tokens",tags:["CSS","Tailwind"],color:"bg-amber-500"},{title:"Form Module",tags:["Forms","Validation"],color:"bg-green-500"},{title:"Data Table",tags:["Table","Sorting"],color:"bg-teal-500"}];return e.jsxs(d,{size:"xl",px:6,py:8,children:[e.jsxs(l,{align:"center",className:"mb-6",children:[e.jsxs(r,{gap:1,children:[e.jsx("h2",{className:"text-xl font-bold text-slate-900",children:"Documentation"}),e.jsx("p",{className:"text-sm text-slate-500",children:"6 articles"})]}),e.jsx(c,{}),e.jsx("button",{type:"button",className:"text-sm px-4 py-2 bg-slate-900 text-white rounded",children:"New article"})]}),e.jsx(i,{cols:{base:1,sm:2,lg:3},gutter:5,children:t.map(a=>e.jsx(o,{span:1,children:e.jsxs(r,{gap:3,className:"border border-slate-200 rounded-lg p-5 h-full hover:shadow-md transition-shadow",children:[e.jsx("div",{className:`w-8 h-8 rounded ${a.color}`}),e.jsxs(r,{gap:1,children:[e.jsx("h3",{className:"font-semibold text-slate-900 text-sm",children:a.title}),e.jsx("p",{className:"text-xs text-slate-500",children:"Lorem ipsum dolor sit amet consectetur."})]}),e.jsx(c,{}),e.jsx(l,{gap:2,wrap:!0,children:a.tags.map(x=>e.jsx("span",{className:"text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full",children:x},x))})]})},a.title))})]})}},g={name:"Primitive Showcase",parameters:{docs:{description:{story:"Every layout primitive on one canvas: Container, Grid, Col, Stack, HStack, VStack, Spacer, Divider."}}},render:()=>e.jsx(d,{size:"xl",px:6,py:8,children:e.jsxs(r,{gap:8,children:[e.jsxs("section",{children:[e.jsx("p",{className:"text-xs font-mono text-slate-400 mb-2",children:"Container + VStack"}),e.jsxs(r,{gap:3,className:"p-4 border rounded bg-slate-50",children:[e.jsx("div",{className:"h-8 bg-blue-200 rounded"}),e.jsx("div",{className:"h-8 bg-blue-200 rounded"}),e.jsx("div",{className:"h-8 bg-blue-200 rounded"})]})]}),e.jsx(n,{}),e.jsxs("section",{children:[e.jsx("p",{className:"text-xs font-mono text-slate-400 mb-2",children:"HStack + Spacer"}),e.jsxs(l,{align:"center",className:"p-4 border rounded bg-slate-50",children:[e.jsx("div",{className:"px-4 py-2 bg-purple-200 rounded text-xs",children:"Start"}),e.jsx(c,{}),e.jsx("div",{className:"px-4 py-2 bg-purple-200 rounded text-xs",children:"End"})]})]}),e.jsx(n,{}),e.jsxs("section",{children:[e.jsx("p",{className:"text-xs font-mono text-slate-400 mb-2",children:"Grid cols=12 + Col spans"}),e.jsx(i,{cols:12,gutter:3,children:[12,8,4,6,6,4,4,4,3,3,3,3].map((t,a)=>e.jsx(o,{span:t,children:e.jsx("div",{className:"bg-pink-200 p-2 rounded text-xs text-center",children:t})},a))})]}),e.jsx(n,{}),e.jsxs("section",{children:[e.jsx("p",{className:"text-xs font-mono text-slate-400 mb-2",children:"Dividers"}),e.jsxs(r,{gap:3,children:[e.jsx(n,{}),e.jsxs(l,{align:"center",className:"h-8",children:[e.jsx("span",{className:"text-xs text-slate-500",children:"Left"}),e.jsx(n,{orientation:"vertical",className:"mx-4"}),e.jsx("span",{className:"text-xs text-slate-500",children:"Right"})]}),e.jsx(n,{})]})]})]})})};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: 'Page Shell',
  parameters: {
    docs: {
      description: {
        story: 'Complete page skeleton: sticky header, responsive content + sidebar grid, footer. Uses \`Container\`, \`HStack\`, \`Spacer\`, \`Grid\`, \`Col\`, \`Divider\`, and \`VStack\`.'
      }
    }
  },
  render: () => <VStack className="min-h-screen bg-white">\r
      {/* Header */}\r
      <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/95 backdrop-blur-sm">\r
        <Container size="xl" px={6}>\r
          <HStack align="center" gap={6} className="h-14">\r
            <span className="font-bold text-slate-900 text-lg">Brand</span>\r
            <Divider orientation="vertical" className="bg-slate-200" />\r
            <HStack gap={5} align="center">\r
              <a href="/" className="text-sm text-slate-600 hover:text-slate-900">\r
                Product\r
              </a>\r
              <a href="/" className="text-sm text-slate-600 hover:text-slate-900">\r
                Pricing\r
              </a>\r
              <a href="/" className="text-sm text-slate-600 hover:text-slate-900">\r
                Docs\r
              </a>\r
            </HStack>\r
            <Spacer />\r
            <HStack gap={3} align="center">\r
              <button type="button" className="text-sm text-slate-600 hover:text-slate-900 px-3 py-1.5">\r
                Sign in\r
              </button>\r
              <button type="button" className="text-sm bg-slate-900 text-white px-4 py-1.5 rounded-md hover:bg-slate-700">\r
                Get started\r
              </button>\r
            </HStack>\r
          </HStack>\r
        </Container>\r
      </header>\r
\r
      {/* Main content */}\r
      <Container size="xl" px={6} py={8} as="main">\r
        <Grid cols={{
        base: 1,
        lg: 12
      }} colGap={8} rowGap={6}>\r
          {/* Primary content — 8 cols */}\r
          <Col span={{
          base: 1,
          lg: 8
        }} as="article">\r
            <VStack gap={6}>\r
              <Placeholder label="Hero / Page title" height="h-40" color="bg-blue-50" textColor="text-blue-600" />\r
              <Placeholder label="Content block" height="h-32" />\r
              <Grid cols={2} gutter={4}>\r
                <Col span={1}>\r
                  <Placeholder label="Card A" height="h-28" color="bg-purple-50" textColor="text-purple-600" />\r
                </Col>\r
                <Col span={1}>\r
                  <Placeholder label="Card B" height="h-28" color="bg-purple-50" textColor="text-purple-600" />\r
                </Col>\r
              </Grid>\r
              <Placeholder label="More content" height="h-24" />\r
            </VStack>\r
          </Col>\r
\r
          {/* Sidebar — 4 cols */}\r
          <Col span={{
          base: 1,
          lg: 4
        }} as="aside">\r
            <VStack gap={4}>\r
              <Placeholder label="Sidebar widget" height="h-36" color="bg-amber-50" textColor="text-amber-700" />\r
              <Divider />\r
              <Placeholder label="Related links" height="h-28" color="bg-amber-50" textColor="text-amber-700" />\r
            </VStack>\r
          </Col>\r
        </Grid>\r
      </Container>\r
\r
      <Spacer />\r
\r
      {/* Footer */}\r
      <footer className="border-t border-slate-200 bg-slate-50">\r
        <Container size="xl" px={6} py={6}>\r
          <HStack align="center">\r
            <span className="text-sm text-slate-500">© 2026 Brand Inc.</span>\r
            <Spacer />\r
            <HStack gap={4}>\r
              <a href="/" className="text-sm text-slate-400 hover:text-slate-600">\r
                Privacy\r
              </a>\r
              <a href="/" className="text-sm text-slate-400 hover:text-slate-600">\r
                Terms\r
              </a>\r
              <a href="/" className="text-sm text-slate-400 hover:text-slate-600">\r
                Contact\r
              </a>\r
            </HStack>\r
          </HStack>\r
        </Container>\r
      </footer>\r
    </VStack>
}`,...p.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: 'Dashboard Layout',
  parameters: {
    docs: {
      description: {
        story: 'Fixed sidebar + scrollable main area. Uses \`HStack\` for the outer shell and \`VStack\` for each column.'
      }
    }
  },
  render: () => <HStack className="h-[540px] bg-slate-100 rounded overflow-hidden">\r
      {/* Sidebar */}\r
      <VStack gap={1} className="w-56 shrink-0 bg-slate-900 p-4 h-full">\r
        <span className="font-bold text-white text-base mb-4">Dashboard</span>\r
        {['Overview', 'Analytics', 'Reports', 'Users', 'Settings'].map(item => <button key={item} type="button" className="text-left text-sm text-slate-400 hover:text-white hover:bg-slate-800 px-3 py-2 rounded w-full">\r
            {item}\r
          </button>)}\r
        <Spacer />\r
        <Divider className="bg-slate-700" />\r
        <button type="button" className="text-left text-sm text-slate-500 hover:text-white px-3 py-2 rounded w-full">\r
          Sign out\r
        </button>\r
      </VStack>\r
\r
      {/* Main */}\r
      <VStack gap={6} className="flex-1 p-6 overflow-y-auto bg-white">\r
        <HStack align="center">\r
          <h1 className="text-xl font-bold text-slate-900">Overview</h1>\r
          <Spacer />\r
          <button type="button" className="text-sm bg-slate-900 text-white px-4 py-2 rounded-md">\r
            Export\r
          </button>\r
        </HStack>\r
\r
        <Grid cols={{
        base: 1,
        sm: 2,
        lg: 4
      }} gutter={4}>\r
          {['Revenue', 'Users', 'Conversion', 'Avg. Order'].map((metric, i) => <Col key={metric} span={1}>\r
              <Placeholder label={metric} height="h-24" color={['bg-blue-50', 'bg-purple-50', 'bg-green-50', 'bg-amber-50'][i]} textColor={['text-blue-600', 'text-purple-600', 'text-green-600', 'text-amber-600'][i]} />\r
            </Col>)}\r
        </Grid>\r
\r
        <Grid cols={{
        base: 1,
        lg: 3
      }} gutter={4}>\r
          <Col span={{
          base: 1,
          lg: 2
        }}>\r
            <Placeholder label="Chart" height="h-48" />\r
          </Col>\r
          <Col span={{
          base: 1,
          lg: 1
        }}>\r
            <Placeholder label="Recent Activity" height="h-48" color="bg-slate-50" />\r
          </Col>\r
        </Grid>\r
      </VStack>\r
    </HStack>
}`,...m.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: 'Settings Page',
  parameters: {
    docs: {
      description: {
        story: 'Two-column settings layout: nav list left, form content right. Uses \`Divider\` as a visual separator between sections.'
      }
    }
  },
  render: () => <Container size="lg" px={6} py={8}>\r
      <VStack gap={2} className="mb-6">\r
        <h1 className="text-2xl font-bold text-slate-900">Settings</h1>\r
        <p className="text-sm text-slate-500">Manage your account preferences.</p>\r
      </VStack>\r
\r
      <Divider className="mb-6" />\r
\r
      <Grid cols={{
      base: 1,
      md: 4
    }} gutter={8}>\r
        {/* Nav */}\r
        <Col span={{
        base: 1,
        md: 1
      }}>\r
          <VStack gap={1}>\r
            {['Profile', 'Security', 'Notifications', 'Billing', 'Integrations'].map((item, i) => <button key={item} type="button" className={\`text-left text-sm px-3 py-2 rounded w-full \${i === 0 ? 'bg-slate-100 text-slate-900 font-medium' : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'}\`}>\r
                {item}\r
              </button>)}\r
          </VStack>\r
        </Col>\r
\r
        {/* Content */}\r
        <Col span={{
        base: 1,
        md: 3
      }}>\r
          <VStack gap={6}>\r
            <Placeholder label="Profile fields" height="h-40" color="bg-slate-50" />\r
            <Divider />\r
            <Placeholder label="Danger zone" height="h-24" color="bg-red-50" textColor="text-red-500" />\r
            <HStack justify="end" gap={3}>\r
              <button type="button" className="text-sm px-4 py-2 border border-slate-200 rounded hover:bg-slate-50">\r
                Cancel\r
              </button>\r
              <button type="button" className="text-sm px-4 py-2 bg-slate-900 text-white rounded hover:bg-slate-700">\r
                Save changes\r
              </button>\r
            </HStack>\r
          </VStack>\r
        </Col>\r
      </Grid>\r
    </Container>
}`,...h.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: 'Card Grid',
  parameters: {
    docs: {
      description: {
        story: 'Responsive card grid using \`Grid\` + \`Col\`. Cards use \`VStack\` internally. A \`Stack\` with \`wrap\` handles tag badges.'
      }
    }
  },
  render: () => {
    const cards = [{
      title: 'Getting Started',
      tags: ['Guide', 'Beginner'],
      color: 'bg-blue-500'
    }, {
      title: 'API Reference',
      tags: ['API', 'Advanced'],
      color: 'bg-purple-500'
    }, {
      title: 'Component Library',
      tags: ['UI', 'React'],
      color: 'bg-pink-500'
    }, {
      title: 'Design Tokens',
      tags: ['CSS', 'Tailwind'],
      color: 'bg-amber-500'
    }, {
      title: 'Form Module',
      tags: ['Forms', 'Validation'],
      color: 'bg-green-500'
    }, {
      title: 'Data Table',
      tags: ['Table', 'Sorting'],
      color: 'bg-teal-500'
    }];
    return <Container size="xl" px={6} py={8}>\r
        <HStack align="center" className="mb-6">\r
          <VStack gap={1}>\r
            <h2 className="text-xl font-bold text-slate-900">Documentation</h2>\r
            <p className="text-sm text-slate-500">6 articles</p>\r
          </VStack>\r
          <Spacer />\r
          <button type="button" className="text-sm px-4 py-2 bg-slate-900 text-white rounded">\r
            New article\r
          </button>\r
        </HStack>\r
\r
        <Grid cols={{
        base: 1,
        sm: 2,
        lg: 3
      }} gutter={5}>\r
          {cards.map(card => <Col key={card.title} span={1}>\r
              <VStack gap={3} className="border border-slate-200 rounded-lg p-5 h-full hover:shadow-md transition-shadow">\r
                <div className={\`w-8 h-8 rounded \${card.color}\`} />\r
                <VStack gap={1}>\r
                  <h3 className="font-semibold text-slate-900 text-sm">{card.title}</h3>\r
                  <p className="text-xs text-slate-500">Lorem ipsum dolor sit amet consectetur.</p>\r
                </VStack>\r
                <Spacer />\r
                <HStack gap={2} wrap>\r
                  {card.tags.map(tag => <span key={tag} className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">\r
                      {tag}\r
                    </span>)}\r
                </HStack>\r
              </VStack>\r
            </Col>)}\r
        </Grid>\r
      </Container>;
  }
}`,...b.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: 'Primitive Showcase',
  parameters: {
    docs: {
      description: {
        story: 'Every layout primitive on one canvas: Container, Grid, Col, Stack, HStack, VStack, Spacer, Divider.'
      }
    }
  },
  render: () => <Container size="xl" px={6} py={8}>\r
      <VStack gap={8}>\r
        {/* Container + Stack */}\r
        <section>\r
          <p className="text-xs font-mono text-slate-400 mb-2">Container + VStack</p>\r
          <VStack gap={3} className="p-4 border rounded bg-slate-50">\r
            <div className="h-8 bg-blue-200 rounded" />\r
            <div className="h-8 bg-blue-200 rounded" />\r
            <div className="h-8 bg-blue-200 rounded" />\r
          </VStack>\r
        </section>\r
\r
        <Divider />\r
\r
        {/* HStack + Spacer */}\r
        <section>\r
          <p className="text-xs font-mono text-slate-400 mb-2">HStack + Spacer</p>\r
          <HStack align="center" className="p-4 border rounded bg-slate-50">\r
            <div className="px-4 py-2 bg-purple-200 rounded text-xs">Start</div>\r
            <Spacer />\r
            <div className="px-4 py-2 bg-purple-200 rounded text-xs">End</div>\r
          </HStack>\r
        </section>\r
\r
        <Divider />\r
\r
        {/* Grid + Col */}\r
        <section>\r
          <p className="text-xs font-mono text-slate-400 mb-2">Grid cols=12 + Col spans</p>\r
          <Grid cols={12} gutter={3}>\r
            {[12, 8, 4, 6, 6, 4, 4, 4, 3, 3, 3, 3].map((span, i) =>
          // biome-ignore lint/suspicious/noArrayIndexKey: index is stable for static story data
          <Col key={i} span={span as 1}>\r
                <div className="bg-pink-200 p-2 rounded text-xs text-center">{span}</div>\r
              </Col>)}\r
          </Grid>\r
        </section>\r
\r
        <Divider />\r
\r
        {/* Divider orientations */}\r
        <section>\r
          <p className="text-xs font-mono text-slate-400 mb-2">Dividers</p>\r
          <VStack gap={3}>\r
            <Divider />\r
            <HStack align="center" className="h-8">\r
              <span className="text-xs text-slate-500">Left</span>\r
              <Divider orientation="vertical" className="mx-4" />\r
              <span className="text-xs text-slate-500">Right</span>\r
            </HStack>\r
            <Divider />\r
          </VStack>\r
        </section>\r
      </VStack>\r
    </Container>
}`,...g.parameters?.docs?.source}}};const P=["PageShell","DashboardLayout","SettingsPage","CardGrid","PrimitiveShowcase"];export{b as CardGrid,m as DashboardLayout,p as PageShell,g as PrimitiveShowcase,h as SettingsPage,P as __namedExportsOrder,w as default};
