import{D as i}from"./DualList-wyqfewaH.js";import"./jsx-runtime-u17CrQMm.js";import"./iframe-C8Le9Kzu.js";import"./preload-helper-PPVm8Dsz.js";import"./Button-C0IOv5rp.js";import"./utils-RYKozMHl.js";import"./clsx-B-dksMZM.js";import"./LiveAnnouncer-Cy654hVN.js";import"./Hidden-CH1P8Vzi.js";import"./useFocus-BiT5Gox3.js";import"./usePress-DiUNUHDM.js";import"./useFocusRing-D5p0vdZR.js";import"./index-p1uNkf2V.js";import"./index-ChX4Befs.js";import"./useFocusable-D5gnXe4-.js";import"./Input-CtE_b_FH.js";import"./ListBox-D1IIupcJ.js";import"./Collection-BmTjrHl3.js";import"./index-LHJ7jyqM.js";import"./DragAndDrop-QGm1HNdI.js";import"./useCollator-S1Td_-Dq.js";import"./scrollIntoView-v1koilcZ.js";import"./context-m5dWz-6A.js";import"./Separator-CIUBUYd7.js";import"./SelectionManager-Dp0k2QDO.js";import"./useEvent-CMMbQKZ3.js";import"./FocusScope-DdfXvHxi.js";import"./useControlledState-Dbpl-Qec.js";import"./RSPContexts-z1I5Bp7u.js";import"./SelectionIndicator-CfWI0rf_.js";import"./Text-DbIon1dC.js";import"./inertValue-Cd5bIF6M.js";import"./useLabel-CXpwvGqb.js";import"./useLabels-DgcQG9o5.js";import"./useListState-CQ5YYrNJ.js";import"./SearchField-gUR_kmIB.js";import"./FieldError-D2t4E4F5.js";import"./Form-BK7Q-Ldl.js";import"./useFormValidation-CQ4EFbV7.js";import"./Label-Cew2AAmf.js";import"./useLocalizedStringFormatter-D98AeMeK.js";import"./useTextField-BO_RI9l3.js";import"./useFormReset-BNEqiOfL.js";import"./useField-lsrg1V-K.js";import"./useDragAndDrop-ixo0gazZ.js";import"./ariaHideOutside-DbRBoZ9a.js";import"./useFilter-qmXfpnyZ.js";import"./arrow-up-DxoOTM2U.js";import"./createLucideIcon-DAqQKCFp.js";import"./search-BxeUNYb7.js";import"./x-XDQ8Xc9y.js";import"./cn-CEmwZijL.js";const n=[{id:"engineering",label:"Engineering"},{id:"design",label:"Design"},{id:"product",label:"Product"},{id:"marketing",label:"Marketing"},{id:"sales",label:"Sales"},{id:"finance",label:"Finance"},{id:"legal",label:"Legal"},{id:"operations",label:"Operations"}],l=`import { useState } from 'react';
import { DualList, type DualListItem, type DualListProps } from '@d4ai/x1compoenents/form';

const departments: DualListItem[] = [
  { id: 'engineering', label: 'Engineering' },
  { id: 'design', label: 'Design' },
  { id: 'product', label: 'Product' },
  { id: 'marketing', label: 'Marketing' },
  { id: 'sales', label: 'Sales' },
  { id: 'finance', label: 'Finance' },
  { id: 'legal', label: 'Legal' },
  { id: 'operations', label: 'Operations' },
];

export function DualListExample() {
  const [selected, setSelected] = useState<string[]>(['design']);

  const props: DualListProps = {
    items: departments,
    value: selected,
    onChange: setSelected,
    leftLabel: 'Available departments',
    rightLabel: 'Assigned departments',
    'aria-label': 'Department assignment',
  };

  return <DualList {...props} />;
}`,d=`import { DualList, type DualListItem, type DualListProps } from '@d4ai/x1compoenents/form';

const departments: DualListItem[] = [
  // Add your items here.
];

const props: DualListProps = {
  items: departments,
  autoMove: false,
  leftLabel: 'Available departments',
  rightLabel: 'Assigned departments',
};

export function ManualMoveDualListExample() {
  return <DualList {...props} />;
}`,m=`import { DualList, type DualListItem, type DualListProps } from '@d4ai/x1compoenents/form';

const departments: DualListItem[] = [
  // Add your items here.
];

const props: DualListProps = {
  items: departments,
  enableSearch: false,
  defaultValue: ['engineering', 'product'],
};

export function SearchDisabledDualListExample() {
  return <DualList {...props} />;
}`,p=`import { DualList, type DualListItem, type DualListProps } from '@d4ai/x1compoenents/form';

const departments: DualListItem[] = [
  // Add your items here.
];

const props: DualListProps = {
  items: departments,
  disabled: true,
  defaultValue: ['engineering', 'marketing'],
};

export function DisabledDualListExample() {
  return <DualList {...props} />;
}`,c=`import { DualList, type DualListItem, type DualListProps } from '@d4ai/x1compoenents/form';

const roles: DualListItem[] = [
  // Add your items here.
];

const props: DualListProps = {
  items: roles,
  leftLabel: 'Available roles',
  rightLabel: 'Assigned roles',
  searchPlaceholder: 'Filter roles...',
  defaultValue: ['product'],
};

export function CustomLabelsDualListExample() {
  return <DualList {...props} />;
}`,u=`import { DualList, type DualListItem, type DualListProps } from '@d4ai/x1compoenents/form';

const departments: DualListItem[] = [
  { id: 'engineering', label: 'Engineering' },
  { id: 'design', label: 'Design', disabled: true },
  { id: 'product', label: 'Product' },
  { id: 'marketing', label: 'Marketing', disabled: true },
  { id: 'sales', label: 'Sales' },
];

const props: DualListProps = {
  items: departments,
  defaultValue: ['design'],
};

export function DisabledItemsDualListExample() {
  return <DualList {...props} />;
}`,ce={title:"Form/DualList",component:i,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"DualList lets users move items between available and selected lists. Use it for assigning many related items when search, disabled options, or drag-and-drop transfer are useful."}}},args:{items:n,leftLabel:"Available departments",rightLabel:"Assigned departments",defaultValue:["design"],enableSearch:!0,autoMove:!0,disabled:!1,onChange:()=>{},"aria-label":"Department assignment"},argTypes:{items:{control:!1,description:"Items shown in the dual list. Each item requires an id and label."},value:{control:!1,description:"Controlled selected item ids."},defaultValue:{control:!1,description:"Initial selected item ids for uncontrolled usage."},leftLabel:{control:"text",description:"Heading for the available-items list."},rightLabel:{control:"text",description:"Heading for the selected-items list."},enableSearch:{control:"boolean",description:"Shows search fields above both lists."},searchPlaceholder:{control:"text",description:"Placeholder text for search fields."},autoMove:{control:"boolean",description:"Moves items immediately on selection. Set false to require the transfer buttons."},disabled:{control:"boolean",description:"Disables the full control."},errorMessage:{control:"text",description:"Optional validation message shown below the control."},onChange:{control:!1,description:"Callback fired with selected item ids when the selection changes."},onBlur:{control:!1,description:"Callback fired when the control loses focus."}}},e={parameters:{docs:{source:{code:l}}}},t={args:{autoMove:!1,defaultValue:[]},name:"Manual move",parameters:{docs:{description:{story:"Use manual move when users should review highlighted items before transferring."},source:{code:d}}}},s={args:{enableSearch:!1,defaultValue:["engineering","product"]},name:"Search disabled",parameters:{docs:{source:{code:m}}}},a={args:{disabled:!0,defaultValue:["engineering","marketing"]},parameters:{docs:{source:{code:p}}}},r={args:{leftLabel:"Available roles",rightLabel:"Assigned roles",searchPlaceholder:"Filter roles...",defaultValue:["product"]},name:"Custom labels",parameters:{docs:{source:{code:c}}}},o={args:{items:[{id:"engineering",label:"Engineering"},{id:"design",label:"Design",disabled:!0},{id:"product",label:"Product"},{id:"marketing",label:"Marketing",disabled:!0},{id:"sales",label:"Sales"}],defaultValue:["design"]},name:"With disabled items",parameters:{docs:{source:{code:u}}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      source: {
        code: overviewCode
      }
    }
  }
}`,...e.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    autoMove: false,
    defaultValue: []
  },
  name: 'Manual move',
  parameters: {
    docs: {
      description: {
        story: 'Use manual move when users should review highlighted items before transferring.'
      },
      source: {
        code: manualMoveCode
      }
    }
  }
}`,...t.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    enableSearch: false,
    defaultValue: ['engineering', 'product']
  },
  name: 'Search disabled',
  parameters: {
    docs: {
      source: {
        code: searchDisabledCode
      }
    }
  }
}`,...s.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true,
    defaultValue: ['engineering', 'marketing']
  },
  parameters: {
    docs: {
      source: {
        code: disabledCode
      }
    }
  }
}`,...a.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    leftLabel: 'Available roles',
    rightLabel: 'Assigned roles',
    searchPlaceholder: 'Filter roles...',
    defaultValue: ['product']
  },
  name: 'Custom labels',
  parameters: {
    docs: {
      source: {
        code: customLabelsCode
      }
    }
  }
}`,...r.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    items: [{
      id: 'engineering',
      label: 'Engineering'
    }, {
      id: 'design',
      label: 'Design',
      disabled: true
    }, {
      id: 'product',
      label: 'Product'
    }, {
      id: 'marketing',
      label: 'Marketing',
      disabled: true
    }, {
      id: 'sales',
      label: 'Sales'
    }],
    defaultValue: ['design']
  },
  name: 'With disabled items',
  parameters: {
    docs: {
      source: {
        code: disabledItemsCode
      }
    }
  }
}`,...o.parameters?.docs?.source}}};const ue=["Overview","ManualMove","SearchDisabled","Disabled","CustomLabels","WithDisabledItems"];export{r as CustomLabels,a as Disabled,t as ManualMove,e as Overview,s as SearchDisabled,o as WithDisabledItems,ue as __namedExportsOrder,ce as default};
