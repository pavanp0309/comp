import type { Meta, StoryObj } from '@storybook/react-vite';
import { useEffect, useMemo, useRef, useState } from 'react';
import { resolveResponsiveValue } from '../model/layout';
import { defineFormSchema, type FormFieldSchema, type FormSchema } from '../model/types';
import { Form } from './Form';

const demoSchema = defineFormSchema({
  id: 'form-demo',
  title: 'Product form',
  validationMode: 'onSubmit',
  layout: {
    formDirection: 'vertical',
    columns: { base: 1, md: 2 },
    density: 'comfortable',
    rowGap: 'md',
    colGap: 'md',
  },
  fields: [
    {
      name: 'name',
      label: 'Product Name',
      type: 'text',
      placeholder: 'Enter product name',
      validation: [{ kind: 'required', message: 'Product name is required' }],
      ui: {
        colSpan: { base: 1, md: 2 },
      },
    },
    {
      name: 'category',
      label: 'Category',
      type: 'select',
      options: [
        { label: 'Electronics', value: 'electronics' },
        { label: 'Furniture', value: 'furniture' },
      ],
    },
    {
      name: 'plan',
      label: 'Plan',
      type: 'radio',
      defaultValue: 'starter',
      options: [
        { label: 'Starter', value: 'starter' },
        { label: 'Pro', value: 'pro' },
      ],
    },
    {
      name: 'isActive',
      label: 'Active',
      type: 'switch',
      defaultValue: true,
    },
  ],
});

const overviewCode = `import { defineFormSchema, Form, type FormValues } from '@d4ai/x1compoenents/form';

const productFormSchema = defineFormSchema({
  id: 'product-form',
  title: 'Product form',
  validationMode: 'onSubmit',
  layout: {
    formDirection: 'vertical',
    columns: { base: 1, md: 2 },
    density: 'comfortable',
    rowGap: 'md',
    colGap: 'md',
  },
  fields: [
    {
      name: 'name',
      label: 'Product Name',
      type: 'text',
      placeholder: 'Enter product name',
      validation: [{ kind: 'required', message: 'Product name is required' }],
      ui: { colSpan: { base: 1, md: 2 } },
    },
    {
      name: 'category',
      label: 'Category',
      type: 'select',
      options: [
        { label: 'Electronics', value: 'electronics' },
        { label: 'Furniture', value: 'furniture' },
      ],
    },
    {
      name: 'isActive',
      label: 'Active',
      type: 'switch',
      defaultValue: true,
    },
  ],
});

export function ProductFormExample() {
  const handleSubmit = (values: FormValues) => {
    console.log(values);
  };

  return <Form schema={productFormSchema} onSubmit={handleSubmit} />;
}`;

function formatObjectForSource(value: unknown) {
  return JSON.stringify(value, null, 2).replace(/^(\s*)"([^"]+)":/gm, '$1$2:');
}

function createFormExampleCode({
  schema,
  schemaName,
  componentName,
  formProps = '',
  extraSetup = '',
}: {
  schema: FormSchema;
  schemaName: string;
  componentName: string;
  formProps?: string;
  extraSetup?: string;
}) {
  const setup = extraSetup ? `${extraSetup}\n\n` : '';
  const props = formProps ? ` ${formProps}` : '';

  return `import { defineFormSchema, Form, type FormValues } from '@d4ai/x1compoenents/form';

const ${schemaName} = defineFormSchema(${formatObjectForSource(schema)});

export function ${componentName}() {
  ${setup}const handleSubmit = (values: FormValues) => {
    console.log(values);
  };

  return <Form schema={${schemaName}} onSubmit={handleSubmit}${props} />;
}`;
}

