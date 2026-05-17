import clsx from 'clsx';
import type React from 'react';
import type { ButtonHTMLAttributes, ComponentProps, ReactElement, ReactNode } from 'react';
import { cloneElement, isValidElement } from 'react';
import {
  Tooltip as AriaTooltip,
  Button,
  OverlayArrow,
  TooltipTrigger,
} from 'react-aria-components';

export interface ToolTipProps {
  content: string | ReactNode;
  trigger?: 'focus' | 'hover';
  element: string | ReactNode;
  tooltipClassName?: string;
  triggerClassName?: string;
  placement?: 'top' | 'bottom' | 'left' | 'right';
  offset?: number;
  delay?: number;
  closeDelay?: number;
  isDisabled?: boolean;
  shouldCloseOnPress?: boolean;
}

export const Tooltip: React.FC<ToolTipProps> = ({
  content,
  trigger = 'hover',
  element,
  tooltipClassName,
  triggerClassName,
  placement = 'top',
  isDisabled = false,
  offset = 8,
  delay = 500,
  closeDelay = 0,
  shouldCloseOnPress = false,
}) => {
  const renderTrigger = () => {
    if (typeof element === 'string') {
      return (
        <Button
          slot="trigger"
          className="outline-none border-none bg-transparent p-0 m-0 font-inherit cursor-default inline-block text-left"
        >
          {element}
        </Button>
      );
    }

    if (isValidElement(element)) {
      if (typeof element.type === 'string') {
        if (element.type === 'button') {
          const { children, className, disabled, ...buttonProps } = (
            element as ReactElement<ButtonHTMLAttributes<HTMLButtonElement>>
          ).props;
          const ariaButtonProps = buttonProps as Omit<ComponentProps<typeof Button>, 'children'>;

          return (
            <Button
              {...ariaButtonProps}
              slot="trigger"
              isDisabled={disabled}
              className={clsx(className, triggerClassName)}
            >
              {children}
            </Button>
          );
        }

        return (
          <Button
            slot="trigger"
            className={clsx(
              'bg-transparent border-none p-0 m-0 outline-none flex items-center justify-center',
              triggerClassName
            )}
          >
            {element}
          </Button>
        );
      }

      if (element.type === Button) {
        return cloneElement(element as ReactElement<{ slot?: string }>, {
          slot: 'trigger',
        });
      }

      // Custom components such as IconButton can forward `slot` down to an
      // interactive trigger, which avoids wrapping one button inside another.
      return cloneElement(element as ReactElement<{ slot?: string }>, {
        slot: 'trigger',
      });
    }

    return element;
  };

  return (
    <TooltipTrigger
      delay={delay}
      closeDelay={closeDelay}
      trigger={trigger}
      isDisabled={isDisabled}
      shouldCloseOnPress={shouldCloseOnPress}
    >
      {renderTrigger()}

      <AriaTooltip
        offset={offset}
        placement={placement}
        className={clsx(
          'group bg-soft border border-default font-sans text-xs text-primary-foreground rounded-lg drop-shadow-lg will-change-transform px-3 py-1.5 box-border z-50',
          'data-[entering]:animate-in data-[entering]:fade-in data-[entering]:zoom-in-95',
          'data-[exiting]:animate-out data-[exiting]:fade-out data-[exiting]:zoom-out-95',
          tooltipClassName
        )}
      >
        {content}
        <OverlayArrow>
          <svg
            width={8}
            height={8}
            viewBox="0 0 8 8"
            role="img"
            aria-label="Tooltip arrow"
            className={clsx(
              'block fill-soft stroke-default',
              'group-data-[placement=top]:rotate-0',
              'group-data-[placement=bottom]:rotate-180',
              'group-data-[placement=left]:-rotate-90',
              'group-data-[placement=right]:rotate-90'
            )}
          >
            <title>Tooltip arrow</title>
            <path d="M0 0 L4 4 L8 0" />
          </svg>
        </OverlayArrow>
      </AriaTooltip>
    </TooltipTrigger>
  );
};

// Backward-compatible alias with original external naming.
export const ToolTip = Tooltip;
