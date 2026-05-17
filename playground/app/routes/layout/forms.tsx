import { defineFormSchema, Form, type FormValues } from '@d4ai/x1compoenents/form';
import { useState } from 'react';

export const handle = {
  crumbs: [{ label: 'Dashboard' }, { label: 'Forms' }],
};

const horizontalSchema = defineFormSchema({
  id: 'demo-horizontal',
  validationMode: 'onBlur',
  layout: {
    formDirection: 'horizontal',
    columns: 1,
    density: 'compact',
  },
  actions: {
    align: 'right',
    submitLabel: 'Submit',
  },
  feedback: {
    errorSummary: { enabled: false },
  },
  fields: [
    {
      name: 'name',
      label: 'Full Name',
      type: 'text',
      placeholder: 'Jane Smith',
      validationMode: 'onChange',
      validation: [
        { kind: 'required', message: 'Name is required' },
        { kind: 'min', value: 3, message: 'Name must be at least 3 characters' },
      ],
      ui: {
        helperText: 'Validates while typing; the rest of this form validates on blur.',
      },
    },
    {
      name: 'email',
      label: 'Email',
      type: 'text',
      placeholder: 'jane@example.com',
      validation: [
        { kind: 'required', message: 'Email is required' },
        { kind: 'email', message: 'Enter a valid email address' },
      ],
    },
    {
      name: 'search',
      label: 'Search',
      type: 'search',
      placeholder: 'Search records...',
    },
    {
      name: 'budget',
      label: 'Budget ($)',
      type: 'number',
    },
    {
      name: 'role',
      label: 'Role',
      type: 'select',
      placeholder: 'Select role...',
      options: [
        { label: 'Admin', value: 'admin' },
        { label: 'Editor', value: 'editor' },
        { label: 'Viewer', value: 'viewer' },
      ],
    },
    {
      name: 'departments',
      label: 'Departments',
      type: 'multiselect',
      options: [
        { label: 'Engineering', value: 'eng' },
        { label: 'Marketing', value: 'mkt' },
        { label: 'Sales', value: 'sales' },
        { label: 'Support', value: 'support' },
        { label: 'HR', value: 'hr' },
      ],
    },
    {
      name: 'notes',
      label: 'Notes',
      type: 'textarea',
      placeholder: 'Any additional notes...',
    },
    {
      name: 'active',
      label: 'Active user',
      type: 'checkbox',
      defaultValue: false,
    },
  ],
});

const verticalSchema = defineFormSchema({
  id: 'demo-vertical',
  validationMode: 'onBlur',
  layout: {
    formDirection: 'vertical',
    columns: 3,
    density: 'compact',
  },
  actions: {
    align: 'right',
    submitLabel: 'Submit',
  },
  feedback: {
    errorSummary: { enabled: false },
  },
  sections: [
    { id: 'personal', title: 'Personal Info' },
    { id: 'preferences', title: 'Preferences' },
  ],
  fields: [
    {
      name: 'firstName',
      label: 'First Name',
      type: 'text',
      section: 'personal',
      placeholder: 'John',
      validation: [{ kind: 'required', message: 'First name is required' }],
    },
    {
      name: 'lastName',
      label: 'Last Name',
      type: 'text',
      section: 'personal',
      placeholder: 'Doe',
      validation: [{ kind: 'required', message: 'Last name is required' }],
    },
    {
      name: 'email',
      label: 'Email',
      type: 'text',
      section: 'personal',
      placeholder: 'john@example.com',
      validation: [{ kind: 'required', message: 'Email is required' }],
    },
    {
      name: 'age',
      label: 'Age',
      type: 'number',
      section: 'personal',
    },
    {
      name: 'country',
      label: 'Country',
      type: 'select',
      section: 'personal',
      placeholder: 'Select country...',
      options: [
        { label: 'United States', value: 'us' },
        { label: 'Canada', value: 'ca' },
        { label: 'United Kingdom', value: 'uk' },
        { label: 'Australia', value: 'au' },
        { label: 'Germany', value: 'de' },
      ],
    },
    {
      name: 'bio',
      label: 'Bio',
      type: 'textarea',
      section: 'personal',
      placeholder: 'Tell us about yourself...',
      ui: { colSpan: 3 },
    },
    {
      name: 'notifications',
      label: 'Enable notifications',
      type: 'switch',
      section: 'preferences',
      defaultValue: true,
    },
    {
      name: 'newsletter',
      label: 'Subscribe to newsletter',
      type: 'checkbox',
      section: 'preferences',
    },
    {
      name: 'terms',
      label: 'I agree to the terms and conditions',
      type: 'checkbox',
      section: 'preferences',
      validation: [{ kind: 'required', message: 'You must accept the terms' }],
    },
  ],
});

