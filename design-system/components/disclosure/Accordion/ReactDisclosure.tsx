import type { FC } from 'react';
import type { DisclosureProps as AriaDisclosureProps } from 'react-aria-components';
import { Disclosure as AriaDisclosure } from 'react-aria-components';

export interface ReactDisclosureProps extends AriaDisclosureProps {
  open: boolean;
  onOpenChange: () => void;
}

export const ReactDisclosure: FC<ReactDisclosureProps> = ({
  open,
  onOpenChange,
  children,
  ...props
}) => {
  return (
    // biome-ignore lint/suspicious/noExplicitAny: passing non-standard props to bridge React controlled state
    <AriaDisclosure {...props} {...({ open, onOpenChange } as any)} defaultExpanded={open}>
      {children}
    </AriaDisclosure>
  );
};
