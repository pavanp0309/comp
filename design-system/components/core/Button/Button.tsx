import type { ComponentProps, ReactNode } from 'react';
import { forwardRef } from 'react';
import { Button as AriaButton } from 'react-aria-components';
import { cn } from '@/utils';

export interface ButtonProps extends ComponentProps<typeof AriaButton> {
  /** Visual style variant of the button. */
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'destructive';
  /** Predefined button size token. */
  size?: 'xs' | 'sm' | 'md' | 'lg';
  /** Button label/content. */
  children: ReactNode;
}

const buttonVariants = {
  primary: 'bg-primary text-primary-foreground hover:opacity-90 aria-[pressed=true]:scale-[0.98]',
  secondary: 'bg-muted text-default hover:opacity-90 aria-[pressed=true]:scale-[0.98]',
  outline: 'border border-border bg-background text-subtle hover:bg-muted hover:text-soft',
  ghost: 'hover:bg-accent hover:text-default',
  destructive:
    'bg-destructive text-destructive-foreground hover:opacity-90 aria-[pressed=true]:scale-[0.98]',
} as const;

const buttonSizes = {
  xs: 'h-6 px-2 text-xs',
  sm: 'h-8 px-3 text-sm',
  md: 'h-10 px-4 py-2',
  lg: 'h-12 px-6 text-lg',
} as const;

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', children, isDisabled, ...props }, ref) => (
    <AriaButton
      ref={ref}
      isDisabled={isDisabled}
      className={cn(
        'inline-flex items-center justify-center rounded-lg font-medium transition-all duration-200 select-none cursor-pointer',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
        'disabled:pointer-events-none disabled:opacity-50',
        buttonVariants[variant],
        buttonSizes[size],
        className
      )}
      {...props}
    >
      {children}
    </AriaButton>
  )
);

Button.displayName = 'Button';
