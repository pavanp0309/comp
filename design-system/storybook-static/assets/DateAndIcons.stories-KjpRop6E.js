import{j as s}from"./jsx-runtime-u17CrQMm.js";import{D as r}from"./DataTable-D_t6PIkB.js";import"./iframe-C8Le9Kzu.js";import"./preload-helper-PPVm8Dsz.js";import"./lucide-react-DrjJ5_bG.js";import"./createLucideIcon-DAqQKCFp.js";import"./arrow-up-DxoOTM2U.js";import"./sun-L3se_IuR.js";import"./table-vhX7k6Kz.js";import"./calendar-hTtZWESZ.js";import"./check-CegvcdSf.js";import"./chevron-down-D6ru2PI8.js";import"./chevron-left-llkBUv2j.js";import"./chevron-right-BHj8igKs.js";import"./triangle-alert-Dv4B-MQw.js";import"./clock-CJ5Mbzav.js";import"./copy-DMBKI6we.js";import"./save-C8GOtKmh.js";import"./eye-BGY7QqBX.js";import"./thumbs-up-BQU-201G.js";import"./info-DglwgDyM.js";import"./loader-circle-r8PUFwiH.js";import"./minus-CPNj1cTm.js";import"./volume-x-DEVP021G.js";import"./plus-D5VzJAM2.js";import"./search-BxeUNYb7.js";import"./square-pen-D51-7h4q.js";import"./trash-2-BBSuPD8V.js";import"./x-XDQ8Xc9y.js";import"./cn-CEmwZijL.js";import"./clsx-B-dksMZM.js";import"./Button-C0IOv5rp.js";import"./utils-RYKozMHl.js";import"./LiveAnnouncer-Cy654hVN.js";import"./Hidden-CH1P8Vzi.js";import"./useFocus-BiT5Gox3.js";import"./usePress-DiUNUHDM.js";import"./useFocusRing-D5p0vdZR.js";import"./index-p1uNkf2V.js";import"./index-ChX4Befs.js";import"./useFocusable-D5gnXe4-.js";import"./normalizeValidationRules-aDCFdsPd.js";import"./Dialog-CVSvU4RY.js";import"./RSPContexts-z1I5Bp7u.js";import"./OverlayArrow-R_7qh4wL.js";import"./number-a7HNkVVw.js";import"./context-m5dWz-6A.js";import"./useControlledState-Dbpl-Qec.js";import"./Collection-BmTjrHl3.js";import"./index-LHJ7jyqM.js";import"./Separator-CIUBUYd7.js";import"./SelectionManager-Dp0k2QDO.js";import"./useEvent-CMMbQKZ3.js";import"./scrollIntoView-v1koilcZ.js";import"./FocusScope-DdfXvHxi.js";import"./useCollator-S1Td_-Dq.js";import"./SelectionIndicator-CfWI0rf_.js";import"./Text-DbIon1dC.js";import"./useLocalizedStringFormatter-D98AeMeK.js";import"./PortalProvider-CJut8jhi.js";import"./animation-i6jaHpuh.js";import"./ariaHideOutside-DbRBoZ9a.js";import"./useLabels-DgcQG9o5.js";import"./VisuallyHidden-CcON31UI.js";import"./Button-B6Tw_w99.js";import"./Tooltip-BkKCuftX.js";import"./GridList-BLb2-DGV.js";import"./DragAndDrop-QGm1HNdI.js";import"./ListBox-D1IIupcJ.js";import"./inertValue-Cd5bIF6M.js";import"./useLabel-CXpwvGqb.js";import"./useListState-CQ5YYrNJ.js";import"./useGridListItem-Fk6SQZCT.js";import"./useUpdateEffect-BUbR0CAF.js";import"./useHasTabbableChild-CXYTYnAz.js";import"./useGridListSelectionCheckbox-B57__4l-.js";import"./useDragAndDrop-ixo0gazZ.js";import"./Checkbox-DykgqxHP.js";import"./Checkbox-BFhpcG-f.js";import"./Form-BK7Q-Ldl.js";import"./useFormValidation-CQ4EFbV7.js";import"./useToggleState-fLZyjf_2.js";import"./useFormReset-BNEqiOfL.js";import"./FieldError-D2t4E4F5.js";const c=[{id:1,vehicle:"Toyota Camry — Oil Change",serviceDate:"2024-01-15T09:00:00Z",certified:!0,serviceState:"completed"},{id:2,vehicle:"Ford F-150 — Tyre Rotation",serviceDate:"2024-03-22T14:30:00Z",certified:!1,serviceState:"scheduled"},{id:3,vehicle:"BMW 330i — Annual Inspection",serviceDate:"2024-06-10T08:00:00Z",certified:!0,serviceState:"completed"},{id:4,vehicle:"Tesla Model Y — Software Update",serviceDate:"2024-08-01T12:00:00Z",certified:!1,serviceState:"delayed"},{id:5,vehicle:"Audi Q5 — Brake Service",serviceDate:"2024-09-15T16:00:00Z",certified:!0,serviceState:"in-progress"}],l=[{key:"vehicle",label:"Text",type:"string",sortable:!0},{key:"serviceDate",label:"Date (Short)",type:"date",sortable:!0,options:{format:"short"}},{key:"serviceDate",label:"Date (Long)",type:"date",options:{format:"long"}},{key:"serviceDate",label:"Date (Relative)",type:"date",options:{format:"relative"}},{key:"serviceDate",label:"Date (Datetime)",type:"date",options:{format:"datetime"}},{key:"serviceDate",label:"Date (Custom)",type:"date",options:{format:"custom",customFormat:"DD/MM/YYYY"}},{key:"certified",label:"Icons (Icon Only)",type:"string",sortable:!0,width:100,align:"center",options:{icons:{true:{icon:"Check",className:"text-success"},false:{icon:"X",className:"text-destructive"}},showText:!1,iconSize:14}},{key:"serviceState",label:"Icons (With Labels)",type:"string",sortable:!0,options:{icons:{completed:{icon:"CheckCircle2",className:"text-success",label:"Done"},scheduled:{icon:"CalendarClock",className:"text-blue-500",label:"Scheduled"},delayed:{icon:"TriangleAlert",className:"text-warning-600",label:"Delayed"},"in-progress":{icon:"LoaderCircle",className:"text-primary-500",label:"In Progress"}},iconSize:16}}],Be={title:"DataTable/Date and Icons",component:r,tags:["autodocs"],parameters:{layout:"padded"}},t={parameters:{docs:{source:{code:`import { DataTable, type TableDataResponse, type ColumnSchema } from '@d4ai/x1compoenents/data-table';

type ServiceDateRow = {
  id: number;
  vehicle: string;
  serviceDate: string;
  certified: boolean;
  serviceState: string;
};

const serviceDateData: ServiceDateRow[] = [
  { id: 1, vehicle: 'Toyota Camry — Oil Change', serviceDate: '2024-01-15T09:00:00Z', certified: true, serviceState: 'completed' },
  { id: 2, vehicle: 'Ford F-150 — Tyre Rotation', serviceDate: '2024-03-22T14:30:00Z', certified: false, serviceState: 'scheduled' },
  { id: 3, vehicle: 'BMW 330i — Annual Inspection', serviceDate: '2024-06-10T08:00:00Z', certified: true, serviceState: 'completed' },
  { id: 4, vehicle: 'Tesla Model Y — Software Update', serviceDate: '2024-08-01T12:00:00Z', certified: false, serviceState: 'delayed' },
  { id: 5, vehicle: 'Audi Q5 — Brake Service', serviceDate: '2024-09-15T16:00:00Z', certified: true, serviceState: 'in-progress' },
];

const serviceDateColumns: ColumnSchema[] = [
  { key: 'vehicle', label: 'Text', type: 'string', sortable: true },
  { key: 'serviceDate', label: 'Date (Short)', type: 'date', sortable: true, options: { format: 'short' } },
  { key: 'serviceDate', label: 'Date (Long)', type: 'date', options: { format: 'long' } },
  { key: 'serviceDate', label: 'Date (Relative)', type: 'date', options: { format: 'relative' } },
  { key: 'serviceDate', label: 'Date (Datetime)', type: 'date', options: { format: 'datetime' } },
  { key: 'serviceDate', label: 'Date (Custom)', type: 'date', options: { format: 'custom', customFormat: 'DD/MM/YYYY' } },
  {
    key: 'certified',
    label: 'Icons (Icon Only)',
    type: 'string',
    sortable: true,
    width: 100,
    align: 'center',
    options: {
      icons: {
        true: { icon: 'Check', className: 'text-success' },
        false: { icon: 'X', className: 'text-destructive' },
      },
      showText: false,
      iconSize: 14,
    },
  },
  {
    key: 'serviceState',
    label: 'Icons (With Labels)',
    type: 'string',
    sortable: true,
    options: {
      icons: {
        completed: { icon: 'CheckCircle2', className: 'text-success', label: 'Done' },
        scheduled: { icon: 'CalendarClock', className: 'text-blue-500', label: 'Scheduled' },
        delayed: { icon: 'TriangleAlert', className: 'text-warning-600', label: 'Delayed' },
        'in-progress': { icon: 'LoaderCircle', className: 'text-primary-500', label: 'In Progress' },
      },
      iconSize: 16,
    },
  },
];

export function ServiceDatesTable() {
  const data: TableDataResponse<ServiceDateRow> = {
    data: serviceDateData,
    columns: serviceDateColumns,
  };

  const config = {
    features: {
      sorting: true,
      pagination: { pageSize: 10, pageSizeOptions: [5, 10, 20] },
      columnManager: { enableVisibilityToggle: true },
    },
  };

  return (
    <DataTable
      data={data}
      tableId="service-dates"
      title="Service History"
      config={config}
    />
  );
}`}}},render:()=>{const o={features:{sorting:!0,pagination:{pageSize:10,pageSizeOptions:[5,10,20]},columnManager:{enableVisibilityToggle:!0}}},e={data:c,columns:l};return s.jsx(r,{data:e,tableId:"service-dates",title:"Service History",description:"Date formatting (short, long, relative, datetime, custom) and icon patterns",config:o})}},a={parameters:{docs:{source:{code:`import { DataTable, type TableDataResponse, type ColumnSchema } from '@d4ai/x1compoenents/data-table';

type ServiceDateRow = {
  id: number;
  vehicle: string;
  serviceDate: string;
  certified: boolean;
  serviceState: string;
};

const serviceDateData: ServiceDateRow[] = [
  { id: 1, vehicle: 'Toyota Camry — Oil Change', serviceDate: '2024-01-15T09:00:00Z', certified: true, serviceState: 'completed' },
  { id: 2, vehicle: 'Ford F-150 — Tyre Rotation', serviceDate: '2024-03-22T14:30:00Z', certified: false, serviceState: 'scheduled' },
  { id: 3, vehicle: 'BMW 330i — Annual Inspection', serviceDate: '2024-06-10T08:00:00Z', certified: true, serviceState: 'completed' },
  { id: 4, vehicle: 'Tesla Model Y — Software Update', serviceDate: '2024-08-01T12:00:00Z', certified: false, serviceState: 'delayed' },
  { id: 5, vehicle: 'Audi Q5 — Brake Service', serviceDate: '2024-09-15T16:00:00Z', certified: true, serviceState: 'in-progress' },
];

const columns: ColumnSchema[] = [
  { key: 'vehicle', label: 'Vehicle', type: 'string' },
  { key: 'serviceDate', label: 'Date (Short)', type: 'date', options: { format: 'short' } },
  { key: 'serviceDate', label: 'Date (Long)', type: 'date', options: { format: 'long' } },
  { key: 'serviceDate', label: 'Date (Relative)', type: 'date', options: { format: 'relative' } },
  { key: 'serviceDate', label: 'Date (Datetime)', type: 'date', options: { format: 'datetime' } },
];

export function DateFormatsTable() {
  const data: TableDataResponse<ServiceDateRow> = {
    data: serviceDateData,
    columns,
  };

  return (
    <DataTable
      data={data}
      tableId="date-formats"
      title="Date Formatting Examples"
      description="See different date format options side by side"
    />
  );
}`}}},render:()=>{const e={data:c,columns:[{key:"vehicle",label:"Vehicle",type:"string"},{key:"serviceDate",label:"Date (Short)",type:"date",options:{format:"short"}},{key:"serviceDate",label:"Date (Long)",type:"date",options:{format:"long"}},{key:"serviceDate",label:"Date (Relative)",type:"date",options:{format:"relative"}},{key:"serviceDate",label:"Date (Datetime)",type:"date",options:{format:"datetime"}}]};return s.jsx(r,{data:e,tableId:"date-formats",title:"Date Formatting Examples",description:"See different date format options side by side"})}},i={parameters:{docs:{source:{code:`import { DataTable, type TableDataResponse, type ColumnSchema } from '@d4ai/x1compoenents/data-table';

type ServiceDateRow = {
  id: number;
  vehicle: string;
  serviceDate: string;
  certified: boolean;
  serviceState: string;
};

const serviceDateData: ServiceDateRow[] = [
  { id: 1, vehicle: 'Toyota Camry — Oil Change', serviceDate: '2024-01-15T09:00:00Z', certified: true, serviceState: 'completed' },
  { id: 2, vehicle: 'Ford F-150 — Tyre Rotation', serviceDate: '2024-03-22T14:30:00Z', certified: false, serviceState: 'scheduled' },
  { id: 3, vehicle: 'BMW 330i — Annual Inspection', serviceDate: '2024-06-10T08:00:00Z', certified: true, serviceState: 'completed' },
  { id: 4, vehicle: 'Tesla Model Y — Software Update', serviceDate: '2024-08-01T12:00:00Z', certified: false, serviceState: 'delayed' },
  { id: 5, vehicle: 'Audi Q5 — Brake Service', serviceDate: '2024-09-15T16:00:00Z', certified: true, serviceState: 'in-progress' },
];

const columns: ColumnSchema[] = [
  { key: 'vehicle', label: 'Vehicle', type: 'string', sortable: true },
  {
    key: 'certified',
    label: 'Icon Only (Centered)',
    type: 'string',
    sortable: true,
    width: 100,
    align: 'center',
    options: {
      icons: {
        true: { icon: 'Check', className: 'text-success' },
        false: { icon: 'X', className: 'text-destructive' },
      },
      showText: false,
      iconSize: 16,
    },
  },
  {
    key: 'serviceState',
    label: 'Icon with Label',
    type: 'string',
    sortable: true,
    options: {
      icons: {
        completed: { icon: 'CheckCircle2', className: 'text-success', label: 'Done' },
        scheduled: { icon: 'CalendarClock', className: 'text-blue-500', label: 'Scheduled' },
        delayed: { icon: 'TriangleAlert', className: 'text-warning-600', label: 'Delayed' },
        'in-progress': { icon: 'LoaderCircle', className: 'text-primary-500', label: 'In Progress' },
      },
      iconSize: 16,
    },
  },
];

export function IconPatternsTable() {
  const data: TableDataResponse<ServiceDateRow> = {
    data: serviceDateData,
    columns,
  };

  return (
    <DataTable
      data={data}
      tableId="icon-patterns"
      title="Icon Patterns"
      description="Icon-only (centered) and icon with label patterns"
    />
  );
}`}}},render:()=>{const e={data:c,columns:[{key:"vehicle",label:"Vehicle",type:"string",sortable:!0},{key:"certified",label:"Icon Only (Centered)",type:"string",sortable:!0,width:100,align:"center",options:{icons:{true:{icon:"Check",className:"text-success"},false:{icon:"X",className:"text-destructive"}},showText:!1,iconSize:16}},{key:"serviceState",label:"Icon with Label",type:"string",sortable:!0,options:{icons:{completed:{icon:"CheckCircle2",className:"text-success",label:"Done"},scheduled:{icon:"CalendarClock",className:"text-blue-500",label:"Scheduled"},delayed:{icon:"TriangleAlert",className:"text-warning-600",label:"Delayed"},"in-progress":{icon:"LoaderCircle",className:"text-primary-500",label:"In Progress"}},iconSize:16}}]};return s.jsx(r,{data:e,tableId:"icon-patterns",title:"Icon Patterns",description:"Icon-only (centered) and icon with label patterns"})}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      source: {
        code: \`import { DataTable, type TableDataResponse, type ColumnSchema } from '@d4ai/x1compoenents/data-table';

type ServiceDateRow = {
  id: number;
  vehicle: string;
  serviceDate: string;
  certified: boolean;
  serviceState: string;
};

const serviceDateData: ServiceDateRow[] = [
  { id: 1, vehicle: 'Toyota Camry — Oil Change', serviceDate: '2024-01-15T09:00:00Z', certified: true, serviceState: 'completed' },
  { id: 2, vehicle: 'Ford F-150 — Tyre Rotation', serviceDate: '2024-03-22T14:30:00Z', certified: false, serviceState: 'scheduled' },
  { id: 3, vehicle: 'BMW 330i — Annual Inspection', serviceDate: '2024-06-10T08:00:00Z', certified: true, serviceState: 'completed' },
  { id: 4, vehicle: 'Tesla Model Y — Software Update', serviceDate: '2024-08-01T12:00:00Z', certified: false, serviceState: 'delayed' },
  { id: 5, vehicle: 'Audi Q5 — Brake Service', serviceDate: '2024-09-15T16:00:00Z', certified: true, serviceState: 'in-progress' },
];

const serviceDateColumns: ColumnSchema[] = [
  { key: 'vehicle', label: 'Text', type: 'string', sortable: true },
  { key: 'serviceDate', label: 'Date (Short)', type: 'date', sortable: true, options: { format: 'short' } },
  { key: 'serviceDate', label: 'Date (Long)', type: 'date', options: { format: 'long' } },
  { key: 'serviceDate', label: 'Date (Relative)', type: 'date', options: { format: 'relative' } },
  { key: 'serviceDate', label: 'Date (Datetime)', type: 'date', options: { format: 'datetime' } },
  { key: 'serviceDate', label: 'Date (Custom)', type: 'date', options: { format: 'custom', customFormat: 'DD/MM/YYYY' } },
  {
    key: 'certified',
    label: 'Icons (Icon Only)',
    type: 'string',
    sortable: true,
    width: 100,
    align: 'center',
    options: {
      icons: {
        true: { icon: 'Check', className: 'text-success' },
        false: { icon: 'X', className: 'text-destructive' },
      },
      showText: false,
      iconSize: 14,
    },
  },
  {
    key: 'serviceState',
    label: 'Icons (With Labels)',
    type: 'string',
    sortable: true,
    options: {
      icons: {
        completed: { icon: 'CheckCircle2', className: 'text-success', label: 'Done' },
        scheduled: { icon: 'CalendarClock', className: 'text-blue-500', label: 'Scheduled' },
        delayed: { icon: 'TriangleAlert', className: 'text-warning-600', label: 'Delayed' },
        'in-progress': { icon: 'LoaderCircle', className: 'text-primary-500', label: 'In Progress' },
      },
      iconSize: 16,
    },
  },
];

export function ServiceDatesTable() {
  const data: TableDataResponse<ServiceDateRow> = {
    data: serviceDateData,
    columns: serviceDateColumns,
  };

  const config = {
    features: {
      sorting: true,
      pagination: { pageSize: 10, pageSizeOptions: [5, 10, 20] },
      columnManager: { enableVisibilityToggle: true },
    },
  };

  return (
    <DataTable
      data={data}
      tableId="service-dates"
      title="Service History"
      config={config}
    />
  );
}\`
      }
    }
  },
  render: () => {
    const config: DataTableConfig<ServiceDateRow> = {
      features: {
        sorting: true,
        pagination: {
          pageSize: 10,
          pageSizeOptions: [5, 10, 20]
        },
        columnManager: {
          enableVisibilityToggle: true
        }
      }
    };
    const data: TableDataResponse<ServiceDateRow> = {
      data: serviceDateData,
      columns: serviceDateColumns
    };
    return <DataTable data={data} tableId="service-dates" title="Service History" description="Date formatting (short, long, relative, datetime, custom) and icon patterns" config={config} />;
  }
}`,...t.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      source: {
        code: \`import { DataTable, type TableDataResponse, type ColumnSchema } from '@d4ai/x1compoenents/data-table';

type ServiceDateRow = {
  id: number;
  vehicle: string;
  serviceDate: string;
  certified: boolean;
  serviceState: string;
};

const serviceDateData: ServiceDateRow[] = [
  { id: 1, vehicle: 'Toyota Camry — Oil Change', serviceDate: '2024-01-15T09:00:00Z', certified: true, serviceState: 'completed' },
  { id: 2, vehicle: 'Ford F-150 — Tyre Rotation', serviceDate: '2024-03-22T14:30:00Z', certified: false, serviceState: 'scheduled' },
  { id: 3, vehicle: 'BMW 330i — Annual Inspection', serviceDate: '2024-06-10T08:00:00Z', certified: true, serviceState: 'completed' },
  { id: 4, vehicle: 'Tesla Model Y — Software Update', serviceDate: '2024-08-01T12:00:00Z', certified: false, serviceState: 'delayed' },
  { id: 5, vehicle: 'Audi Q5 — Brake Service', serviceDate: '2024-09-15T16:00:00Z', certified: true, serviceState: 'in-progress' },
];

const columns: ColumnSchema[] = [
  { key: 'vehicle', label: 'Vehicle', type: 'string' },
  { key: 'serviceDate', label: 'Date (Short)', type: 'date', options: { format: 'short' } },
  { key: 'serviceDate', label: 'Date (Long)', type: 'date', options: { format: 'long' } },
  { key: 'serviceDate', label: 'Date (Relative)', type: 'date', options: { format: 'relative' } },
  { key: 'serviceDate', label: 'Date (Datetime)', type: 'date', options: { format: 'datetime' } },
];

export function DateFormatsTable() {
  const data: TableDataResponse<ServiceDateRow> = {
    data: serviceDateData,
    columns,
  };

  return (
    <DataTable
      data={data}
      tableId="date-formats"
      title="Date Formatting Examples"
      description="See different date format options side by side"
    />
  );
}\`
      }
    }
  },
  render: () => {
    const columns: ColumnSchema[] = [{
      key: 'vehicle',
      label: 'Vehicle',
      type: 'string'
    }, {
      key: 'serviceDate',
      label: 'Date (Short)',
      type: 'date',
      options: {
        format: 'short'
      }
    }, {
      key: 'serviceDate',
      label: 'Date (Long)',
      type: 'date',
      options: {
        format: 'long'
      }
    }, {
      key: 'serviceDate',
      label: 'Date (Relative)',
      type: 'date',
      options: {
        format: 'relative'
      }
    }, {
      key: 'serviceDate',
      label: 'Date (Datetime)',
      type: 'date',
      options: {
        format: 'datetime'
      }
    }];
    const data: TableDataResponse<ServiceDateRow> = {
      data: serviceDateData,
      columns
    };
    return <DataTable data={data} tableId="date-formats" title="Date Formatting Examples" description="See different date format options side by side" />;
  }
}`,...a.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      source: {
        code: \`import { DataTable, type TableDataResponse, type ColumnSchema } from '@d4ai/x1compoenents/data-table';

type ServiceDateRow = {
  id: number;
  vehicle: string;
  serviceDate: string;
  certified: boolean;
  serviceState: string;
};

const serviceDateData: ServiceDateRow[] = [
  { id: 1, vehicle: 'Toyota Camry — Oil Change', serviceDate: '2024-01-15T09:00:00Z', certified: true, serviceState: 'completed' },
  { id: 2, vehicle: 'Ford F-150 — Tyre Rotation', serviceDate: '2024-03-22T14:30:00Z', certified: false, serviceState: 'scheduled' },
  { id: 3, vehicle: 'BMW 330i — Annual Inspection', serviceDate: '2024-06-10T08:00:00Z', certified: true, serviceState: 'completed' },
  { id: 4, vehicle: 'Tesla Model Y — Software Update', serviceDate: '2024-08-01T12:00:00Z', certified: false, serviceState: 'delayed' },
  { id: 5, vehicle: 'Audi Q5 — Brake Service', serviceDate: '2024-09-15T16:00:00Z', certified: true, serviceState: 'in-progress' },
];

const columns: ColumnSchema[] = [
  { key: 'vehicle', label: 'Vehicle', type: 'string', sortable: true },
  {
    key: 'certified',
    label: 'Icon Only (Centered)',
    type: 'string',
    sortable: true,
    width: 100,
    align: 'center',
    options: {
      icons: {
        true: { icon: 'Check', className: 'text-success' },
        false: { icon: 'X', className: 'text-destructive' },
      },
      showText: false,
      iconSize: 16,
    },
  },
  {
    key: 'serviceState',
    label: 'Icon with Label',
    type: 'string',
    sortable: true,
    options: {
      icons: {
        completed: { icon: 'CheckCircle2', className: 'text-success', label: 'Done' },
        scheduled: { icon: 'CalendarClock', className: 'text-blue-500', label: 'Scheduled' },
        delayed: { icon: 'TriangleAlert', className: 'text-warning-600', label: 'Delayed' },
        'in-progress': { icon: 'LoaderCircle', className: 'text-primary-500', label: 'In Progress' },
      },
      iconSize: 16,
    },
  },
];

export function IconPatternsTable() {
  const data: TableDataResponse<ServiceDateRow> = {
    data: serviceDateData,
    columns,
  };

  return (
    <DataTable
      data={data}
      tableId="icon-patterns"
      title="Icon Patterns"
      description="Icon-only (centered) and icon with label patterns"
    />
  );
}\`
      }
    }
  },
  render: () => {
    const columns: ColumnSchema[] = [{
      key: 'vehicle',
      label: 'Vehicle',
      type: 'string',
      sortable: true
    }, {
      key: 'certified',
      label: 'Icon Only (Centered)',
      type: 'string',
      sortable: true,
      width: 100,
      align: 'center',
      options: {
        icons: {
          true: {
            icon: 'Check',
            className: 'text-success'
          },
          false: {
            icon: 'X',
            className: 'text-destructive'
          }
        },
        showText: false,
        iconSize: 16
      }
    }, {
      key: 'serviceState',
      label: 'Icon with Label',
      type: 'string',
      sortable: true,
      options: {
        icons: {
          completed: {
            icon: 'CheckCircle2',
            className: 'text-success',
            label: 'Done'
          },
          scheduled: {
            icon: 'CalendarClock',
            className: 'text-blue-500',
            label: 'Scheduled'
          },
          delayed: {
            icon: 'TriangleAlert',
            className: 'text-warning-600',
            label: 'Delayed'
          },
          'in-progress': {
            icon: 'LoaderCircle',
            className: 'text-primary-500',
            label: 'In Progress'
          }
        },
        iconSize: 16
      }
    }];
    const data: TableDataResponse<ServiceDateRow> = {
      data: serviceDateData,
      columns
    };
    return <DataTable data={data} tableId="icon-patterns" title="Icon Patterns" description="Icon-only (centered) and icon with label patterns" />;
  }
}`,...i.parameters?.docs?.source}}};const Ve=["ServiceDates","DateFormats","IconPatterns"];export{a as DateFormats,i as IconPatterns,t as ServiceDates,Ve as __namedExportsOrder,Be as default};
