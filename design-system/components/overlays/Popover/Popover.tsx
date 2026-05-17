/**
 * Popover Overlay
 *
 * Accessible popover component using react-aria-components
 *  */

import type { ReactElement, ReactNode, RefObject } from 'react';
import {
  cloneElement,
  isValidElement,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import {
  Popover as AriaPopover,
  type PopoverProps as AriaPopoverProps,
  Dialog,
  DialogTrigger,
  OverlayArrow,
} from 'react-aria-components';
import { cn } from '@/utils';

const SVG_ARROW_STYLE = { paintOrder: 'stroke' } as const;

export interface PopoverProps {
  trigger: ReactNode;
  children: ReactNode;
  className?: string;
  placement?: AriaPopoverProps['placement'];
  offset?: number;
  onOpenChange?: (isOpen: boolean) => void;
  shouldCloseOnInteractOutside?: (element: Element) => boolean;
  isOpen?: boolean;
  isKeyboardDismissDisabled?: boolean;
  showArrow?: boolean;
  shouldFlip?: boolean;
  isNonModal?: boolean;
  triggerRef?: RefObject<Element | null>;
  positioningRef?: RefObject<Element | null>;
  containerPadding?: number;
  maxHeight?: number;
  'aria-label'?: string;
  'aria-labelledby'?: string;
  'aria-describedby'?: string;
  'aria-details'?: string;
  shouldUpdatePosition?: boolean;
  shouldCloseOnScroll?: boolean;
}

export function Popover({
  trigger,
  children,
  className,
  placement = 'bottom',
  offset = 8,
  onOpenChange,
  shouldCloseOnInteractOutside,
  isOpen,
  isKeyboardDismissDisabled = false,
  showArrow = false,
  shouldFlip = true,
  isNonModal = false,
  triggerRef,
  positioningRef,
  containerPadding = 12,
  maxHeight,
  'aria-label': ariaLabel,
  'aria-labelledby': ariaLabelledby,
  'aria-describedby': ariaDescribedby,
  'aria-details': ariaDetails,
  shouldUpdatePosition = true,
  shouldCloseOnScroll = true,
}: PopoverProps) {
  // Custom-anchor mode is active when positioning is driven by an external ref.
  const useCustomAnchor = !!triggerRef;
  const useManagedTrigger = !useCustomAnchor && !shouldCloseOnScroll;
  const isControlled = isOpen !== undefined;
  const [uncontrolledOpen, setUncontrolledOpen] = useState(false);
  const open = isControlled ? isOpen : uncontrolledOpen;
  const localTriggerRef = useRef<Element | null>(null);
  const popoverRef = useRef<HTMLDivElement | null>(null);
  const lastScrollAtRef = useRef(0);
  const scrollRafRef = useRef<number | null>(null);
  const effectiveTriggerRef = triggerRef ?? localTriggerRef;

  const handleOpenChange = useCallback(
    (nextOpen: boolean) => {
      if (
        !nextOpen &&
        !shouldCloseOnScroll &&
        lastScrollAtRef.current > 0 &&
        Date.now() - lastScrollAtRef.current < 120
      ) {
        return;
      }

      if (!isControlled) {
        setUncontrolledOpen(nextOpen);
      }

      onOpenChange?.(nextOpen);
    },
    [isControlled, onOpenChange, shouldCloseOnScroll]
  );

  useLayoutEffect(() => {
    if (!open || shouldCloseOnScroll) {
      return;
    }

    const handleScroll = () => {
      lastScrollAtRef.current = Date.now();

      if (scrollRafRef.current !== null) {
        return;
      }

      scrollRafRef.current = window.requestAnimationFrame(() => {
        scrollRafRef.current = null;
        window.dispatchEvent(new Event('resize'));
      });
    };

    window.addEventListener('scroll', handleScroll, true);

    return () => {
      window.removeEventListener('scroll', handleScroll, true);

      if (scrollRafRef.current !== null) {
        window.cancelAnimationFrame(scrollRafRef.current);
        scrollRafRef.current = null;
      }
    };
  }, [open, shouldCloseOnScroll]);

  const handleTriggerPress = useCallback(() => {
    handleOpenChange(!open);
  }, [handleOpenChange, open]);

  useEffect(() => {
    if (!isNonModal || !open) {
      return;
    }

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) {
        return;
      }

      const triggerElement = effectiveTriggerRef.current;
      const isInsideTrigger = !!triggerElement?.contains(target);
      const isInsidePopover = !!popoverRef.current?.contains(target);

      if (isInsideTrigger || isInsidePopover) {
        return;
      }

      if (shouldCloseOnInteractOutside && !shouldCloseOnInteractOutside(target)) {
        return;
      }

      handleOpenChange(false);
    };

    document.addEventListener('pointerdown', handlePointerDown, true);

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown, true);
    };
  }, [effectiveTriggerRef, handleOpenChange, isNonModal, open, shouldCloseOnInteractOutside]);

  const renderedTrigger = useCustomAnchor
    ? trigger
    : attachTriggerProps(trigger, {
        setNode: (element) => {
          localTriggerRef.current = element;
        },
        onPress: useManagedTrigger ? handleTriggerPress : undefined,
        isExpanded: useManagedTrigger ? open : undefined,
      });

  const popoverContent = (
    <AriaPopover
      ref={popoverRef}
      triggerRef={positioningRef ?? effectiveTriggerRef}
      isOpen={open}
      onOpenChange={handleOpenChange}
      // Keep modal behavior by default; non-modal should be opt-in per React Aria guidance.
      isNonModal={isNonModal}
      placement={placement}
      offset={offset}
      shouldCloseOnInteractOutside={shouldCloseOnInteractOutside}
      shouldFlip={shouldFlip}
      isKeyboardDismissDisabled={isKeyboardDismissDisabled}
      containerPadding={containerPadding}
      maxHeight={maxHeight}
      shouldUpdatePosition={shouldUpdatePosition}
      className={cn(
        'bg-popover rounded-lg shadow-lg border border-border',
        'entering:animate-in entering:fade-in entering:zoom-in-95 entering:duration-150',
        'exiting:animate-out exiting:fade-out exiting:zoom-out-95 exiting:duration-100',
        className
      )}
    >
      {showArrow && (
        <OverlayArrow>
          {({ placement: arrowPlacement }) => (
            <svg
              width={16}
              height={8}
              viewBox="0 0 16 8"
              style={SVG_ARROW_STYLE}
              className={cn(
                'block fill-popover stroke-border',
                arrowPlacement === 'top' && 'rotate-180 -mb-1',
                arrowPlacement === 'bottom' && '-mt-1',
                arrowPlacement === 'left' && '-rotate-90 -mr-1',
                arrowPlacement === 'right' && 'rotate-90 -ml-1'
              )}
            >
              <title>Popover arrow</title>
              <path d="M0 8 L8 0 L16 8" strokeWidth={2} />
            </svg>
          )}
        </OverlayArrow>
      )}
      <Dialog
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledby}
        aria-describedby={ariaDescribedby}
        aria-details={ariaDetails}
        className="flex max-h-[inherit] min-h-0 flex-col outline-none"
      >
        {children}
      </Dialog>
    </AriaPopover>
  );

  if (useCustomAnchor) {
    // In custom-anchor mode, consumer controls open state and trigger interaction.
    return popoverContent;
  }

  if (useManagedTrigger) {
    return (
      <>
        {renderedTrigger}
        {popoverContent}
      </>
    );
  }

  return (
    <DialogTrigger isOpen={open} onOpenChange={handleOpenChange}>
      {renderedTrigger}
      {popoverContent}
    </DialogTrigger>
  );
}

