import { useSyncExternalStore } from 'react';
import { Button as AriaButton } from 'react-aria-components';
import {
  useFormMetaContext,
  useFormStoreContext,
} from '@/modules/form/model/runtime/useFormContext';
import type { FormActionsAlign, FormActionsConfig } from '@/modules/form/model/types';
import { cn } from '@/utils';

interface FormActionsProps {
  actions?: FormActionsConfig;
  onCancel?: () => void;
  cancelLabel?: string;
  onReset?: () => void;
  resetLabel?: string;
}

function actionAlignClass(align: FormActionsAlign) {
  if (align === 'left') return 'justify-start';
  if (align === 'between') return 'justify-between';
  return 'justify-end';
}

export function FormActions({
  actions,
  onCancel,
  cancelLabel = 'Cancel',
  onReset,
  resetLabel = 'Reset',
}: FormActionsProps) {
  const { readOnly } = useFormMetaContext();
  const store = useFormStoreContext();
  const isSubmitting = useSyncExternalStore(
    store.subscribe,
    () => store.getState().isSubmitting,
    () => false
  );

  if (readOnly) return null;

  const align = actions?.align ?? 'right';
  const isSticky = actions?.sticky ?? false;
  const submitText = actions?.submitLabel ?? 'Submit';
  const submittingText = actions?.submittingLabel ?? 'Submitting…';

  return (
    <div
      className={cn(
        'mt-6 flex items-center gap-2',
        actionAlignClass(align),
        isSticky &&
          'sticky bottom-0 z-10 border-t border-border bg-background py-3 backdrop-blur-sm'
      )}
      data-form-actions
      data-sticky={isSticky || undefined}
      data-align={align}
    >
      {onReset && (
        <AriaButton
          type="button"
          className="inline-flex cursor-pointer items-center rounded-md border border-border bg-muted px-4 py-2 text-sm font-medium text-default transition data-[hovered]:opacity-90 data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50"
          isDisabled={isSubmitting}
          onPress={onReset}
        >
          {resetLabel}
        </AriaButton>
      )}
      {onCancel && (
        <AriaButton
          type="button"
          className="inline-flex cursor-pointer items-center rounded-md border border-border bg-muted px-4 py-2 text-sm font-medium text-default transition data-[hovered]:opacity-90 data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50"
          isDisabled={isSubmitting}
          onPress={onCancel}
        >
          {cancelLabel}
        </AriaButton>
      )}
      <AriaButton
        type="submit"
        className="inline-flex cursor-pointer items-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition data-[hovered]:opacity-90 data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50"
        isDisabled={isSubmitting}
      >
        {isSubmitting ? submittingText : submitText}
      </AriaButton>
    </div>
  );
}
