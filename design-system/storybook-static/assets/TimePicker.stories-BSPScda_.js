import{j as e}from"./jsx-runtime-u17CrQMm.js";import{L as P,J as k,K as w,M as S,N as i}from"./DateField-BKyR1PDd.js";import{r as g}from"./iframe-C8Le9Kzu.js";import{$ as V}from"./FieldError-D2t4E4F5.js";import{a as C}from"./Input-CtE_b_FH.js";import{$ as N}from"./Label-Cew2AAmf.js";import{a as $}from"./Text-DbIon1dC.js";import{C as j}from"./clock-CJ5Mbzav.js";import"./utils-RYKozMHl.js";import"./clsx-B-dksMZM.js";import"./Form-BK7Q-Ldl.js";import"./useFormValidation-CQ4EFbV7.js";import"./useFocus-BiT5Gox3.js";import"./useFocusRing-D5p0vdZR.js";import"./usePress-DiUNUHDM.js";import"./index-p1uNkf2V.js";import"./index-ChX4Befs.js";import"./context-m5dWz-6A.js";import"./useLocalizedStringFormatter-D98AeMeK.js";import"./useControlledState-Dbpl-Qec.js";import"./FocusScope-DdfXvHxi.js";import"./scrollIntoView-v1koilcZ.js";import"./useFormReset-BNEqiOfL.js";import"./useField-lsrg1V-K.js";import"./useLabel-CXpwvGqb.js";import"./useLabels-DgcQG9o5.js";import"./useCollator-S1Td_-Dq.js";import"./useEvent-CMMbQKZ3.js";import"./useSpinButton-DEHBoufz.js";import"./LiveAnnouncer-Cy654hVN.js";import"./useFilter-qmXfpnyZ.js";import"./preload-helper-PPVm8Dsz.js";import"./Hidden-CH1P8Vzi.js";import"./createLucideIcon-DAqQKCFp.js";function s({label:r,description:t,errorMessage:o,hourCycle:l,onTimeChange:n,value:f,defaultValue:T,...b}){const v=a=>{if(!n)return;if(!a){n(null);return}const y=a.hour>=12?"PM":"AM";n(a,y)},x=a=>{if(typeof a=="string"&&a.length>0)try{return S(a)}catch{console.error("Invalid time string passed to TimePicker:",a);return}return a||void 0};return e.jsxs(P,{...b,value:x(f),defaultValue:x(T),hourCycle:l,onChange:v,className:`${b.className??""} flex flex-col gap-1 w-full`,children:[r&&e.jsx(M,{children:r}),e.jsxs(C,{className:"flex items-center h-10 border border-subtle-300 dark:border-subtle-700 rounded-md bg-card dark:bg-subtle-900 transition-colors focus-within:ring-2 focus-within:ring-info-500 data-[invalid]:border-error-500 data-[disabled]:bg-dim data-[disabled]:border-input data-[disabled]:cursor-not-allowed dark:data-[disabled]:bg-subtle-800 dark:data-[disabled]:border-subtle-800",children:[e.jsx(k,{className:"flex-1 px-3 py-2 text-sm font-sans bg-transparent border-none outline-none flex items-baseline gap-0.5",children:a=>e.jsx(w,{segment:a,className:`px-0.5 rounded-sm outline-0 transition-colors ${a.type==="dayPeriod"?"font-semibold text-subtle-500 dark:text-subtle-400 uppercase ml-1":"text-subtle-800 dark:text-subtle-200"} data-[focused]:bg-info-600 data-[focused]:text-card`})}),e.jsx("div",{className:"flex items-center justify-center pr-3 text-subtle-400 pointer-events-none",children:e.jsx(j,{className:"w-4 h-4"})})]}),t&&e.jsx(E,{children:t}),o&&e.jsx(A,{children:o})]})}function M(r){return e.jsx(N,{...r,className:"font-sans text-sm text-subtle-600 dark:text-subtle-300 font-medium cursor-default w-fit"})}function E(r){return e.jsx($,{...r,slot:"description",className:"text-xs text-subtle-500 dark:text-subtle-400"})}function A(r){return e.jsx(V,{...r,className:"text-xs text-error-600 font-medium"})}s.__docgenInfo={description:"",methods:[],displayName:"TimePicker",props:{label:{required:!1,tsType:{name:"string"},description:""},description:{required:!1,tsType:{name:"string"},description:""},errorMessage:{required:!1,tsType:{name:"string"},description:""},hourCycle:{required:!1,tsType:{name:"union",raw:"12 | 24",elements:[{name:"literal",value:"12"},{name:"literal",value:"24"}]},description:""},value:{required:!1,tsType:{name:"union",raw:"T | string | null",elements:[{name:"T"},{name:"string"},{name:"null"}]},description:""},defaultValue:{required:!1,tsType:{name:"union",raw:"T | string | null",elements:[{name:"T"},{name:"string"},{name:"null"}]},description:""},onTimeChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(value: T | null, amPm?: 'AM' | 'PM') => void",signature:{arguments:[{type:{name:"union",raw:"T | null",elements:[{name:"T"},{name:"null"}]},name:"value"},{type:{name:"union",raw:"'AM' | 'PM'",elements:[{name:"literal",value:"'AM'"},{name:"literal",value:"'PM'"}]},name:"amPm"}],return:{name:"void"}}},description:""}},composes:["Omit"]};const fe={title:"Date Time/Time Picker",component:s,argTypes:{onTimeChange:{action:"time changed"}}},m={args:{label:"Standard Time Picker",description:"Select a time (12h format).",hourCycle:12,value:new i(9,0)},render:r=>{const[t,o]=g.useState(r.value),[l,n]=g.useState("AM");return e.jsxs("div",{className:"w-[350px]",children:[e.jsx(s,{...r,value:t,onTimeChange:(f,T)=>{o(f),n(T)}}),e.jsx("div",{className:"mt-4 p-3 bg-gray-50 rounded border border-dashed border-gray-300",children:e.jsxs("code",{className:"text-sm text-blue-600",children:["Selected: ",t?.toString()??"null"," ",e.jsxs("span",{className:"font-bold",children:["(",l,")"]})]})})]})},parameters:{docs:{source:{code:`import { useState } from 'react';
import { Time } from '@internationalized/date';
import type { TimeValue } from 'react-aria-components';
import { TimePicker } from '@d4ai/x1compoenents/date-time';

export function TimePickerExample() {
  const [value, setValue] = useState<TimeValue | null>(new Time(9, 0));
  const [amPm, setAmPm] = useState<string | undefined>('AM');

  return (
    <div className="w-[350px]">
      <TimePicker
        label="Standard Time Picker"
        description="Select a time (12h format)."
        hourCycle={12}
        value={value}
        onTimeChange={(val, period) => {
          setValue(val);
          setAmPm(period);
        }}
      />
      <p>Selected: {value?.toString()} ({amPm})</p>
    </div>
  );
}`}}}},c={args:{label:"Military Time Picker",description:"Select a time using the 24-hour clock.",hourCycle:24,value:new i(14,30)},render:r=>{const[t,o]=g.useState(r.value);return e.jsxs("div",{className:"w-[350px]",children:[e.jsx(s,{...r,value:t,onTimeChange:l=>o(l)}),e.jsxs("div",{className:"mt-2 text-xs text-gray-500 font-mono",children:["Raw Value: ",t?.toString()]})]})},parameters:{docs:{source:{code:`import { useState } from 'react';
import { Time } from '@internationalized/date';
import type { TimeValue } from 'react-aria-components';
import { TimePicker } from '@d4ai/x1compoenents/date-time';

export function TwentyFourHourTimePickerExample() {
  const [value, setValue] = useState<TimeValue | null>(new Time(14, 30));

  return (
    <TimePicker
      label="Military Time Picker"
      description="Select a time using the 24-hour clock."
      hourCycle={24}
      value={value}
      onTimeChange={setValue}
    />
  );
}`}}}},d={args:{label:"Time with Error",errorMessage:"This time slot is no longer available.",hourCycle:12,value:new i(10,0),isInvalid:!0}},u={args:{label:"Disabled Input",isDisabled:!0,hourCycle:12,value:new i(12,0)}},p={args:{hourCycle:12},render:r=>e.jsx("div",{className:"w-[900px]",children:e.jsxs("div",{className:"grid grid-cols-3 gap-6",children:[e.jsx(s,{...r,label:"Start Time",defaultValue:new i(8,0)}),e.jsx(s,{...r,label:"Break Time",defaultValue:new i(12,0)}),e.jsx(s,{...r,label:"End Time",defaultValue:new i(17,0)})]})}),parameters:{docs:{source:{code:`import { Time } from '@internationalized/date';
import { TimePicker } from '@d4ai/x1compoenents/date-time';

export function ScheduleTimePickersExample() {
  return (
    <div className="grid grid-cols-3 gap-6">
      <TimePicker label="Start Time" hourCycle={12} defaultValue={new Time(8, 0)} />
      <TimePicker label="Break Time" hourCycle={12} defaultValue={new Time(12, 0)} />
      <TimePicker label="End Time" hourCycle={12} defaultValue={new Time(17, 0)} />
    </div>
  );
}`}}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Standard Time Picker',
    description: 'Select a time (12h format).',
    hourCycle: 12,
    value: new Time(9, 0)
  },
  render: args => {
    const [value, setValue] = useState<TimeValue | null>(args.value as TimeValue);
    const [amPm, setAmPm] = useState<string | undefined>('AM');
    return <div className="w-[350px]">\r
        <TimePicker {...args} value={value} onTimeChange={(val, period) => {
        setValue(val);
        setAmPm(period);
      }} />\r
        <div className="mt-4 p-3 bg-gray-50 rounded border border-dashed border-gray-300">\r
          <code className="text-sm text-blue-600">\r
            Selected: {value?.toString() ?? 'null'} <span className="font-bold">({amPm})</span>\r
          </code>\r
        </div>\r
      </div>;
  },
  parameters: {
    docs: {
      source: {
        code: \`import { useState } from 'react';
import { Time } from '@internationalized/date';
import type { TimeValue } from 'react-aria-components';
import { TimePicker } from '@d4ai/x1compoenents/date-time';

export function TimePickerExample() {
  const [value, setValue] = useState<TimeValue | null>(new Time(9, 0));
  const [amPm, setAmPm] = useState<string | undefined>('AM');

  return (
    <div className="w-[350px]">
      <TimePicker
        label="Standard Time Picker"
        description="Select a time (12h format)."
        hourCycle={12}
        value={value}
        onTimeChange={(val, period) => {
          setValue(val);
          setAmPm(period);
        }}
      />
      <p>Selected: {value?.toString()} ({amPm})</p>
    </div>
  );
}\`
      }
    }
  }
}`,...m.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Military Time Picker',
    description: 'Select a time using the 24-hour clock.',
    hourCycle: 24,
    value: new Time(14, 30)
  },
  render: args => {
    const [value, setValue] = useState<TimeValue | null>(args.value as TimeValue);
    return <div className="w-[350px]">\r
        <TimePicker {...args} value={value} onTimeChange={val => setValue(val)} />\r
        <div className="mt-2 text-xs text-gray-500 font-mono">Raw Value: {value?.toString()}</div>\r
      </div>;
  },
  parameters: {
    docs: {
      source: {
        code: \`import { useState } from 'react';
import { Time } from '@internationalized/date';
import type { TimeValue } from 'react-aria-components';
import { TimePicker } from '@d4ai/x1compoenents/date-time';

export function TwentyFourHourTimePickerExample() {
  const [value, setValue] = useState<TimeValue | null>(new Time(14, 30));

  return (
    <TimePicker
      label="Military Time Picker"
      description="Select a time using the 24-hour clock."
      hourCycle={24}
      value={value}
      onTimeChange={setValue}
    />
  );
}\`
      }
    }
  }
}`,...c.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Time with Error',
    errorMessage: 'This time slot is no longer available.',
    hourCycle: 12,
    value: new Time(10, 0),
    isInvalid: true
  }
}`,...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Disabled Input',
    isDisabled: true,
    hourCycle: 12,
    value: new Time(12, 0)
  }
}`,...u.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    hourCycle: 12
  },
  render: args => {
    return <div className="w-[900px]">\r
        <div className="grid grid-cols-3 gap-6">\r
          <TimePicker {...args} label="Start Time" defaultValue={new Time(8, 0)} />\r
          <TimePicker {...args} label="Break Time" defaultValue={new Time(12, 0)} />\r
          <TimePicker {...args} label="End Time" defaultValue={new Time(17, 0)} />\r
        </div>\r
      </div>;
  },
  parameters: {
    docs: {
      source: {
        code: \`import { Time } from '@internationalized/date';
import { TimePicker } from '@d4ai/x1compoenents/date-time';

export function ScheduleTimePickersExample() {
  return (
    <div className="grid grid-cols-3 gap-6">
      <TimePicker label="Start Time" hourCycle={12} defaultValue={new Time(8, 0)} />
      <TimePicker label="Break Time" hourCycle={12} defaultValue={new Time(12, 0)} />
      <TimePicker label="End Time" hourCycle={12} defaultValue={new Time(17, 0)} />
    </div>
  );
}\`
      }
    }
  }
}`,...p.parameters?.docs?.source}}};const Te=["Overview","TwentyFourHour","WithErrorMessage","DisabledPicker","GridContextLayout"];export{u as DisabledPicker,p as GridContextLayout,m as Overview,c as TwentyFourHour,d as WithErrorMessage,Te as __namedExportsOrder,fe as default};