const responsiveColumnsSchema = defineFormSchema({
  id: 'event-registration-responsive-columns',
  title: 'Event registration',
  layout: {
    formDirection: 'vertical',
    columns: { base: 1, md: 2, lg: 3 },
    density: 'comfortable',
    rowGap: 'md',
    colGap: 'md',
  },
  fields: [
    {
      name: 'attendeeName',
      label: 'Attendee name',
      type: 'text',
      placeholder: 'Taylor Morgan',
      validation: [{ kind: 'required', message: 'Attendee name is required' }],
      ui: { colSpan: { base: 1, md: 2, lg: 3 } },
    },
    {
      name: 'ticketType',
      label: 'Ticket type',
      type: 'select',
      defaultValue: 'general',
      options: [
        { label: 'General', value: 'general' },
        { label: 'Workshop', value: 'workshop' },
        { label: 'VIP', value: 'vip' },
      ],
    },
    {
      name: 'seatCount',
      label: 'Seats',
      type: 'number',
      placeholder: '2',
    },
    {
      name: 'mealPreference',
      label: 'Meal preference',
      type: 'radio',
      defaultValue: 'standard',
      options: [
        { label: 'Standard', value: 'standard' },
        { label: 'Vegetarian', value: 'vegetarian' },
      ],
    },
    {
      name: 'accessibilityNotes',
      label: 'Accessibility notes',
      type: 'textarea',
      placeholder: 'Share any access needs...',
      ui: { colSpan: { base: 1, md: 2, lg: 3 } },
    },
    {
      name: 'newsletter',
      label: 'Send event updates',
      type: 'checkbox',
      defaultValue: true,
    },
  ],
});

const horizontalSchema = defineFormSchema({
  id: 'support-ticket-horizontal',
  title: 'Support ticket',
  layout: {
    formDirection: 'horizontal',
    columns: { base: 1, md: 2, lg: 3 },
    density: 'compact',
    rowGap: 'sm',
    colGap: 'md',
  },
  fields: [
    {
      name: 'subject',
      label: 'Subject',
      type: 'text',
      placeholder: 'Login issue',
      validation: [{ kind: 'required', message: 'Subject is required' }],
      ui: { colSpan: { base: 1, md: 2, lg: 3 } },
    },
    {
      name: 'priority',
      label: 'Priority',
      type: 'select',
      defaultValue: 'normal',
      options: [
        { label: 'Low', value: 'low' },
        { label: 'Normal', value: 'normal' },
        { label: 'Urgent', value: 'urgent' },
      ],
    },
    {
      name: 'channel',
      label: 'Preferred channel',
      type: 'radio',
      defaultValue: 'email',
      options: [
        { label: 'Email', value: 'email' },
        { label: 'Phone', value: 'phone' },
      ],
    },
    {
      name: 'notifyRequester',
      label: 'Notify requester',
      type: 'switch',
      defaultValue: true,
    },
  ],
});

const fieldColSpanSchema = defineFormSchema({
  id: 'profile-layout-col-spans',
  title: 'Profile layout',
  layout: {
    formDirection: 'vertical',
    columns: { base: 1, md: 2, lg: 3 },
    density: 'comfortable',
    rowGap: 'md',
    colGap: 'md',
  },
  fields: [
    {
      name: 'displayName',
      label: 'Display name',
      type: 'text',
      placeholder: 'Maya Chen',
      ui: { colSpan: { base: 1, md: 2, lg: 3 } },
    },
    {
      name: 'jobTitle',
      label: 'Job title',
      type: 'text',
      placeholder: 'Design lead',
    },
    {
      name: 'timezone',
      label: 'Timezone',
      type: 'select',
      defaultValue: 'pst',
      options: [
        { label: 'Pacific', value: 'pst' },
        { label: 'Eastern', value: 'est' },
        { label: 'UTC', value: 'utc' },
      ],
    },
    {
      name: 'visibility',
      label: 'Visibility',
      type: 'radio',
      defaultValue: 'team',
      options: [
        { label: 'Team', value: 'team' },
        { label: 'Company', value: 'company' },
      ],
      ui: { colSpan: { base: 1, md: 2, lg: 1 } },
    },
    {
      name: 'bio',
      label: 'Bio',
      type: 'textarea',
      placeholder: 'Short internal profile summary...',
      ui: { colSpan: { base: 1, md: 2, lg: 3 } },
    },
  ],
});

const verticalSingleColumnSchema = defineFormSchema({
  id: 'billing-contact-single-column',
  title: 'Billing contact',
  layout: {
    formDirection: 'vertical',
    columns: 1,
    density: 'comfortable',
    rowGap: 'md',
    colGap: 'md',
  },
  fields: [
    {
      name: 'contactName',
      label: 'Contact name',
      type: 'text',
      placeholder: 'Ada Lovelace',
      validation: [{ kind: 'required', message: 'Contact name is required' }],
    },
    {
      name: 'billingEmail',
      label: 'Billing email',
      type: 'text',
      placeholder: 'billing@example.com',
      validation: [{ kind: 'email', message: 'Enter a valid email address' }],
    },
    {
      name: 'notes',
      label: 'Invoice notes',
      type: 'textarea',
      placeholder: 'Add billing instructions...',
    },
  ],
});

