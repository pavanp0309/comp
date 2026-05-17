import{j as e}from"./jsx-runtime-u17CrQMm.js";import{r as y,R as x}from"./iframe-C8Le9Kzu.js";import{$ as N}from"./Label-Cew2AAmf.js";import{$ as j,a as M}from"./RadioGroup-CE0XSRNm.js";import{S as F,M as g,F as w,a as A,b as T,c as $,L as E,T as z,d as D}from"./thumbs-up-BQU-201G.js";import"./preload-helper-PPVm8Dsz.js";import"./utils-RYKozMHl.js";import"./clsx-B-dksMZM.js";import"./Hidden-CH1P8Vzi.js";import"./FieldError-D2t4E4F5.js";import"./Text-DbIon1dC.js";import"./useFocus-BiT5Gox3.js";import"./Form-BK7Q-Ldl.js";import"./useFormValidation-CQ4EFbV7.js";import"./useFocusRing-D5p0vdZR.js";import"./SelectionIndicator-CfWI0rf_.js";import"./index-p1uNkf2V.js";import"./index-ChX4Befs.js";import"./useControlledState-Dbpl-Qec.js";import"./FocusScope-DdfXvHxi.js";import"./useField-lsrg1V-K.js";import"./useLabel-CXpwvGqb.js";import"./useLabels-DgcQG9o5.js";import"./context-m5dWz-6A.js";import"./useFormReset-BNEqiOfL.js";import"./usePress-DiUNUHDM.js";import"./useFocusable-D5gnXe4-.js";import"./VisuallyHidden-CcON31UI.js";import"./createLucideIcon-DAqQKCFp.js";const G=a=>a<=1?"text-rating-1":a<=2?"text-rating-2":a<=3?"text-rating-3":a<=4?"text-rating-4":"text-rating-5";function u({label:a,value:r,onChange:s,icons:R,descriptions:f,maxValue:v=5,...S}){const[V,b]=y.useState(null),k=V??r??0,C=R||Array(v).fill(e.jsx(F,{}));return e.jsxs(j,{...S,value:r?.toString(),onChange:n=>s?.(Number(n)),className:"flex flex-col gap-4 p-4",onMouseLeave:()=>b(null),children:[a&&e.jsx(N,{className:"text-sm font-semibold text-soft",children:a}),e.jsx("div",{className:"flex gap-6",children:C.slice(0,v).map((n,d)=>{const t=d+1,p=k>=t,h=G(t);return e.jsxs(M,{value:t.toString(),onMouseEnter:()=>b(t),"aria-label":`Rate ${t} stars`,className:"group outline-none cursor-pointer flex flex-col items-center gap-2 focus-visible:ring-2 ring-info-400 rounded-lg p-1 transition-all",children:[e.jsx("div",{className:`
                  transition-all duration-300 
                  ${p?`${h} scale-110`:"text-dim scale-100"}
                `,children:x.isValidElement(n)?x.cloneElement(n,{size:32,strokeWidth:1.5,fill:p?"currentColor":"none",fillOpacity:.15}):n}),f?.[d]&&e.jsx("span",{className:`
                  text-[10px] font-bold uppercase tracking-wider transition-colors
                  ${p?h:"text-subtle"}
                `,children:f[d]})]},t)})})]})}u.__docgenInfo={description:"",methods:[],displayName:"Rating",props:{label:{required:!1,tsType:{name:"string"},description:""},value:{required:!1,tsType:{name:"number"},description:""},onChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(value: number) => void",signature:{arguments:[{type:{name:"number"},name:"value"}],return:{name:"void"}}},description:""},icons:{required:!1,tsType:{name:"Array",elements:[{name:"ReactNode"}],raw:"ReactNode[]"},description:""},descriptions:{required:!1,tsType:{name:"Array",elements:[{name:"string"}],raw:"string[]"},description:""},maxValue:{required:!1,tsType:{name:"number"},description:"",defaultValue:{value:"5",computed:!1}}},composes:["Omit"]};const pe={title:"Sliders And Pickers/Rating",component:u,render:a=>{const[r,s]=y.useState(a.value??0);return e.jsx(u,{...a,value:r,onChange:s})}},o={args:{label:"Standard Rating",maxValue:5},parameters:{docs:{source:{code:`import { useState } from 'react';
import { Rating } from '@d4ai/x1compoenents/sliders-pickers';

export function RatingExample() {
  const [value, setValue] = useState(0);

  return (
    <Rating
      label="Standard Rating"
      maxValue={5}
      value={value}
      onChange={setValue}
    />
  );
}`}}}},i={args:{label:"Standard Rating",maxValue:5,descriptions:["Poor","Fair","Good","Great","Excellent"]}},l={args:{label:"How are you feeling?",maxValue:5,icons:[e.jsx(w,{},"frown"),e.jsx(A,{},"meh"),e.jsx(T,{},"smile"),e.jsx($,{},"plus"),e.jsx(E,{},"laugh")],descriptions:["Terrible","Bad","Okay","Good","Amazing"]}},c={args:{label:"Rank Achieved",maxValue:3,descriptions:["Bronze","Silver","Gold"],icons:[e.jsx(g,{className:"text-[#CD7F32]"},"bronze"),e.jsx(g,{className:"text-[#C0C0C0]"},"silver"),e.jsx(g,{className:"text-[#FFD700]"},"gold")]},render:a=>{const[r,s]=x.useState(0);return e.jsx(u,{...a,value:r,onChange:s})},parameters:{docs:{source:{code:`import { useState } from 'react';
import { Medal } from 'lucide-react';
import { Rating } from '@d4ai/x1compoenents/sliders-pickers';

export function AchievementRatingExample() {
  const [value, setValue] = useState<number | undefined>(0);

  return (
    <Rating
      label="Rank Achieved"
      maxValue={3}
      value={value}
      onChange={setValue}
      descriptions={['Bronze', 'Silver', 'Gold']}
      icons={[
        <Medal key="bronze" className="text-[#CD7F32]" />,
        <Medal key="silver" className="text-[#C0C0C0]" />,
        <Medal key="gold" className="text-[#FFD700]" />,
      ]}
    />
  );
}`}}}},m={args:{label:"Would you recommend us?",maxValue:2,icons:[e.jsx(z,{},"down"),e.jsx(D,{},"up")],descriptions:["No!","Yes!"]}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Standard Rating',
    maxValue: 5
  },
  parameters: {
    docs: {
      source: {
        code: \`import { useState } from 'react';
import { Rating } from '@d4ai/x1compoenents/sliders-pickers';

export function RatingExample() {
  const [value, setValue] = useState(0);

  return (
    <Rating
      label="Standard Rating"
      maxValue={5}
      value={value}
      onChange={setValue}
    />
  );
}\`
      }
    }
  }
}`,...o.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Standard Rating',
    maxValue: 5,
    descriptions: ['Poor', 'Fair', 'Good', 'Great', 'Excellent']
  }
}`,...i.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'How are you feeling?',
    maxValue: 5,
    icons: [<Frown key="frown" />, <Meh key="meh" />, <Smile key="smile" />, <SmilePlus key="plus" />, <Laugh key="laugh" />],
    descriptions: ['Terrible', 'Bad', 'Okay', 'Good', 'Amazing']
  }
}`,...l.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Rank Achieved',
    maxValue: 3,
    descriptions: ['Bronze', 'Silver', 'Gold'],
    icons: [<Medal key="bronze" className="text-[#CD7F32]" />, <Medal key="silver" className="text-[#C0C0C0]" />, <Medal key="gold" className="text-[#FFD700]" />]
  },
  render: args => {
    const [val, setVal] = React.useState<number | undefined>(0);
    return <Rating {...args} value={val} onChange={setVal} />;
  },
  parameters: {
    docs: {
      source: {
        code: \`import { useState } from 'react';
import { Medal } from 'lucide-react';
import { Rating } from '@d4ai/x1compoenents/sliders-pickers';

export function AchievementRatingExample() {
  const [value, setValue] = useState<number | undefined>(0);

  return (
    <Rating
      label="Rank Achieved"
      maxValue={3}
      value={value}
      onChange={setValue}
      descriptions={['Bronze', 'Silver', 'Gold']}
      icons={[
        <Medal key="bronze" className="text-[#CD7F32]" />,
        <Medal key="silver" className="text-[#C0C0C0]" />,
        <Medal key="gold" className="text-[#FFD700]" />,
      ]}
    />
  );
}\`
      }
    }
  }
}`,...c.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Would you recommend us?',
    maxValue: 2,
    icons: [<ThumbsDown key="down" />, <ThumbsUp key="up" />],
    descriptions: ['No!', 'Yes!']
  }
}`,...m.parameters?.docs?.source}}};const ge=["Overview","WithLabels","MoodRating","Achievement","Thumbs"];export{c as Achievement,l as MoodRating,o as Overview,m as Thumbs,i as WithLabels,ge as __namedExportsOrder,pe as default};
