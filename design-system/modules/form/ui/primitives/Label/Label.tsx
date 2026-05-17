import type { ComponentProps } from 'react';
import { Label as AriaLabel } from 'react-aria-components';
import { cn } from '@/utils';

export interface LabelProps extends ComponentProps<typeof AriaLabel> {}

export function Label({ className, ...props }: LabelProps) {
  return <AriaLabel className={cn('text-sm font-medium text-default', className)} {...props} />;
}
