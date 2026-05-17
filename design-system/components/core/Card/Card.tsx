import type { ComponentProps } from 'react';
import { cn } from '@/utils';

type Variant = 'elevated' | 'outlined' | 'flat' | 'ghost';
type Radius = 'none' | 'sm' | 'md' | 'lg' | 'xl';
type Align = 'start' | 'center' | 'end' | 'between';

const variantStyles: Record<Variant, string> = {
  elevated: 'bg-card border border-subtle shadow-md',
  outlined: 'bg-card border border-border',
  flat: 'bg-muted',
  ghost: 'bg-transparent',
};

const radiusStyles: Record<Radius, string> = {
  none: 'rounded-none',
  sm: 'rounded-md',
  md: 'rounded-lg',
  lg: 'rounded-xl',
  xl: 'rounded-2xl',
};

const alignStyles: Record<Align, string> = {
  start: 'justify-start',
  center: 'justify-center',
  end: 'justify-end',
  between: 'justify-between',
};

export interface CardProps extends ComponentProps<'div'> {
  /** Surface style. @default 'elevated' */
  variant?: Variant;
  /** Corner rounding. @default 'lg' */
  radius?: Radius;
}

import { forwardRef } from 'react';

export const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant = 'elevated', radius = 'lg', ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          'flex flex-col overflow-hidden',
          variantStyles[variant],
          radiusStyles[radius],
          className
        )}
        {...props}
      />
    );
  }
);

Card.displayName = 'Card';

// CardHeader

export type CardHeaderProps = ComponentProps<'div'>;

export const CardHeader = forwardRef<HTMLDivElement, CardHeaderProps>(
  ({ className, ...props }, ref) => {
    return <div ref={ref} className={cn('px-5 pt-5', className)} {...props} />;
  }
);

CardHeader.displayName = 'CardHeader';

// CardTitle

export type CardTitleProps = ComponentProps<'h3'>;

export const CardTitle = forwardRef<HTMLHeadingElement, CardTitleProps>(
  ({ className, ...props }, ref) => {
    return (
      <h3
        ref={ref}
        className={cn('text-base font-semibold leading-snug text-default', className)}
        {...props}
      />
    );
  }
);

CardTitle.displayName = 'CardTitle';

// CardDescription

export type CardDescriptionProps = ComponentProps<'p'>;

export const CardDescription = forwardRef<HTMLParagraphElement, CardDescriptionProps>(
  ({ className, ...props }, ref) => {
    return <p ref={ref} className={cn('text-sm text-subtle', className)} {...props} />;
  }
);

CardDescription.displayName = 'CardDescription';

// CardContent

export interface CardContentProps extends ComponentProps<'div'> {
  /** Removes padding — use for full-bleed charts or images. @default false */
  flush?: boolean;
}

export const CardContent = forwardRef<HTMLDivElement, CardContentProps>(
  ({ className, flush = false, ...props }, ref) => {
    return <div ref={ref} className={cn('flex-1', !flush && 'px-5 py-4', className)} {...props} />;
  }
);

CardContent.displayName = 'CardContent';

// CardFooter

export interface CardFooterProps extends ComponentProps<'div'> {
  /** Horizontal alignment of children. @default 'end' */
  align?: Align;
  /** Adds a top border separator. @default false */
  divided?: boolean;
}

export const CardFooter = forwardRef<HTMLDivElement, CardFooterProps>(
  ({ className, align = 'end', divided = false, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          'flex items-center gap-3 px-5 pb-5 pt-3',
          alignStyles[align],
          divided && 'border-t border-border',
          className
        )}
        {...props}
      />
    );
  }
);

CardFooter.displayName = 'CardFooter';
