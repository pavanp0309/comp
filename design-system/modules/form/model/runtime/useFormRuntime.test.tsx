import { act, renderHook } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import type { FormSchema } from '../types';
import { useFormRuntime } from './useFormRuntime';

const runtimeSchema: FormSchema = {
  id: 'runtime-form',
  fields: [
    {
      name: 'title',
      label: 'Title',
      type: 'text',
      validation: [{ kind: 'required', message: 'Title is required' }],
    },
  ],
};

describe('modules/form/useFormRuntime', () => {
  it('blocks submit when validation fails', async () => {
    const onSubmit = vi.fn();
    const onValidationError = vi.fn();

    const { result } = renderHook(() =>
      useFormRuntime({
        schema: runtimeSchema,
        onSubmit,
        onValidationError,
      })
    );

    await act(async () => {
      await result.current.handleSubmit();
    });

    expect(onSubmit).not.toHaveBeenCalled();
    expect(onValidationError).toHaveBeenCalledTimes(1);
    expect(result.current.store.getState().errors.title).toEqual(['Title is required']);
  });

  it('submits pruned values after passing validation', async () => {
    const onSubmit = vi.fn();

    const { result } = renderHook(() =>
      useFormRuntime({
        schema: runtimeSchema,
        initialValues: { title: 'Valid title' },
        onSubmit,
      })
    );

    await act(async () => {
      await result.current.handleSubmit();
    });

    expect(onSubmit).toHaveBeenCalledWith({ title: 'Valid title' });
  });

  it('allows a field to validate on change when the form default is on blur', () => {
    const { result } = renderHook(() =>
      useFormRuntime({
        schema: {
          ...runtimeSchema,
          validationMode: 'onBlur',
          fields: [
            {
              ...runtimeSchema.fields[0],
              validationMode: 'onChange',
              validation: [{ kind: 'min', value: 3, message: 'Title is too short' }],
            },
          ],
        },
        onSubmit: vi.fn(),
      })
    );

    act(() => {
      result.current.setValue('title', 'Hi');
    });

    expect(result.current.store.getState().errors.title).toEqual(['Title is too short']);
  });

  it('allows a field to wait for blur when the form default is on change', () => {
    const { result } = renderHook(() =>
      useFormRuntime({
        schema: {
          ...runtimeSchema,
          validationMode: 'onChange',
          fields: [
            {
              ...runtimeSchema.fields[0],
              validationMode: 'onBlur',
              validation: [{ kind: 'min', value: 3, message: 'Title is too short' }],
            },
          ],
        },
        onSubmit: vi.fn(),
      })
    );

    act(() => {
      result.current.setValue('title', 'Hi');
    });

    expect(result.current.store.getState().errors.title).toBeUndefined();

    act(() => {
      result.current.setTouched('title');
    });

    expect(result.current.store.getState().errors.title).toEqual(['Title is too short']);
  });
});