const compactDensitySchema = defineFormSchema({
  id: 'team-invite-compact',
  title: 'Team invite',
  layout: {
    formDirection: 'horizontal',
    columns: { base: 1, md: 2 },
    density: 'compact',
    rowGap: 'sm',
    colGap: 'lg',
  },
  fields: [
    {
      name: 'email',
      label: 'Email',
      type: 'text',
      placeholder: 'teammate@example.com',
      validation: [{ kind: 'email', message: 'Enter a valid email address' }],
    },
    {
      name: 'role',
      label: 'Role',
      type: 'select',
      defaultValue: 'editor',
      options: [
        { label: 'Admin', value: 'admin' },
        { label: 'Editor', value: 'editor' },
        { label: 'Viewer', value: 'viewer' },
      ],
    },
    {
      name: 'sendInvite',
      label: 'Send invite email',
      type: 'checkbox',
      defaultValue: true,
    },
  ],
});

const sectionedSchema = defineFormSchema({
  id: 'campaign-launch-sectioned',
  title: 'Campaign launch',
  sections: [
    {
      id: 'campaign',
      title: 'Campaign',
      description: 'Core campaign details and launch metadata.',
      columns: { base: 1, md: 2 },
    },
    {
      id: 'audience',
      title: 'Audience',
      description: 'Targeting and rollout related settings.',
      columns: { base: 1, md: 3 },
      density: 'compact',
    },
  ],
  fields: [
    {
      name: 'campaignName',
      label: 'Campaign name',
      type: 'text',
      section: 'campaign',
      placeholder: 'Spring launch',
      validation: [{ kind: 'required', message: 'Campaign name is required' }],
    },
    {
      name: 'landingPage',
      label: 'Landing page',
      type: 'text',
      section: 'campaign',
      placeholder: 'https://example.com/spring',
      validation: [{ kind: 'url', message: 'Enter a valid URL' }],
    },
    {
      name: 'audience',
      label: 'Audience',
      type: 'select',
      section: 'audience',
      defaultValue: 'customers',
      options: [
        { label: 'Customers', value: 'customers' },
        { label: 'Prospects', value: 'prospects' },
      ],
    },
    {
      name: 'channels',
      label: 'Channels',
      type: 'multiselect',
      section: 'audience',
      defaultValue: ['email'],
      options: [
        { label: 'Email', value: 'email' },
        { label: 'Paid social', value: 'paid-social' },
        { label: 'Partner', value: 'partner' },
      ],
    },
  ],
});

const conditionalReflowSchema = defineFormSchema({
  id: 'access-request-conditional',
  title: 'Access request',
  layout: {
    formDirection: 'vertical',
    columns: { base: 1, md: 2 },
    density: 'comfortable',
    rowGap: 'md',
    colGap: 'md',
  },
  actions: {
    align: 'right',
    submitLabel: 'Submit request',
  },
  fields: [
    {
      name: 'accessType',
      label: 'Access type',
      type: 'select',
      defaultValue: 'elevated',
      options: [
        { label: 'Standard', value: 'standard' },
        { label: 'Elevated', value: 'elevated' },
      ],
    },
    {
      name: 'accessScope',
      label: 'Access scope',
      type: 'select',
      defaultValue: 'project',
      options: [
        { label: 'Project', value: 'project' },
        { label: 'Workspace', value: 'workspace' },
      ],
    },
    {
      name: 'needsExpiration',
      label: 'Temporary access',
      type: 'checkbox',
      defaultValue: true,
      ui: { colSpan: { base: 1, md: 2 } },
    },
    {
      name: 'businessJustification',
      label: 'Business justification',
      type: 'textarea',
      placeholder: 'Explain why elevated access is needed',
      when: { field: 'accessType', equals: 'elevated' },
      ui: { colSpan: { base: 1, md: 2 } },
    },
    {
      name: 'expiresAt',
      label: 'Expiration date',
      type: 'text',
      placeholder: '2026-06-30',
      when: { field: 'needsExpiration', equals: true },
    },
  ],
});

