import { X } from 'lucide-react';
import React, { useState } from 'react';
import { Button } from 'react-aria-components';

type AlertVariant = 'primary' | 'success' | 'error' | 'warning' | 'info' | 'light' | 'dark';

const variantConfig: Record<AlertVariant, { tinted: string; solid: string }> = {
  primary: {
    tinted:
      'bg-[color-mix(in_oklab,var(--color-primary)_25%,transparent)] border-[var(--color-primary)] text-[var(--color-primary)]',
    solid: 'bg-[var(--color-primary)] border-[var(--color-primary)] text-card',
  },
  success: {
    tinted:
      'bg-[color-mix(in_oklab,var(--color-success)_25%,transparent)] border-[var(--color-success)] text-[var(--color-success)]',
    solid: 'bg-[var(--color-success)] border-[var(--color-success)] text-card',
  },
  error: {
    tinted:
      'bg-[color-mix(in_oklab,var(--color-error)_25%,transparent)] border-[var(--color-error)] text-[var(--color-error)]',
    solid: 'bg-[var(--color-error)] border-[var(--color-error)] text-card',
  },
  warning: {
    tinted:
      'bg-[color-mix(in_oklab,var(--color-warning)_25%,transparent)] border-[var(--color-warning)] text-[var(--color-warning)]',
    solid: 'bg-[var(--color-warning)] border-[var(--color-warning)] text-card',
  },
  info: {
    tinted:
      'bg-[color-mix(in_oklab,var(--color-info)_25%,transparent)] border-[var(--color-info)] text-[var(--color-info)]',
    solid: 'bg-[var(--color-info)] border-[var(--color-info)] text-card',
  },
  light: {
    tinted:
      'bg-[color-mix(in_oklab,var(--color-inverse)_10%,transparent)] border-[color-mix(in_oklab,var(--color-inverse)_25%,transparent)] text-[var(--color-inverse)]',
    solid:
      'bg-[color-mix(in_oklab,var(--color-inverse)_50%,transparent)] border-[color-mix(in_oklab,var(--color-inverse)_25%,transparent)] text-card',
  },
  dark: {
    tinted:
      'bg-[color-mix(in_oklab,var(--color-inverse)_30%,transparent)] border-[color-mix(in_oklab,var(--color-inverse)_25%,transparent)] text-[var(--color-inverse)]',
    solid:
      'bg-[color-mix(in_oklab,var(--color-inverse)_80%,transparent)] border-[color-mix(in_oklab,var(--color-inverse)_25%,transparent)] text-card',
  },
};

export interface AlertProps {
  variant: AlertVariant;
  title: string;
  description?: string;
  onClose?: () => void;
  icon?: React.ElementType;
  hasBorder?: boolean;
  isSolid?: boolean;
  footerText?: string;
  action?: {
    label: string;
    onClick: () => void;
  };
}

export const Alert = React.forwardRef<HTMLDivElement, AlertProps>(
  (
    {
      variant,
      title,
      description,
      footerText,
      icon: Icon,
      onClose,
      hasBorder = false,
      isSolid = false,
      action,
      ...props
    },
    ref
  ) => {
    const config = variantConfig[variant] || variantConfig.info;
    const [isVisible, setIsVisible] = useState(false);
    const [isRemoved, setIsRemoved] = useState(false);

    const activeClasses = isSolid ? config.solid : config.tinted;

    React.useEffect(() => {
      const timer = setTimeout(() => setIsVisible(true), 10);
      return () => clearTimeout(timer);
    }, []);

    const handleDismiss = () => {
      setIsVisible(false);
      setTimeout(() => {
        setIsRemoved(true);
        if (onClose) onClose();
      }, 300);
    };

    if (isRemoved) return null;

    return (
      <div
        ref={ref}
        role="alert"
        className={`
        h-max w-full min-h-fit flex flex-col p-4 rounded-lg transition-all duration-300 ease-out 
        ${activeClasses}
        ${!hasBorder ? '!border-none' : 'border'}
        ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2'}
      `}
        {...props}
      >
        <div className="flex items-center gap-3">
          {Icon && <Icon className={`h-5 w-5 flex-shrink-0 ${isSolid ? 'text-card' : ''}`} />}

          <div className="flex-1">
            <h3
              className={`text-sm font-sans leading-none ${footerText ? 'font-bold' : 'font-medium'}`}
            >
              {title}
            </h3>
          </div>

          {onClose && (
            <Button
              aria-label="Dismiss alert"
              onPress={handleDismiss}
              className={`p-1.5 -mr-1 rounded-md outline-none transition-colors flex-shrink-0 cursor-pointer
              ${isSolid ? 'hover:bg-card text-card' : 'hover:bg-input text-subtle'}`}
            >
              <X className="h-5 w-5" />
            </Button>
          )}
        </div>

        {description && (
          <div
            className={`mt-2 text-sm font-secondary ${isSolid ? 'text-card' : 'opacity-90'} ${Icon ? 'pl-8' : ''}`}
          >
            {description}
          </div>
        )}

        {footerText ? (
          // Footer Text is enabled (Show border + text)
          <div
            className={`mt-3 pt-3 border-t text-xs ${isSolid ? 'border-text-card text-card' : 'border-input'} ${Icon ? 'ml-8' : ''}`}
          >
            {footerText}
          </div>
        ) : action ? (
          // No Footer Text, but Action Button is enabled
          <div className={`mt-3 ${Icon ? 'ml-8' : ''}`}>
            <Button
              onPress={action.onClick}
              style={{
                backgroundColor: 'var(--btn-bg)',
              }}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-all
              hover:brightness-95 active:brightness-90
              ${isSolid ? 'text-default' : 'text-current'}
            `}
            >
              {action.label}
            </Button>
          </div>
        ) : null}
      </div>
    );
  }
);
