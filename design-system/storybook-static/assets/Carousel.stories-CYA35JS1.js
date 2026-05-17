import{j as e}from"./jsx-runtime-u17CrQMm.js";import{r as s}from"./iframe-C8Le9Kzu.js";import{$ as C}from"./Button-C0IOv5rp.js";import{$,a as q}from"./ListBox-D1IIupcJ.js";import{C as M}from"./chevron-left-llkBUv2j.js";import{C as A}from"./chevron-right-BHj8igKs.js";import"./preload-helper-PPVm8Dsz.js";import"./utils-RYKozMHl.js";import"./clsx-B-dksMZM.js";import"./LiveAnnouncer-Cy654hVN.js";import"./Hidden-CH1P8Vzi.js";import"./useFocus-BiT5Gox3.js";import"./usePress-DiUNUHDM.js";import"./useFocusRing-D5p0vdZR.js";import"./index-p1uNkf2V.js";import"./index-ChX4Befs.js";import"./useFocusable-D5gnXe4-.js";import"./Collection-BmTjrHl3.js";import"./index-LHJ7jyqM.js";import"./DragAndDrop-QGm1HNdI.js";import"./useCollator-S1Td_-Dq.js";import"./scrollIntoView-v1koilcZ.js";import"./context-m5dWz-6A.js";import"./Separator-CIUBUYd7.js";import"./SelectionManager-Dp0k2QDO.js";import"./useEvent-CMMbQKZ3.js";import"./FocusScope-DdfXvHxi.js";import"./useControlledState-Dbpl-Qec.js";import"./RSPContexts-z1I5Bp7u.js";import"./SelectionIndicator-CfWI0rf_.js";import"./Text-DbIon1dC.js";import"./inertValue-Cd5bIF6M.js";import"./useLabel-CXpwvGqb.js";import"./useLabels-DgcQG9o5.js";import"./useListState-CQ5YYrNJ.js";import"./createLucideIcon-DAqQKCFp.js";function m({images:a,autoPlay:g=!1,interval:h=5e3,contentPosition:w="left",titleColor:N="text-card",descriptionColor:j="text-input",showShadow:P=!0}){const[x,u]=s.useState(0),[b,v]=s.useState(!1),S={left:"text-left items-start",center:"text-center items-center"},y=P?"drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]":"",p=s.useCallback(()=>{u(t=>t===a.length-1?0:t+1)},[a.length]),k=()=>{u(t=>t===0?a.length-1:t-1)},I=t=>{u(t)};return s.useEffect(()=>{if(!g||b)return;const t=setInterval(()=>{p()},h);return()=>clearInterval(t)},[g,b,h,p]),e.jsxs("section",{"aria-label":"Image Gallery Carousel","aria-roledescription":"carousel",className:"relative group w-full",onMouseEnter:()=>v(!0),onMouseLeave:()=>v(!1),children:[e.jsx("div",{className:"overflow-hidden rounded-xl shadow-lg bg-default-100",children:e.jsx($,{"aria-label":"Image Gallery",orientation:"horizontal",style:{transform:`translateX(-${x*100}%)`,display:"flex",transition:"transform 600ms cubic-bezier(0.4, 0, 0.2, 1)"},className:"outline-none",children:a.map(t=>e.jsxs(q,{textValue:t.alt,className:"relative shrink-0 w-full outline-none select-none",children:[e.jsx("img",{src:t.url,alt:t.alt,className:"w-full aspect-video object-cover pointer-events-none"}),(t.title||t.description)&&e.jsxs("div",{className:`
                  absolute inset-x-0 bottom-0
                  p-6 pt-16 text-card flex flex-col justify-end
                  ${S[w]}
                `,children:[t.title&&e.jsx("h3",{className:`
                      text-base md:text-lg font-semibold mb-1 
                      ${N} ${y}
                    `,children:t.title}),t.description&&e.jsx("p",{className:`
                      text-xs md:text-sm max-w-[90%] md:max-w-[75%] leading-snug 
                      ${j} ${y}
                    `,children:t.description})]})]},t.id))})}),e.jsxs("div",{className:"absolute inset-0 flex items-center justify-between px-3 pointer-events-none",children:[e.jsx(C,{onPress:k,"aria-label":"Previous slide",className:"pointer-events-auto p-1.5 bg-default hover:bg-accent text-card hover:text-default backdrop-blur-sm rounded-full transition-all outline-none",children:e.jsx(M,{size:20})}),e.jsx(C,{onPress:p,"aria-label":"Next slide",className:"pointer-events-auto p-1.5 bg-default hover:bg-accent text-card hover:text-default backdrop-blur-sm rounded-full transition-all outline-none",children:e.jsx(A,{size:20})})]}),e.jsx("div",{className:"flex justify-center items-center gap-1.5 mt-3",children:a.map((t,f)=>e.jsx("button",{type:"button","aria-label":`Go to slide ${f+1}`,onClick:()=>I(f),className:`h-1 rounded-full transition-all duration-300 ${x===f?"w-6 bg-info-600":"w-1.5 bg-default-300 hover:bg-default-400"}`},t.id))})]})}m.__docgenInfo={description:"",methods:[],displayName:"Carousel",props:{images:{required:!0,tsType:{name:"Array",elements:[{name:"ImageItem"}],raw:"ImageItem[]"},description:""},autoPlay:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},interval:{required:!1,tsType:{name:"number"},description:"",defaultValue:{value:"5000",computed:!1}},contentPosition:{required:!1,tsType:{name:"union",raw:"'left' | 'center'",elements:[{name:"literal",value:"'left'"},{name:"literal",value:"'center'"}]},description:"",defaultValue:{value:"'left'",computed:!1}},titleColor:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:"'text-card'",computed:!1}},descriptionColor:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:"'text-input'",computed:!1}},showShadow:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"true",computed:!1}}}};const ge={title:"Media/Carousel",component:m},c=[{id:1,url:"https://images.unsplash.com/photo-1506744038136-46273834b3fb",alt:"Yosemite Valley",title:"Yosemite National Park",description:"A beautiful view of the valley with high granite cliffs."},{id:2,url:"https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05",alt:"Foggy Forest",title:"Misty Mountains",description:"Deep green forests covered in a thick morning mist."},{id:3,url:"https://images.unsplash.com/photo-1441974231531-c6227db76b6e",alt:"Sunlight through trees",title:"Golden Hour",description:"Sunbeams filtering through the forest canopy."}],r={args:{images:c,autoPlay:!1},parameters:{docs:{source:{code:`import { Carousel } from '@d4ai/x1compoenents/media';

type CarouselImage = {
  id: string | number;
  url: string;
  alt?: string;
  title?: string;
  description?: string;
};

const images: CarouselImage[] = [
  {
    id: 1,
    url: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb',
    alt: 'Yosemite Valley',
    title: 'Yosemite National Park',
    description: 'A beautiful view of the valley with high granite cliffs.',
  },
  {
    id: 2,
    url: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05',
    alt: 'Foggy Forest',
    title: 'Misty Mountains',
    description: 'Deep green forests covered in a thick morning mist.',
  },
];

export function CarouselExample() {
  return <Carousel images={images} autoPlay={false} />;
}`}}}},o={args:{images:c,autoPlay:!0,interval:1500}},n={args:{images:[{id:"promo-1",url:"https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=1200",alt:"Mountain range at sunrise",title:"Exploring the Swiss Alps",description:"Join us for an exclusive 10-day hiking tour through the heart of the Alps, featuring breathtaking views of the Matterhorn and local alpine culture."},{id:"promo-2",url:"https://images.unsplash.com/photo-1502791451862-7bd8c1df43a7?auto=format&fit=crop&q=80&w=1200",alt:"Coastline view",title:"Coastal Getaways",description:"Discover hidden beaches and pristine blue waters in our latest summer travel guide for 2026."}],autoPlay:!0,interval:2e3}},i={args:{images:[{id:1,url:"https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?auto=format&fit=crop&q=80&w=1200",alt:"Dark moody mountains",title:"Nightfall in the Valley",description:"Testing light text on a dark, complex background with shadows enabled."},{id:"2",url:"https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?auto=format&fit=crop&q=80&w=1200",alt:"Starry night sky",title:"Stellar Observations",description:"The subtle gradient should help the text pop against the star field."}],autoPlay:!0,interval:2e3,titleColor:"text-error",descriptionColor:"text-warning"}},l={decorators:[a=>e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-6 p-4",children:[e.jsxs("div",{className:"flex flex-col gap-2",children:[e.jsx("span",{className:"text-sm font-medium text-default-500",children:"Column 1"}),e.jsx(a,{})]}),e.jsxs("div",{className:"flex flex-col gap-2",children:[e.jsx("span",{className:"text-sm font-medium text-default-500",children:"Column 2"}),e.jsx(a,{})]}),e.jsxs("div",{className:"flex flex-col gap-2",children:[e.jsx("span",{className:"text-sm font-medium text-default-500",children:"Column 3"}),e.jsx(a,{})]})]})],args:{images:c,autoPlay:!1}},d={render:a=>e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-8 p-4",children:[e.jsxs("div",{children:[e.jsx("h4",{className:"mb-2 text-sm font-bold text-default-500 uppercase",children:"Left Aligned"}),e.jsx(m,{...a,contentPosition:"left"})]}),e.jsxs("div",{children:[e.jsx("h4",{className:"mb-2 text-sm font-bold text-default-500 uppercase",children:"Center Aligned"}),e.jsx(m,{...a,contentPosition:"center"})]})]}),args:{images:c}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    images: sampleImages,
    autoPlay: false
  },
  parameters: {
    docs: {
      source: {
        code: \`import { Carousel } from '@d4ai/x1compoenents/media';

type CarouselImage = {
  id: string | number;
  url: string;
  alt?: string;
  title?: string;
  description?: string;
};

const images: CarouselImage[] = [
  {
    id: 1,
    url: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb',
    alt: 'Yosemite Valley',
    title: 'Yosemite National Park',
    description: 'A beautiful view of the valley with high granite cliffs.',
  },
  {
    id: 2,
    url: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05',
    alt: 'Foggy Forest',
    title: 'Misty Mountains',
    description: 'Deep green forests covered in a thick morning mist.',
  },
];

export function CarouselExample() {
  return <Carousel images={images} autoPlay={false} />;
}\`
      }
    }
  }
}`,...r.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    images: sampleImages,
    autoPlay: true,
    interval: 1500
  }
}`,...o.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    images: [{
      id: 'promo-1',
      url: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=1200',
      alt: 'Mountain range at sunrise',
      title: 'Exploring the Swiss Alps',
      description: 'Join us for an exclusive 10-day hiking tour through the heart of the Alps, featuring breathtaking views of the Matterhorn and local alpine culture.'
    }, {
      id: 'promo-2',
      url: 'https://images.unsplash.com/photo-1502791451862-7bd8c1df43a7?auto=format&fit=crop&q=80&w=1200',
      alt: 'Coastline view',
      title: 'Coastal Getaways',
      description: 'Discover hidden beaches and pristine blue waters in our latest summer travel guide for 2026.'
    }],
    autoPlay: true,
    interval: 2000
  }
}`,...n.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    images: [{
      id: 1,
      url: 'https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?auto=format&fit=crop&q=80&w=1200',
      alt: 'Dark moody mountains',
      title: 'Nightfall in the Valley',
      description: 'Testing light text on a dark, complex background with shadows enabled.'
    }, {
      id: '2',
      url: 'https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?auto=format&fit=crop&q=80&w=1200',
      alt: 'Starry night sky',
      title: 'Stellar Observations',
      description: 'The subtle gradient should help the text pop against the star field.'
    }],
    autoPlay: true,
    interval: 2000,
    titleColor: 'text-error',
    descriptionColor: 'text-warning'
  }
}`,...i.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  decorators: [Story => <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-4">\r
        <div className="flex flex-col gap-2">\r
          <span className="text-sm font-medium text-default-500">Column 1</span>\r
          <Story />\r
        </div>\r
        <div className="flex flex-col gap-2">\r
          <span className="text-sm font-medium text-default-500">Column 2</span>\r
          <Story />\r
        </div>\r
        <div className="flex flex-col gap-2">\r
          <span className="text-sm font-medium text-default-500">Column 3</span>\r
          <Story />\r
        </div>\r
      </div>],
  args: {
    images: sampleImages,
    autoPlay: false
  }
}`,...l.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: args => <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-4">\r
      <div>\r
        <h4 className="mb-2 text-sm font-bold text-default-500 uppercase">Left Aligned</h4>\r
        <Carousel {...args} contentPosition="left" />\r
      </div>\r
      <div>\r
        <h4 className="mb-2 text-sm font-bold text-default-500 uppercase">Center Aligned</h4>\r
        <Carousel {...args} contentPosition="center" />\r
      </div>\r
    </div>,
  args: {
    images: sampleImages
  }
}`,...d.parameters?.docs?.source}}};const he=["Default","AutoPlaying","DetailedContent","CustomStylesContent","GridThreeColumns","MixedLayoutGrid"];export{o as AutoPlaying,i as CustomStylesContent,r as Default,n as DetailedContent,l as GridThreeColumns,d as MixedLayoutGrid,he as __namedExportsOrder,ge as default};