const stickyActionsSchema = defineFormSchema({
  id: 'vendor-onboarding-sticky-actions',
  title: 'Vendor onboarding',
  actions: {
    align: 'right',
    sticky: true,
    submitLabel: 'Save vendor',
    submittingLabel: 'Saving...',
  },
  fields: [
    {
      name: 'vendorName',
      label: 'Vendor name',
      type: 'text',
      placeholder: 'Northwind Supplies',
      validation: [{ kind: 'required', message: 'Vendor name is required' }],
    },
    {
      name: 'taxId',
      label: 'Tax ID',
      type: 'text',
      placeholder: 'TAX-12345',
    },
    {
      name: 'description',
      label: 'Vendor notes',
      type: 'textarea',
      placeholder: 'Long form content to demonstrate sticky actions...',
      ui: { colSpan: { base: 1, md: 2 } },
    },
  ],
});

const actionAlignmentBaseSchema = defineFormSchema({
  id: 'approval-actions-base',
  title: 'Approval request',
  fields: [
    {
      name: 'requestName',
      label: 'Request name',
      type: 'text',
      placeholder: 'Q3 budget approval',
    },
    {
      name: 'requiresFinance',
      label: 'Requires finance review',
      type: 'switch',
      defaultValue: true,
    },
  ],
});

const actionsLeftSchema = defineFormSchema({
  ...actionAlignmentBaseSchema,
  id: 'approval-actions-left',
  actions: { align: 'left' },
});

const actionsBetweenSchema = defineFormSchema({
  ...actionAlignmentBaseSchema,
  id: 'approval-actions-between',
  actions: { align: 'between' },
});

const actionsRightSchema = defineFormSchema({
  ...actionAlignmentBaseSchema,
  id: 'approval-actions-right',
  actions: { align: 'right' },
});

const actionsAlignCode = `import { defineFormSchema, Form, type FormValues } from '@d4ai/x1compoenents/form';

const baseSchema = defineFormSchema({
  id: 'approval-actions-base',
  title: 'Approval request',
  fields: [
    { name: 'requestName', label: 'Request name', type: 'text' },
    { name: 'requiresFinance', label: 'Requires finance review', type: 'switch' },
  ],
});

const leftActionsSchema = defineFormSchema({
  ...baseSchema,
  id: 'approval-actions-left',
  actions: { align: 'left' },
});

const betweenActionsSchema = defineFormSchema({
  ...baseSchema,
  id: 'approval-actions-between',
  actions: { align: 'between' },
});

const rightActionsSchema = defineFormSchema({
  ...baseSchema,
  id: 'approval-actions-right',
  actions: { align: 'right' },
});

export function FormActionsAlignmentExample() {
  const handleSubmit = (values: FormValues) => {
    console.log(values);
  };

  return (
    <div className="space-y-6">
      <Form schema={leftActionsSchema} onSubmit={handleSubmit} onCancel={() => {}} />
      <Form schema={betweenActionsSchema} onSubmit={handleSubmit} onCancel={() => {}} />
      <Form schema={rightActionsSchema} onSubmit={handleSubmit} onCancel={() => {}} />
    </div>
  );
}`;

const errorSummarySchema = defineFormSchema({
  id: 'payment-error-summary',
  title: 'Payment method',
  validationMode: 'onSubmit',
  feedback: {
    errorSummary: {
      enabled: true,
      title: 'Please correct these required fields',
    },
  },
  actions: {
    align: 'right',
    submitLabel: 'Save payment method',
  },
  fields: [
    {
      name: 'cardholderName',
      label: 'Cardholder name',
      type: 'text',
      placeholder: 'Jordan Lee',
      validation: [{ kind: 'required', message: 'Cardholder name is required' }],
    },
    {
      name: 'billingEmail',
      label: 'Billing email',
      type: 'text',
      placeholder: 'billing@example.com',
      validation: [
        { kind: 'required', message: 'Billing email is required' },
        { kind: 'email', message: 'Enter a valid email address' },
      ],
    },
    {
      name: 'billingCountry',
      label: 'Billing country',
      type: 'select',
      options: [
        { label: 'United States', value: 'us' },
        { label: 'Canada', value: 'ca' },
      ],
      validation: [{ kind: 'required', message: 'Billing country is required' }],
    },
  ],
});

