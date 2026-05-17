import type { FormValues } from '@d4ai/x1compoenents/form';
import { defineFormSchema, Form } from '@d4ai/x1compoenents/form';
import { ShieldCheck, User } from 'lucide-react';
import { Section } from '../shared';

export function FormDemo() {
  const PROFILE_FORM_SCHEMA = defineFormSchema({
    id: 'user-profile-form',
    fields: [
      {
        name: 'fullName',
        label: 'Full Name',
        type: 'text',
        placeholder: 'John Doe',
        validation: { required: true },
      },
      {
        name: 'email',
        label: 'Email Address',
        type: 'email',
        placeholder: 'john@example.com',
        validation: { required: true, pattern: '^\\S+@\\S+\\.\\S+$' },
      },
      {
        name: 'role',
        label: 'Company Role',
        type: 'select',
        options: [
          { label: 'Developer', value: 'dev' },
          { label: 'Designer', value: 'design' },
          { label: 'Manager', value: 'pm' },
        ],
      },
      {
        name: 'bio',
        label: 'Short Bio',
        type: 'textarea',
        placeholder: 'Tell us a bit about yourself...',
      },
    ],
    actions: { submitLabel: 'Save Profile' },
  });

  const PROFILE_FORM_PROPS = {
    schema: PROFILE_FORM_SCHEMA,
    initialValues: { role: 'dev' },
    cancelLabel: 'Discard Changes',
    resetLabel: 'Clear Form',
    onReset: 'auto' as const,
    onSubmit: async (values: FormValues) => {
      console.log('Form Submitted:', values);
      await new Promise((resolve) => setTimeout(resolve, 1000));
      alert('Profile updated successfully!');
    },
    onCancel: () => console.log('Form interaction cancelled'),
  };

  return (
    <div className="p-8 bg-white border border-slate-200 rounded-2xl shadow-sm flex flex-col gap-12">
      <Section
        title="Schema-Driven Form"
        description="Props passed entirely from a single config object."
      >
        <div className="max-w-2xl bg-slate-50/50 border border-slate-100 p-8 rounded-3xl">
          <div className="flex items-center gap-3 mb-8 pb-4 border-b border-slate-100">
            <div className="p-2 bg-white rounded-lg shadow-sm border border-slate-200">
              <User className="w-5 h-5 text-indigo-500" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-800">Account Information</h3>
            </div>
          </div>

          <Form {...PROFILE_FORM_PROPS}>
            <div className="p-3 bg-amber-50 border border-amber-100 rounded-lg flex gap-2 mt-4">
              <ShieldCheck className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <p className="text-[11px] text-amber-800 leading-relaxed">
                By clicking "Save Profile", you verify that the information above is accurate.
              </p>
            </div>
          </Form>
        </div>
      </Section>
    </div>
  );
}
