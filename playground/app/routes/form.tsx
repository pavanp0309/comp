import { defineFormSchema, Form, type FormValues } from '@d4ai/x1compoenents/form';
import { useState } from 'react';

const fullFormSchema = defineFormSchema({
  id: 'demo-full-form-schema',
  // Optional: title and description are part of FormSchema. The current Form UI does
  // not render them directly, so this route renders the heading above the form.
  title: 'Full Form Schema',
  description: 'One schema that demonstrates every supported form and field option.',
  // Options: 'onSubmit' | 'onBlur' | 'onChange'.
  // Field-level validationMode can override this default.
  validationMode: 'onBlur',
  layout: {
    // Options: 'vertical' | 'horizontal'.
    formDirection: 'vertical',
    // Options: number or responsive object from the layout system.
    columns: { initial: 1, md: 2, xl: 3 },
    // Options: 'comfortable' | 'compact'.
    density: 'comfortable',
    // Options: 'sm' | 'md' | 'lg'.
    rowGap: 'md',
    colGap: 'lg',
  },
  actions: {
    // Options: 'left' | 'right' | 'between'.
    align: 'between',
    sticky: false,
    submitLabel: 'Submit full schema',
    submittingLabel: 'Submitting full schema...',
  },
  feedback: {
    errorSummary: {
      enabled: false,
      title: 'Please fix the full form schema',
    },
  },
  sections: [
    {
      id: 'identity',
      title: 'Identity',
      description: 'Basic text, search, number, and hidden field examples.',
      // Section can override form layout options: columns, density, rowGap, colGap.
      columns: { initial: 1, md: 2, xl: 3 },
      density: 'comfortable',
      rowGap: 'md',
      colGap: 'md',
    },
    {
      id: 'choices',
      title: 'Choices',
      description: 'Select, radio, checkbox, switch, multiselect, and dual list examples.',
      columns: { initial: 1, md: 2 },
      density: 'compact',
      rowGap: 'md',
      colGap: 'lg',
    },
    {
      id: 'conditional',
      title: 'Conditional Fields',
      description: 'Fields that appear or disappear based on the `when` condition.',
      columns: { initial: 1, md: 2 },
    },
    {
      id: 'states',
      title: 'Disabled and Read-only',
      description: 'Fields can be disabled or read-only from schema.',
      columns: 2,
    },
  ],
  fields: [
    {
      name: 'recordId',
      label: 'Record ID',
      type: 'hidden',
      section: 'identity',
      defaultValue: 'demo-record-001',
    },
    {
      name: 'fullName',
      label: 'Full name',
      type: 'text',
      section: 'identity',
      placeholder: 'John Deo',
      // validation supports: required, min, max, email, url, pattern, oneOf,
      // integer, positive, range, isNumber, or a zod-like safeParse schema.
      validation: [
        { kind: 'required', message: 'Full name is required' },
        { kind: 'min', value: 3, message: 'Use at least 3 characters' },
        { kind: 'max', value: 80, message: 'Keep this under 80 characters' },
      ],
      // Options: 'onSubmit' | 'onBlur' | 'onChange'. Overrides form validationMode.
      validationMode: 'onChange',
      ui: {
        helperText: 'a simple helper text goes here',
        // Options: 'full' | 'auto' | 'content'.
        width: 'full',
        // Options: number or responsive object.
      },
    },
    {
      name: 'email',
      label: 'Email',
      type: 'text',
      section: 'identity',
      placeholder: 'ada@example.com',
      validation: [
        { kind: 'required', message: 'Email is required' },
        { kind: 'email', message: 'Enter a valid email address' },
      ],
    },
    {
      name: 'portfolioUrl',
      label: 'Portfolio URL',
      type: 'text',
      section: 'identity',
      defaultValue: 'anand',
      placeholder: 'https://example.com',
      validation: [{ kind: 'url', message: 'Enter a valid URL' }],
    },
    {
      name: 'employeeCode',
      label: 'Employee code',
      type: 'text',
      section: 'identity',
      placeholder: 'EMP-1234',
      validation: [
        {
          kind: 'pattern',
          value: '^EMP-[0-9]{4}$',
          message: 'Use the format EMP-1234',
        },
      ],
    },
    {
      name: 'globalSearch',
      label: 'Search',
      type: 'search',
      section: 'identity',
      placeholder: 'Search records...',
    },
    {
      name: 'age',
      label: 'Age',
      type: 'number',
      section: 'identity',
      placeholder: '30',
      validation: [
        { kind: 'isNumber', message: 'Age must be a number' },
        { kind: 'integer', message: 'Age must be a whole number' },
        { kind: 'range', min: 18, max: 65, message: 'Age must be between 18 and 65' },
      ],
    },
    {
      name: 'salaryTarget',
      label: 'Salary target',
      type: 'number',
      section: 'identity',
      validation: [
        { kind: 'positive', message: 'Salary target must be positive' },
        { kind: 'max', value: 500000, message: 'Keep this under 500000' },
      ],
    },
    {
      name: 'bio',
      label: 'Bio',
      type: 'textarea',
      section: 'identity',
      placeholder: 'Short profile...',
      validation: [{ kind: 'max', value: 240, message: 'Bio must be 240 characters or less' }],
      ui: {
        helperText: 'Textarea with a wider column span.',
        colSpan: { initial: 1, md: 2, xl: 3 },
      },
    },
    {
      name: 'role',
      label: 'Role',
      type: 'select',
      section: 'choices',
      placeholder: 'Select role...',
      defaultValue: 'editor',
      options: [
        { label: 'Admin', value: 'admin' },
        { label: 'Editor', value: 'editor' },
        { label: 'Viewer', value: 'viewer' },
      ],
      validation: [
        { kind: 'required', message: 'Role is required' },
        { kind: 'oneOf', value: ['admin', 'editor', 'viewer'], message: 'Choose a listed role' },
      ],
    },
    {
      name: 'employmentType',
      label: 'Employment type',
      type: 'radio',
      section: 'choices',
      defaultValue: 'full-time',
      options: [
        { label: 'Full-time', value: 'full-time' },
        { label: 'Part-time', value: 'part-time' },
        { label: 'Contractor', value: 'contractor' },
      ],
      validation: [{ kind: 'required', message: 'Employment type is required' }],
    },
    {
      name: 'departments',
      label: 'Departments',
      type: 'multiselect',
      section: 'choices',
      defaultValue: ['eng', 'product'],
      placeholder: 'Select departments...',
      options: [
        { label: 'Engineering', value: 'eng' },
        { label: 'Product', value: 'product' },
        { label: 'Design', value: 'design' },
        { label: 'Support', value: 'support' },
      ],
      validation: [{ kind: 'required', message: 'Choose at least one department' }],
    },
    {
      name: 'projectAccess',
      label: 'Project access',
      type: 'duallist',
      section: 'choices',
      defaultValue: ['alpha'],
      options: [
        { label: 'Project Alpha', value: 'alpha' },
        { label: 'Project Beacon', value: 'beacon' },
        { label: 'Project Core', value: 'core' },
        { label: 'Project Delta', value: 'delta' },
      ],
      validationMode: 'onChange',
      validation: [{ kind: 'required', message: 'Assign at least one project' }],
      ui: {
        autoMove: true,
        leftLabel: 'Available projects',
        rightLabel: 'Assigned projects',
        colSpan: 2,
      },
    },
    {
      name: 'newsletter',
      label: 'Subscribe to newsletter',
      type: 'checkbox',
      section: 'choices',
      defaultValue: true,
    },
    {
      name: 'notifications',
      label: 'Enable notifications',
      type: 'switch',
      section: 'choices',
      defaultValue: false,
    },
    {
      name: 'managerApproval',
      label: 'Manager approval required',
      type: 'checkbox',
      section: 'conditional',
      defaultValue: false,
      ui: {
        helperText:
          'Turn this on to reveal an equals-based conditional field and hide a notEquals field.',
      },
    },
    {
      name: 'managerName',
      label: 'Manager name',
      type: 'text',
      section: 'conditional',
      placeholder: 'Grace Hopper',
      // when supports exactly one of: equals, notEquals, in, notIn.
      // equals example: show this field only when managerApproval === true.
      when: { field: 'managerApproval', equals: true },
      validation: [{ kind: 'required', message: 'Manager name is required when approval is on' }],
    },
    {
      name: 'selfApprovalReason',
      label: 'Self approval reason',
      type: 'textarea',
      section: 'conditional',
      // notEquals example: show this field when managerApproval !== true.
      when: { field: 'managerApproval', notEquals: true },
      placeholder: 'Why no manager approval is needed...',
    },
    {
      name: 'adminAccessReason',
      label: 'Admin access reason',
      type: 'textarea',
      section: 'conditional',
      // in example: show this field when role is one of the listed values.
      when: { field: 'role', in: ['admin', 'editor'] },
      placeholder: 'Why elevated access is needed...',
      validation: [{ kind: 'required', message: 'Explain why elevated access is needed' }],
    },
    {
      name: 'viewerNotes',
      label: 'Viewer notes',
      type: 'textarea',
      section: 'conditional',
      // notIn example: show this field when role is not in the listed values.
      when: { field: 'role', notIn: ['admin', 'editor'] },
      placeholder: 'Notes for viewer access...',
    },
    {
      name: 'readOnlyReference',
      label: 'Read-only reference',
      type: 'text',
      section: 'states',
      defaultValue: 'REF-LOCKED-001',
      readOnly: true,
    },
    {
      name: 'disabledReason',
      label: 'Disabled reason',
      type: 'text',
      section: 'states',
      defaultValue: 'Disabled by schema',
      disabled: true,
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

export default function FullFormSchemaPage() {
  const [submittedValues, setSubmittedValues] = useState<FormValues | null>(null);

  return (
    <main className="min-h-screen bg-background p-6">
      <div className="mx-auto max-w-[960px]">
        <div className="mb-5 border-b border-border pb-4">
          <h1 className="text-xl font-semibold text-default">Full Form Schema</h1>
          <p className="mt-1 text-sm text-subtle">
            Single schema covering every form option, field type, validation style, and conditional
            display mode.
          </p>
        </div>

        <div className="space-y-6">
          <Form
            schema={fullFormSchema}
            onSubmit={(values) => setSubmittedValues(values)}
            onCancel={() => setSubmittedValues(null)}
            onReset="auto"
            resetLabel="Reset full schema"
          />
          {submittedValues && (
            <div>
              <ValuesPanel values={submittedValues} />
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