const readOnlySchema = defineFormSchema({
  id: 'readonly-account-details',
  title: 'Account details',
  layout: {
    formDirection: 'vertical',
    columns: { base: 1, md: 2 },
  },
  fields: [
    {
      name: 'accountName',
      label: 'Account name',
      type: 'text',
    },
    {
      name: 'tier',
      label: 'Tier',
      type: 'select',
      options: [
        { label: 'Starter', value: 'starter' },
        { label: 'Enterprise', value: 'enterprise' },
      ],
    },
    {
      name: 'ownerEmail',
      label: 'Owner email',
      type: 'text',
    },
    {
      name: 'activeContract',
      label: 'Active contract',
      type: 'switch',
    },
  ],
});

const meta = {
  title: 'Form/Form',
  component: Form,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'Form renders schema-driven fields, validation, sections, layout, and actions from a typed form schema. Define schemas with defineFormSchema before passing them to Form.',
      },
    },
  },
  args: {
    schema: demoSchema,
    onSubmit: () => {},
  },
  argTypes: {
    schema: {
      control: false,
      description: 'Typed form schema created with defineFormSchema.',
    },
    initialValues: {
      control: false,
      description: 'Optional values used to initialize the form state.',
    },
    readOnly: {
      control: 'boolean',
      description: 'Makes the full form read-only.',
    },
    onSubmit: {
      control: false,
      description: 'Callback fired with form values after successful submit.',
    },
    onCancel: {
      control: false,
      description: 'Optional cancel callback rendered in the actions area.',
    },
    onReset: {
      control: false,
      description: 'Reset behavior. Use "auto" for built-in reset handling.',
    },
  },
} satisfies Meta<typeof Form>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Overview: Story = {
  parameters: {
    docs: {
      source: {
        code: overviewCode,
      },
    },
  },
};

