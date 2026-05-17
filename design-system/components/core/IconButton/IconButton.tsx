import * as Icons from 'lucide-react';
import { type ComponentProps, type ReactNode, useMemo } from 'react';
import { Button as AriaButton } from 'react-aria-components';
import { cn } from '@/utils';

export type IconName = keyof typeof Icons;

export interface IconButtonProps extends Omit<ComponentProps<typeof AriaButton>, 'children'> {
  iconName?: IconName;
  icon?: ReactNode;
  label?: string;
  iconPosition?: 'left' | 'right';
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'destructive';
  size?: 'sm' | 'md' | 'lg';
  'aria-label'?: string;
}

const iconButtonVariants = {
  primary: 'bg-primary text-primary-foreground hover:opacity-90 aria-[pressed=true]:scale-[0.98]',
  secondary: 'bg-surface text-foreground hover:opacity-90 aria-[pressed=true]:scale-[0.98]',
  outline: 'border-2 border-input bg-background hover:bg-accent hover:text-accent-foreground',
  ghost: 'hover:bg-accent hover:text-accent-foreground',
  destructive:
    'bg-destructive text-destructive-foreground hover:opacity-90 aria-[pressed=true]:scale-[0.98]',
} as const;

const labelButtonSizes = {
  sm: 'h-8 px-3 text-sm',
  md: 'h-10 px-4 text-base',
  lg: 'h-12 px-6 text-lg',
} as const;

const squareButtonSizes = {
  sm: 'size-8',
  md: 'size-10',
  lg: 'size-12',
} as const;

import { forwardRef } from 'react';

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  (
    {
      className,
      iconName,
      icon,
      label,
      iconPosition = 'left',
      variant = 'ghost',
      size = 'md',
      isDisabled,
      ...props
    },
    ref
  ) => {
    const renderedIcon = useMemo(() => {
      if (icon) return icon;
      if (iconName) {
        // biome-ignore lint/performance/noDynamicNamespaceImportAccess: allow dynamic icon names
        const LucideIcon = Icons[iconName] as Icons.LucideIcon;
        return LucideIcon ? <LucideIcon className="size-4 shrink-0" /> : null;
      }
      return null;
    }, [icon, iconName]);

    return (
      <AriaButton
        ref={ref}
        isDisabled={isDisabled}
        aria-label={props['aria-label'] || label}
        className={cn(
          'inline-flex items-center justify-center rounded-lg transition-all duration-200 select-none cursor-pointer gap-2',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
          'disabled:pointer-events-none disabled:opacity-50',
          iconButtonVariants[variant],
          label ? labelButtonSizes[size] : squareButtonSizes[size],
          iconPosition === 'right' && 'flex-row-reverse',
          className
        )}
        {...props}
      >
        {renderedIcon}
        {label && <span className="truncate">{label}</span>}
      </AriaButton>
    );
  }
);

IconButton.displayName = 'IconButton';
