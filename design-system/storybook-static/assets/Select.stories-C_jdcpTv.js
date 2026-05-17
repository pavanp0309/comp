import{S as a}from"./Select-ByOyMeY8.js";import"./jsx-runtime-u17CrQMm.js";import"./Button-C0IOv5rp.js";import"./utils-RYKozMHl.js";import"./iframe-C8Le9Kzu.js";import"./preload-helper-PPVm8Dsz.js";import"./clsx-B-dksMZM.js";import"./LiveAnnouncer-Cy654hVN.js";import"./Hidden-CH1P8Vzi.js";import"./useFocus-BiT5Gox3.js";import"./usePress-DiUNUHDM.js";import"./useFocusRing-D5p0vdZR.js";import"./index-p1uNkf2V.js";import"./index-ChX4Befs.js";import"./useFocusable-D5gnXe4-.js";import"./FieldError-D2t4E4F5.js";import"./Text-DbIon1dC.js";import"./ListBox-D1IIupcJ.js";import"./Collection-BmTjrHl3.js";import"./index-LHJ7jyqM.js";import"./DragAndDrop-QGm1HNdI.js";import"./useCollator-S1Td_-Dq.js";import"./scrollIntoView-v1koilcZ.js";import"./context-m5dWz-6A.js";import"./Separator-CIUBUYd7.js";import"./SelectionManager-Dp0k2QDO.js";import"./useEvent-CMMbQKZ3.js";import"./FocusScope-DdfXvHxi.js";import"./useControlledState-Dbpl-Qec.js";import"./RSPContexts-z1I5Bp7u.js";import"./SelectionIndicator-CfWI0rf_.js";import"./inertValue-Cd5bIF6M.js";import"./useLabel-CXpwvGqb.js";import"./useLabels-DgcQG9o5.js";import"./useListState-CQ5YYrNJ.js";import"./Dialog-CVSvU4RY.js";import"./OverlayArrow-R_7qh4wL.js";import"./number-a7HNkVVw.js";import"./useLocalizedStringFormatter-D98AeMeK.js";import"./PortalProvider-CJut8jhi.js";import"./animation-i6jaHpuh.js";import"./ariaHideOutside-DbRBoZ9a.js";import"./VisuallyHidden-CcON31UI.js";import"./Form-BK7Q-Ldl.js";import"./useFormValidation-CQ4EFbV7.js";import"./intlStrings-ZMTSFH_M.js";import"./Label-Cew2AAmf.js";import"./useField-lsrg1V-K.js";import"./useFormReset-BNEqiOfL.js";import"./chevron-down-D6ru2PI8.js";import"./createLucideIcon-DAqQKCFp.js";import"./cn-CEmwZijL.js";const i=`import { Select } from '@d4ai/x1compoenents/form/primitives';

const options = [
  { label: 'Electronics', value: 'electronics' },
  { label: 'Furniture', value: 'furniture' },
  { label: 'Sports', value: 'sports' },
];

export function SelectExample() {
  return (
    <Select
      aria-label="Category select"
      options={options}
      defaultValue="electronics"
      onValueChange={(value) => console.log(value)}
    />
  );
}`,ae={title:"Form/Select",component:a,tags:["autodocs"],parameters:{layout:"centered"},args:{"aria-label":"Category select",options:[{label:"Electronics",value:"electronics"},{label:"Furniture",value:"furniture"},{label:"Sports",value:"sports"}],defaultValue:"electronics",onValueChange:()=>{}}},e={parameters:{docs:{source:{code:i}}}},r={args:{isDisabled:!0}},o={args:{isInvalid:!0,errorMessage:"Please select a valid option."}},t={args:{onValueChange:()=>{}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      source: {
        code: overviewCode
      }
    }
  }
}`,...e.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    isDisabled: true
  }
}`,...r.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    isInvalid: true,
    errorMessage: 'Please select a valid option.'
  }
}`,...o.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    onValueChange: () => {}
  }
}`,...t.parameters?.docs?.source}}};const ie=["Overview","Disabled","InvalidState","SelectionBehavior"];export{r as Disabled,o as InvalidState,e as Overview,t as SelectionBehavior,ie as __namedExportsOrder,ae as default};