function ValuesPanel({ values }: { values: FormValues }) {
  return (
    <div className="rounded-md border border-border bg-muted/60 p-3">
      <p className="mb-1.5 text-xs font-semibold text-default">Submitted values</p>
      <pre className="max-h-64 overflow-auto text-xs text-subtle">
        {JSON.stringify(values, null, 2)}
      </pre>
    </div>
  );
}

function SectionHeader({ title, description }: { title: string; description?: string }) {
  return (
    <div className="mb-4 border-b border-border pb-3">
      <h2 className="text-sm font-semibold text-default">{title}</h2>
      <p className="mt-0.5 text-xs text-subtle">{description}</p>
    </div>
  );
}

const dualListSchema = defineFormSchema({
  id: 'demo-duallist',
  validationMode: 'onSubmit',
  layout: {
    formDirection: 'vertical',
    columns: 1,
    density: 'comfortable',
  },
  actions: {
    align: 'right',
    submitLabel: 'Save',
  },
  feedback: {
    errorSummary: { enabled: false },
  },
  fields: [
    {
      name: 'departments',
      label: 'Departments',
      type: 'duallist',
      defaultValue: [],
      validationMode: 'onChange',
      options: [
        { label: 'Engineering', value: 'eng' },
        { label: 'Design', value: 'design' },
        { label: 'Product', value: 'product' },
        { label: 'Marketing', value: 'mkt' },
        { label: 'Sales', value: 'sales' },
        { label: 'Finance', value: 'finance' },
        { label: 'Legal', value: 'legal' },
        { label: 'Operations', value: 'ops' },
        { label: 'Human Resources', value: 'hr' },
      ],
      ui: {
        helperText:
          'Click Save to see submit validation, or add and remove an item to see on-change validation.',
        leftLabel: 'Available',
        rightLabel: 'Assigned',
      },
      validation: [{ kind: 'required', message: 'Select at least one department' }],
    },
  ],
});

export default function FormsPage() {
  const [verticalValues, setVerticalValues] = useState<FormValues | null>(null);
  const [horizontalValues, setHorizontalValues] = useState<FormValues | null>(null);
  const [dualListValues, setDualListValues] = useState<FormValues | null>(null);

  return (
    <div className="space-y-6">
      <div className="rounded-lg border border-border bg-background p-5">
        <SectionHeader title="Horizontal Form" />
        <div className="flex gap-6">
          <div className="w-full max-w-lg">
            <Form schema={horizontalSchema} onSubmit={(values) => setHorizontalValues(values)} />
          </div>
          {horizontalValues && (
            <div className="w-56 shrink-0">
              <ValuesPanel values={horizontalValues} />
            </div>
          )}
        </div>
      </div>

      <div className="rounded-lg border border-border bg-background p-5">
        <SectionHeader title="Vertical Form" />
        <div className="flex gap-6">
          <div className="min-w-0 flex-1">
            <Form
              schema={verticalSchema}
              onSubmit={(values) => setVerticalValues(values)}
              onCancel={() => setVerticalValues(null)}
            />
          </div>
          {verticalValues && (
            <div className="w-56 shrink-0">
              <ValuesPanel values={verticalValues} />
            </div>
          )}
        </div>
      </div>

      <div className="rounded-lg border border-border bg-background p-5">
        <SectionHeader title="DualList Form" description="DualList field driven by form schema" />
        <div className="flex gap-6">
          <div className="min-w-0 flex-1">
            <Form schema={dualListSchema} onSubmit={(values) => setDualListValues(values)} />
          </div>
          {dualListValues && (
            <div className="w-56 shrink-0">
              <ValuesPanel values={dualListValues} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