function attachTriggerProps(
  trigger: ReactNode,
  {
    setNode,
    onPress,
    isExpanded,
  }: {
    setNode: (element: Element | null) => void;
    onPress?: () => void;
    isExpanded?: boolean;
  }
): ReactNode {
  if (!isValidElement(trigger)) {
    return trigger;
  }

  const triggerElement = trigger as ReactElement<{
    ref?: ((value: Element | null) => void) | RefObject<Element | null>;
    onPress?: () => void;
    'aria-expanded'?: boolean;
  }>;

  return cloneElement(triggerElement, {
    ref: composeRefs(triggerElement.props.ref, setNode),
    onPress: composeHandlers(triggerElement.props.onPress, onPress),
    'aria-expanded': isExpanded ?? triggerElement.props['aria-expanded'],
  });
}

function composeRefs<T>(
  ...refs: Array<((value: T | null) => void) | RefObject<T | null> | undefined>
) {
  return (value: T | null) => {
    for (const ref of refs) {
      if (!ref) {
        continue;
      }

      if (typeof ref === 'function') {
        ref(value);
        continue;
      }

      (ref as { current: T | null }).current = value;
    }
  };
}

function composeHandlers(...handlers: Array<(() => void) | undefined>) {
  return () => {
    for (const handler of handlers) {
      handler?.();
    }
  };
}
