import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import type { FormSchema } from '../model/types';
import { Form } from './Form';

const schema: FormSchema = {
  id: 'form-test',
  title: 'Product form',
  validationMode: 'onSubmit',
  fields: [
    {
      name: 'requestToken',
      label: 'Request token',
      type: 'hidden',
      defaultValue: 'uuid-1234',
    },
    {
      name: 'name',
      label: 'Product Name',
      type: 'text',
      placeholder: 'Enter product name',
      validation: [{ kind: 'required', message: 'Product name is required' }],
    },
    {
      name: 'category',
      label: 'Category',
      type: 'select',
      placeholder: 'Select category...',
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
  ],
};

describe('form/Form', () => {
  it('shows validation error and submits after fixing input', async () => {
    const onSubmit = vi.fn();
    const user = userEvent.setup();

    render(<Form schema={schema} onSubmit={onSubmit} />);

    const submit = screen.getByRole('button', { name: 'Submit' });
    await user.click(submit);
    expect(screen.getByText('Product name is required')).toBeInTheDocument();

    await user.type(screen.getByRole('textbox', { name: 'Product Name' }), 'Wireless Mouse');
    await user.click(screen.getByRole('radio', { name: 'Pro' }));
    await user.click(submit);

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledTimes(1);
    });
    expect(onSubmit).toHaveBeenCalledWith(
      expect.objectContaining({
        requestToken: 'uuid-1234',
        name: 'Wireless Mouse',
        plan: 'pro',
      })
    );
  });

  it('applies horizontal form flow: inline labels and field colSpan classes', () => {
    const horizontalSchema: FormSchema = {
      ...schema,
      id: 'form-test-horizontal',
      layout: {
        formDirection: 'horizontal',
        columns: { base: 1, md: 2, lg: 3 },
        density: 'compact',
      },
      fields: schema.fields.map((field) =>
        field.name === 'name' ? { ...field, ui: { colSpan: { base: 1, md: 2, lg: 3 } } } : field
      ),
    };

    render(<Form schema={horizontalSchema} onSubmit={() => {}} />);

    const form = screen.getByRole('button', { name: 'Submit' }).closest('form');
    expect(form).not.toBeNull();
    expect(form?.querySelector('[data-form-direction="horizontal"]')).toBeInTheDocument();

    // Label rendered inside the fixed-width left column (w-40 div)
    const label = screen.getByText(/Product Name/);
    expect(label.tagName).toBe('LABEL');
    expect(label.closest('.w-40')).toBeInTheDocument();

    // colSpan classes still applied on the outer field wrapper
    const nameField = form?.querySelector('[data-form-field="name"]');
    expect(nameField?.className).toContain('col-span-1');
    expect(nameField?.className).toContain('md:col-span-2');
    expect(nameField?.className).toContain('lg:col-span-3');
  });

  it('renders horizontal form with label as sibling to input (flex layout)', () => {
    const horizontalSchema: FormSchema = {
      ...schema,
      id: 'form-test-horizontal-inline',
      layout: { formDirection: 'horizontal' },
    };

    render(<Form schema={horizontalSchema} onSubmit={() => {}} />);

    const label = screen.getByText(/Product Name/);
    expect(label.tagName).toBe('LABEL');
    // Label is in the w-40 column; its sibling flex container holds the input
    const labelColumn = label.closest('.w-40');
    expect(labelColumn).toBeInTheDocument();
    expect(labelColumn?.nextElementSibling?.className).toContain('flex-1');
  });

  it('renders configured sections with section-specific layout', () => {
    const sectionedSchema: FormSchema = {
      ...schema,
      id: 'form-test-sections',
      layout: {
        formDirection: 'vertical',
        columns: { base: 1, md: 2 },
      },
      sections: [
        { id: 'product', title: 'Product Details', columns: { base: 1, md: 2 } },
        { id: 'publishing', title: 'Publishing', columns: { base: 1, md: 3 } },
      ],
      fields: schema.fields.map((field) => {
        if (field.name === 'name' || field.name === 'category') {
          return { ...field, section: 'product' };
        }
        if (field.type === 'hidden') {
          return field;
        }
        return { ...field, section: 'publishing' };
      }),
    };

    render(<Form schema={sectionedSchema} onSubmit={() => {}} />);

    expect(screen.getByText('Product Details')).toBeInTheDocument();
    expect(screen.getByText('Publishing')).toBeInTheDocument();

    const submit = screen.getByRole('button', { name: 'Submit' });
    const form = submit.closest('form');
    expect(form).not.toBeNull();

    const publishingSection = form?.querySelector('[data-form-section="publishing"]');
    expect(publishingSection).toBeInTheDocument();
    const publishingGrid = publishingSection?.querySelector('.grid');
    expect(publishingGrid?.className).toContain('md:grid-cols-3');
  });

  it('renders configurable actions with sticky and align metadata', async () => {
    const user = userEvent.setup();
    const onCancel = vi.fn();

    render(
      <Form
        schema={{
          ...schema,
          id: 'form-test-actions',
          actions: {
            align: 'between',
            sticky: true,
            submitLabel: 'Save',
          },
        }}
        onSubmit={() => {}}
        onCancel={onCancel}
      />
    );

    const actions = document.querySelector('[data-form-actions]');
    expect(actions).toBeInTheDocument();
    expect(actions).toHaveAttribute('data-sticky', 'true');
    expect(actions).toHaveAttribute('data-align', 'between');
    expect(screen.getByRole('button', { name: 'Save' })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Cancel' }));
    expect(onCancel).toHaveBeenCalledTimes(1);
  });

  it('shows error summary after failed submit', async () => {
    const user = userEvent.setup();
    render(
      <Form
        schema={{
          ...schema,
          id: 'form-test-error-summary',
          feedback: {
            errorSummary: {
              enabled: true,
              title: 'Please fix the following fields',
            },
          },
        }}
        onSubmit={() => {}}
      />
    );

    await user.click(screen.getByRole('button', { name: 'Submit' }));
    expect(screen.getByText('Please fix the following fields')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Product Name:/i })).toBeInTheDocument();
  });

  it('keeps error summary hidden by default', async () => {
    const user = userEvent.setup();
    render(<Form schema={schema} onSubmit={() => {}} />);

    await user.click(screen.getByRole('button', { name: 'Submit' }));

    expect(screen.getByText('Product name is required')).toBeInTheDocument();
    expect(screen.queryByText('Please fix the following fields')).not.toBeInTheDocument();
  });

  it('marks required field labels with an error-colored asterisk', () => {
    render(<Form schema={schema} onSubmit={() => {}} />);

    const marker = document.querySelector('label[for="form-test-name"] span.text-error');
    expect(marker).toBeInTheDocument();
    expect(marker).toHaveTextContent('*');
  });

  it('validates a duallist field on change when configured at field level', async () => {
    const user = userEvent.setup();

    render(
      <Form
        schema={{
          id: 'form-test-duallist-on-change',
          validationMode: 'onSubmit',
          fields: [
            {
              name: 'departments',
              label: 'Departments',
              type: 'duallist',
              defaultValue: ['eng'],
              validationMode: 'onChange',
              options: [
                { label: 'Engineering', value: 'eng' },
                { label: 'Design', value: 'design' },
              ],
              validation: [{ kind: 'required', message: 'Select at least one department' }],
            },
          ],
        }}
        onSubmit={() => {}}
      />
    );

    const assigned = screen.getByRole('listbox', { name: 'Selected' });
    expect(assigned).toHaveTextContent('Engineering');

    await user.click(screen.getByRole('option', { name: 'Engineering' }));

    expect(screen.getByText('Select at least one department')).toBeInTheDocument();
  });

  it('passes select field placeholder from schema to the select trigger', () => {
    render(<Form schema={schema} onSubmit={() => {}} />);

    expect(screen.getByText('Select category...')).toBeInTheDocument();
  });
});