function ResponsiveColumnsPreview({
  schema,
  onSubmit,
}: {
  schema: FormSchema;
  onSubmit: () => void;
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [width, setWidth] = useState(760);

  useEffect(() => {
    const node = containerRef.current;
    if (!node) {
      return;
    }

    const observer = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) {
        return;
      }
      setWidth(Math.round(entry.contentRect.width));
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const responsiveColumns = useMemo(
    () =>
      resolveResponsiveValue(schema.layout?.columns, width, width < 768 ? 1 : width < 1024 ? 2 : 3),
    [schema.layout?.columns, width]
  );

  const resolvedFields = useMemo<FormFieldSchema[]>(
    () =>
      schema.fields.map((field) => {
        if (!field.ui?.colSpan) {
          return field;
        }
        return {
          ...field,
          ui: {
            ...field.ui,
            colSpan: resolveResponsiveValue(field.ui.colSpan, width, 1),
          },
        };
      }),
    [schema.fields, width]
  );

  const resolvedSchema = useMemo<FormSchema>(
    () => ({
      ...schema,
      layout: {
        ...(schema.layout ?? {}),
        columns: responsiveColumns,
      },
      fields: resolvedFields,
    }),
    [schema, responsiveColumns, resolvedFields]
  );

  return (
    <div className="space-y-3">
      <p className="text-xs text-subtle">
        Drag right edge to resize. Container width: {width}px, active columns: {responsiveColumns}
      </p>
      <div
        ref={containerRef}
        className="resize-x overflow-auto rounded-lg border border-border bg-card p-4"
        style={{ minWidth: 320, maxWidth: 1200, width: 760 }}
      >
        <Form schema={resolvedSchema} onSubmit={onSubmit} />
      </div>
    </div>
  );
}

export const ResponsiveColumns: Story = {
  render: (args) => <ResponsiveColumnsPreview schema={args.schema} onSubmit={args.onSubmit} />,
  args: {
    schema: responsiveColumnsSchema,
  },
  parameters: {
    docs: {
      source: {
        code: createFormExampleCode({
          schema: responsiveColumnsSchema,
          schemaName: 'eventRegistrationSchema',
          componentName: 'EventRegistrationFormExample',
        }),
      },
    },
  },
};

export const HorizontalFlow: Story = {
  args: {
    schema: horizontalSchema,
  },
  parameters: {
    docs: {
      source: {
        code: createFormExampleCode({
          schema: horizontalSchema,
          schemaName: 'supportTicketSchema',
          componentName: 'SupportTicketFormExample',
        }),
      },
    },
  },
};

export const FieldColSpanPatterns: Story = {
  args: {
    schema: fieldColSpanSchema,
  },
  parameters: {
    docs: {
      source: {
        code: createFormExampleCode({
          schema: fieldColSpanSchema,
          schemaName: 'profileLayoutSchema',
          componentName: 'ProfileLayoutFormExample',
        }),
      },
    },
  },
};

export const VerticalSingleColumn: Story = {
  args: {
    schema: verticalSingleColumnSchema,
  },
  parameters: {
    docs: {
      source: {
        code: createFormExampleCode({
          schema: verticalSingleColumnSchema,
          schemaName: 'billingContactSchema',
          componentName: 'BillingContactFormExample',
        }),
      },
    },
  },
};

export const CompactDensityWithCustomGaps: Story = {
  args: {
    schema: compactDensitySchema,
  },
  parameters: {
    docs: {
      source: {
        code: createFormExampleCode({
          schema: compactDensitySchema,
          schemaName: 'teamInviteSchema',
          componentName: 'TeamInviteFormExample',
        }),
      },
    },
  },
};

export const SectionedLayout: Story = {
  args: {
    schema: sectionedSchema,
  },
  parameters: {
    docs: {
      source: {
        code: createFormExampleCode({
          schema: sectionedSchema,
          schemaName: 'campaignLaunchSchema',
          componentName: 'CampaignLaunchFormExample',
        }),
      },
    },
  },
};

export const ConditionalFieldReflow: Story = {
  args: {
    schema: conditionalReflowSchema,
  },
  decorators: [
    (Story) => (
      <div className="max-w-3xl">
        <Story />
      </div>
    ),
  ],
  parameters: {
    docs: {
      source: {
        code: createFormExampleCode({
          schema: conditionalReflowSchema,
          schemaName: 'accessRequestSchema',
          componentName: 'AccessRequestFormExample',
        }),
      },
    },
  },
};

export const StickyActions: Story = {
  args: {
    schema: stickyActionsSchema,
    onCancel: () => {},
    cancelLabel: 'Discard',
  },
  parameters: {
    docs: {
      source: {
        code: createFormExampleCode({
          schema: stickyActionsSchema,
          schemaName: 'vendorOnboardingSchema',
          componentName: 'VendorOnboardingFormExample',
          formProps: 'onCancel={() => {}} cancelLabel="Discard"',
        }),
      },
    },
  },
};

export const ActionsAlignVariants: Story = {
  render: () => {
    const handleSubmit = () => {};

    return (
      <div className="space-y-6">
        <Form schema={actionsLeftSchema} onSubmit={handleSubmit} onCancel={() => {}} />
        <Form schema={actionsBetweenSchema} onSubmit={handleSubmit} onCancel={() => {}} />
        <Form schema={actionsRightSchema} onSubmit={handleSubmit} onCancel={() => {}} />
      </div>
    );
  },
  parameters: {
    docs: {
      source: {
        code: actionsAlignCode,
      },
    },
  },
};

export const ErrorSummaryFlow: Story = {
  args: {
    schema: errorSummarySchema,
  },
  parameters: {
    docs: {
      source: {
        code: createFormExampleCode({
          schema: errorSummarySchema,
          schemaName: 'paymentMethodSchema',
          componentName: 'PaymentMethodFormExample',
        }),
      },
    },
  },
};

export const ReadOnly: Story = {
  args: {
    schema: readOnlySchema,
    readOnly: true,
    initialValues: {
      accountName: 'Acme Enterprise',
      tier: 'enterprise',
      ownerEmail: 'owner@acme.test',
      activeContract: true,
    },
  },
  parameters: {
    docs: {
      source: {
        code: createFormExampleCode({
          schema: readOnlySchema,
          schemaName: 'accountDetailsSchema',
          componentName: 'ReadOnlyAccountDetailsExample',
          extraSetup: `const initialValues = {
    accountName: 'Acme Enterprise',
    tier: 'enterprise',
    ownerEmail: 'owner@acme.test',
    activeContract: true,
  } satisfies FormValues;`,
          formProps: 'readOnly initialValues={initialValues}',
        }),
      },
    },
  },
};
