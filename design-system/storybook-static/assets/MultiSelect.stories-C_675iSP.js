import{j as m}from"./jsx-runtime-u17CrQMm.js";import{M as u}from"./MultiSelect-DjKXnzLb.js";import"./iframe-C8Le9Kzu.js";import"./preload-helper-PPVm8Dsz.js";import"./Button-C0IOv5rp.js";import"./utils-RYKozMHl.js";import"./clsx-B-dksMZM.js";import"./LiveAnnouncer-Cy654hVN.js";import"./Hidden-CH1P8Vzi.js";import"./useFocus-BiT5Gox3.js";import"./usePress-DiUNUHDM.js";import"./useFocusRing-D5p0vdZR.js";import"./index-p1uNkf2V.js";import"./index-ChX4Befs.js";import"./useFocusable-D5gnXe4-.js";import"./Dialog-CVSvU4RY.js";import"./RSPContexts-z1I5Bp7u.js";import"./OverlayArrow-R_7qh4wL.js";import"./number-a7HNkVVw.js";import"./context-m5dWz-6A.js";import"./useControlledState-Dbpl-Qec.js";import"./Collection-BmTjrHl3.js";import"./index-LHJ7jyqM.js";import"./Separator-CIUBUYd7.js";import"./SelectionManager-Dp0k2QDO.js";import"./useEvent-CMMbQKZ3.js";import"./scrollIntoView-v1koilcZ.js";import"./FocusScope-DdfXvHxi.js";import"./useCollator-S1Td_-Dq.js";import"./SelectionIndicator-CfWI0rf_.js";import"./Text-DbIon1dC.js";import"./useLocalizedStringFormatter-D98AeMeK.js";import"./PortalProvider-CJut8jhi.js";import"./animation-i6jaHpuh.js";import"./ariaHideOutside-DbRBoZ9a.js";import"./useLabels-DgcQG9o5.js";import"./VisuallyHidden-CcON31UI.js";import"./Input-CtE_b_FH.js";import"./Label-Cew2AAmf.js";import"./ListBox-D1IIupcJ.js";import"./DragAndDrop-QGm1HNdI.js";import"./inertValue-Cd5bIF6M.js";import"./useLabel-CXpwvGqb.js";import"./useListState-CQ5YYrNJ.js";import"./x-XDQ8Xc9y.js";import"./createLucideIcon-DAqQKCFp.js";import"./loader-circle-r8PUFwiH.js";import"./chevron-down-D6ru2PI8.js";import"./check-CegvcdSf.js";import"./minus-CPNj1cTm.js";import"./cn-CEmwZijL.js";const p=[{id:"electronics",name:"Electronics"},{id:"furniture",name:"Furniture"},{id:"sports",name:"Sports & Outdoors"},{id:"clothing",name:"Clothing"},{id:"books",name:"Books"},{id:"toys",name:"Toys & Games"},{id:"automotive",name:"Automotive"},{id:"garden",name:"Garden & Tools"}],d=p.map((e,l)=>({...e,selected:l<2})),h=`import { useState } from 'react';
import {
  MultiSelect,
  type MultiSelectItem,
  type MultiSelectProps,
} from '@d4ai/x1compoenents/form';

const categories: MultiSelectItem[] = [
  { id: 'electronics', name: 'Electronics' },
  { id: 'furniture', name: 'Furniture' },
  { id: 'sports', name: 'Sports & Outdoors' },
  { id: 'clothing', name: 'Clothing' },
  { id: 'books', name: 'Books' },
  { id: 'toys', name: 'Toys & Games' },
  { id: 'automotive', name: 'Automotive' },
  { id: 'garden', name: 'Garden & Tools' },
];

export function MultiSelectExample() {
  const [selected, setSelected] = useState<MultiSelectItem[]>([]);

  const props: MultiSelectProps = {
    items: categories,
    placeholder: 'Select categories...',
    'aria-label': 'Category multiselect',
    onValueChange: setSelected,
  };

  return <MultiSelect {...props} />;
}`,S=`import {
  MultiSelect,
  type MultiSelectItem,
  type MultiSelectProps,
} from '@d4ai/x1compoenents/form';

type SelectableMultiSelectItem = MultiSelectItem & { selected?: boolean };

const categories: SelectableMultiSelectItem[] = [
  { id: 'electronics', name: 'Electronics', selected: true },
  { id: 'furniture', name: 'Furniture', selected: true },
  { id: 'sports', name: 'Sports & Outdoors' },
];

const props: MultiSelectProps = {
  items: categories,
  placeholder: 'Select categories...',
  'aria-label': 'Category multiselect',
};

export function PreselectedMultiSelectExample() {
  return <MultiSelect {...props} />;
}`,g=`import {
  MultiSelect,
  type MultiSelectItem,
  type MultiSelectProps,
} from '@d4ai/x1compoenents/form';

const categories: MultiSelectItem[] = [
  // Add your options here.
];

const props: MultiSelectProps = {
  items: categories,
  enableSearch: true,
  placeholder: 'Search categories...',
  'aria-label': 'Category multiselect',
};

export function SearchableMultiSelectExample() {
  return <MultiSelect {...props} />;
}`,y=`import {
  MultiSelect,
  type MultiSelectItem,
  type MultiSelectProps,
} from '@d4ai/x1compoenents/form';

interface RemoteUser {
  id: number;
  firstName: string;
  lastName: string;
}

const props: MultiSelectProps = {
  label: 'Search Users',
  placeholder: 'Type to search employees...',
  enableSearch: true,
  asyncConfig: {
    minChars: 2,
    debounceMs: 300,
    fetchOptions: async (query) => {
      const response = await fetch(\`https://dummyjson.com/users/search?q=\${query}\`);
      const data: { users: RemoteUser[] } = await response.json();

      return data.users.map<MultiSelectItem>((user) => ({
        id: user.id.toString(),
        name: \`\${user.firstName} \${user.lastName}\`,
      }));
    },
  },
};

export function AsyncMultiSelectExample() {
  return <MultiSelect {...props} />;
}`,ge={title:"Form/MultiSelect",component:u,tags:["autodocs"],parameters:{layout:"centered",docs:{description:{component:"MultiSelect lets users choose multiple options from a popover list. Use it when selected items should stay visible as removable chips inside the trigger."}}},decorators:[e=>m.jsx("div",{className:"w-80",children:m.jsx(e,{})})],args:{items:p,placeholder:"Select categories...","aria-label":"Category multiselect",enableSearch:!1,allowSelectAll:!1,disabled:!1,onValueChange:()=>{}},argTypes:{items:{control:!1,description:"Options displayed in the list. Each item requires an id and name."},placeholder:{control:"text",description:"Placeholder shown when no items are selected."},label:{control:"text",description:"Optional visible field label."},enableSearch:{control:"boolean",description:"Allows typing in the trigger to filter options."},allowSelectAll:{control:"boolean",description:"Shows a select-all option for the filtered items."},disabled:{control:"boolean",description:"Disables interaction with the control."},isInvalid:{control:"boolean",description:"Applies invalid styling and exposes invalid state to assistive tech."},errorMessage:{control:"text",description:"Validation message shown below the field."},asyncConfig:{control:!1,description:"Async option loading configuration."},onValueChange:{control:!1,description:"Callback fired with the selected items."},onBlur:{control:!1,description:"Callback fired when the popover closes."}}},t={parameters:{docs:{source:{code:h}}}},r={args:{items:d},name:"With preselected",parameters:{docs:{source:{code:S}}}},s={args:{enableSearch:!0,placeholder:"Search categories..."},name:"With search",parameters:{docs:{source:{code:g}}}},o={args:{allowSelectAll:!0},name:"With select all"},a={args:{disabled:!0,items:d}},n={args:{isInvalid:!0,errorMessage:"Please select at least one category."},name:"Invalid state"},i={args:{label:"Search Users",placeholder:"Type to search employees...",enableSearch:!0,asyncConfig:{minChars:2,debounceMs:300,fetchOptions:async e=>(await(await fetch(`https://dummyjson.com/users/search?q=${e}`)).json()).users.map(c=>({id:c.id.toString(),name:`${c.firstName} ${c.lastName}`}))},onValueChange:()=>{}},name:"Async search",parameters:{docs:{source:{code:y}}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      source: {
        code: overviewCode
      }
    }
  }
}`,...t.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    items: preselectedItems
  },
  name: 'With preselected',
  parameters: {
    docs: {
      source: {
        code: preselectedCode
      }
    }
  }
}`,...r.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    enableSearch: true,
    placeholder: 'Search categories...'
  },
  name: 'With search',
  parameters: {
    docs: {
      source: {
        code: searchCode
      }
    }
  }
}`,...s.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    allowSelectAll: true
  },
  name: 'With select all'
}`,...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true,
    items: preselectedItems
  }
}`,...a.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    isInvalid: true,
    errorMessage: 'Please select at least one category.'
  },
  name: 'Invalid state'
}`,...n.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Search Users',
    placeholder: 'Type to search employees...',
    enableSearch: true,
    asyncConfig: {
      minChars: 2,
      debounceMs: 300,
      fetchOptions: async query => {
        const response = await fetch(\`https://dummyjson.com/users/search?q=\${query}\`);
        const data: {
          users: Array<{
            id: number;
            firstName: string;
            lastName: string;
          }>;
        } = await response.json();
        return data.users.map(user => ({
          id: user.id.toString(),
          name: \`\${user.firstName} \${user.lastName}\`
        }));
      }
    },
    onValueChange: () => {}
  },
  name: 'Async search',
  parameters: {
    docs: {
      source: {
        code: asyncCode
      }
    }
  }
}`,...i.parameters?.docs?.source}}};const ye=["Overview","WithPreselected","WithSearch","WithSelectAll","Disabled","InvalidState","AsyncSearch"];export{i as AsyncSearch,a as Disabled,n as InvalidState,t as Overview,r as WithPreselected,s as WithSearch,o as WithSelectAll,ye as __namedExportsOrder,ge as default};
