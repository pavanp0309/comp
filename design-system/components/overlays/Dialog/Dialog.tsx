import type { ReactNode } from 'react';
import {
  Dialog as AriaDialog,
  DialogTrigger,
  Heading,
  Modal,
  ModalOverlay,
} from 'react-aria-components';
import { Button } from '@/components/core';
import { cn } from '@/utils';

// Performance: Hoist static size classes to avoid recreation on every render
const SIZE_CLASSES = {
  sm: 'max-w-sm',
  md: 'max-w-md',
  lg: 'max-w-lg',
  xl: 'max-w-xl',
  full: 'max-w-full mx-4',
} as const;

/**
 * Dialog Props - Supports two modes:
 *
 * 1. Trigger Mode (uncontrolled):
 *    <Dialog trigger={<Button>Open</Button>} title="Hello">Content</Dialog>
 *
 * 2. Controlled Mode:
 *    <Dialog isOpen={isOpen} onOpenChange={setIsOpen} title="Hello">Content</Dialog>
 */
export interface DialogProps {
  // Trigger mode props (uncontrolled)
  trigger?: ReactNode;

  // Controlled mode props
  isOpen?: boolean;
  onOpenChange?: (isOpen: boolean) => void;

  // Common props
  title?: string;
  children: ReactNode | ((close: () => void) => ReactNode);
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  showCloseButton?: boolean;
}

export function Dialog({
  trigger,
  isOpen,
  onOpenChange,
  title,
  children,
  className,
  size = 'md',
  showCloseButton = true,
}: DialogProps) {
  const dialogContent = (
    <ModalOverlay
      isOpen={isOpen}
      onOpenChange={onOpenChange}
      className={cn(
        'fixed inset-0 z-50 bg-overlay backdrop-blur-sm',
        'data-entering:animate-in data-[entering]:fade-in-0',
        'data-exiting:animate-out data-[exiting]:fade-out-0'
      )}
    >
      <Modal
        className={cn(
          'fixed left-1/2 top-1/2 z-50 w-full -translate-x-1/2 -translate-y-1/2',
          SIZE_CLASSES[size],
          'data-entering:animate-in data-[entering]:fade-in-0 data-[entering]:zoom-in-95',
          'data-exiting:animate-out data-[exiting]:fade-out-0 data-[exiting]:zoom-out-95'
        )}
      >
        <AriaDialog
          className={cn(
            'bg-card text-default rounded-lg border border-border',
            'shadow-xl outline-none',
            className
          )}
        >
          {({ close }) => {
            const childContent = typeof children === 'function' ? children(close) : children;

            return (
              <>
                {title && (
                  <DialogHeader title={title} onClose={close} showCloseButton={showCloseButton} />
                )}
                {childContent}
              </>
            );
          }}
        </AriaDialog>
      </Modal>
    </ModalOverlay>
  );

  // Trigger mode (uncontrolled)
  if (trigger) {
    return (
      <DialogTrigger>
        {trigger}
        {dialogContent}
      </DialogTrigger>
    );
  }

  // Controlled mode
  return dialogContent;
}

Dialog.displayName = 'Dialog';

interface DialogHeaderProps {
  title: string;
  onClose: () => void;
  showCloseButton?: boolean;
}

const DialogHeader = ({ title, onClose, showCloseButton = true }: DialogHeaderProps) => (
  <div className="flex items-center justify-between border-b border-border px-6 py-4">
    <Heading slot="title" className="text-lg font-semibold leading-none tracking-tight">
      {title}
    </Heading>
    {showCloseButton && (
      <Button
        onPress={onClose}
        variant="ghost"
        size="sm"
        aria-label="Close"
        className="p-1 rounded-md hover:bg-accent hover:text-default transition-colors focus-visible:ring-2 focus-visible:ring-ring"
      >
        <svg
          width="15"
          height="15"
          viewBox="0 0 15 15"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M11.7816 4.03157C12.0062 3.80702 12.0062 3.44295 11.7816 3.2184C11.5571 2.99385 11.193 2.99385 10.9685 3.2184L7.50005 6.68682L4.03164 3.2184C3.80708 2.99385 3.44301 2.99385 3.21846 3.2184C2.99391 3.44295 2.99391 3.80702 3.21846 4.03157L6.68688 7.49999L3.21846 10.9684C2.99391 11.193 2.99391 11.557 3.21846 11.7816C3.44301 12.0061 3.80708 12.0061 4.03164 11.7816L7.50005 8.31316L10.9685 11.7816C11.193 12.0061 11.5571 12.0061 11.7816 11.7816C12.0062 11.557 12.0062 11.193 11.7816 10.9684L8.31322 7.49999L11.7816 4.03157Z"
            fill="currentColor"
            fillRule="evenodd"
            clipRule="evenodd"
          />
        </svg>
      </Button>
    )}
  </div>
);

/**
 * DialogFooter - Helper component for dialog actions
 *
 * @example
 * <DialogFooter>
 *   <Button variant="outline" onPress={onClose}>Cancel</Button>
 *   <Button onPress={onSave}>Save</Button>
 * </DialogFooter>
 */
export interface DialogFooterProps {
  children: ReactNode;
  className?: string;
}

export const DialogFooter = ({ children, className }: DialogFooterProps) => (
  <div
    className={cn(
      'flex items-center justify-end gap-3 px-6 py-4 border-t border-border',
      className
    )}
  >
    {children}
  </div>
);

DialogFooter.displayName = 'DialogFooter';

/**
 * DialogContent - Helper component for dialog body content
 *
 * @example
 * <DialogContent>
 *   <p>Your content here</p>
 * </DialogContent>
 */
export interface DialogContentProps {
  children: ReactNode;
  className?: string;
}

export const DialogContent = ({ children, className }: DialogContentProps) => (
  <div className={cn('px-6 py-4', className)}>{children}</div>
);

DialogContent.displayName = 'DialogContent';
