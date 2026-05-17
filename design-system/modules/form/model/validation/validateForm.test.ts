import { describe, expect, it } from 'vitest';
import type { FormSchema } from '../types';
import { validateForm } from './validateForm';

const schema: FormSchema = {
  id: 'product-form',
  fields: [
    {
      name: 'name',
      label: 'Name',
      type: 'text',
      validation: [{ kind: 'required', message: 'Name is required' }],
    },
    {
      name: 'price',
      label: 'Price',
      type: 'number',
      validation: [{ kind: 'min', value: 1, message: 'Price should be >= 1' }],
    },
    {
      name: 'showNotes',
      label: 'Show notes',
      type: 'switch',
      defaultValue: false,
    },
    {
      name: 'notes',
      label: 'Notes',
      type: 'textarea',
      when: {
        field: 'showNotes',
        equals: true,
      },
      validation: [{ kind: 'required', message: 'Notes are required when enabled' }],
    },
  ],
};

describe('modules/form/validateForm', () => {
  it('returns field errors for visible fields only', () => {
    const errors = validateForm(schema, {
      name: '',
      price: 0,
      showNotes: false,
      notes: '',
    });

    expect(errors.name).toEqual(['Name is required']);
    expect(errors.price).toEqual(['Price should be >= 1']);
    expect(errors.notes).toBeUndefined();
  });

  it('validates conditional field when visible', () => {
    const errors = validateForm(schema, {
      name: 'Keyboard',
      price: 20,
      showNotes: true,
      notes: '',
    });

    expect(errors.notes).toEqual(['Notes are required when enabled']);
  });
});
