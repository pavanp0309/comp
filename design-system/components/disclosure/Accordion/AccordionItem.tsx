import clsx from 'clsx';
import type { AccordionItemData } from './Accordion.types';
import { AccordionHeader } from './AccordionHeader';
import { AccordionPanel } from './AccordionPanel';
import { ReactDisclosure } from './ReactDisclosure';

interface Props {
  item: AccordionItemData;
  isOpen: boolean;
  onToggle: () => void;
  className?: string;
}

export function AccordionItem({ item, isOpen, onToggle, className }: Props) {
  return (
    <ReactDisclosure
      open={isOpen}
      onOpenChange={onToggle}
      isDisabled={item.disabled}
      className={clsx(
        'border border-border rounded-md',
        className,
        item.disabled && 'opacity-50 cursor-not-allowed bg-muted'
      )}
    >
      <AccordionHeader
        title={item.title}
        isExpanded={isOpen}
        disabled={item.disabled}
        titleIcon={item.titleIcon}
        onClick={item.disabled ? undefined : onToggle}
        className={clsx(item.disabled && 'text-subtle')}
      />
      {isOpen && <AccordionPanel isOpen={isOpen}>{item.description}</AccordionPanel>}
    </ReactDisclosure>
  );
}
