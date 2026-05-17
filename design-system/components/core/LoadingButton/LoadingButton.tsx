import { Loader2 } from 'lucide-react';
import { forwardRef } from 'react';
import { cn } from '@/utils';
import { Button, type ButtonProps } from '../Button';

export interface LoadingButtonProps extends ButtonProps {
  isLoading?: boolean;
}

export const LoadingButton = forwardRef<HTMLButtonElement, LoadingButtonProps>(
  ({ isLoading, children, isDisabled, className, ...props }, ref) => (
    <Button
      ref={ref}
      {...props}
      isDisabled={isDisabled || isLoading}
      className={cn('relative gap-2', className)}
    >
      {isLoading && <Loader2 className="h-4 w-4 animate-spin" />}
      <span className={cn(isLoading && 'opacity-70')}>{children}</span>
    </Button>
  )
);

LoadingButton.displayName = 'LoadingButton';
