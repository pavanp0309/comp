import * as Icons from 'lucide-react';
import { ChevronDown } from 'lucide-react';
import { Button, Heading } from 'react-aria-components';
import type { TitleIcon } from './Accordion.types';

interface Props {
  title?: string;
  titleIcon?: TitleIcon;
  isExpanded: boolean;
  disabled?: boolean;
  onClick?: () => void;
  className?: string;
}

export function AccordionHeader({ title, titleIcon, isExpanded, disabled, onClick }: Props) {
  // biome-ignore lint/performance/noDynamicNamespaceImportAccess: icon key is configured by consumers.
  const Icon = titleIcon ? Icons[titleIcon] : null;

  return (
    <Heading>
      <Button
        slot="trigger"
        isDisabled={disabled}
        onPress={onClick}
        aria-expanded={isExpanded}
        className="font-sans text-default text-sm flex w-full items-center justify-between px-5 py-4 font-semibold transition aria-expanded:bg-muted"
      >
        <div className="flex items-center gap-2">
          {Icon && <Icon className="h-4 w-4" />}
          <span>{title}</span>
        </div>
        <ChevronDown
          size={18}
          className={`transition-transform ${isExpanded ? 'rotate-180' : ''}`}
        />
      </Button>
    </Heading>
  );
}
