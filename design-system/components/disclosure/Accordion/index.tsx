import { useState } from 'react';
import type { AccordionItemData } from './Accordion.types';
import { AccordionItem } from './AccordionItem';

interface Props {
  data: AccordionItemData[];
  allowsMultipleExpanded?: boolean;
  itemSpacingClass?: string;
}

export function Accordion({
  data = [],
  allowsMultipleExpanded = true,
  itemSpacingClass = 'mt-3',
}: Props) {
  const defaultIndices = data
    .map((item, index) => (item.defaultExpanded && !item.disabled ? index : null))
    .filter((i): i is number => i !== null);

  const [openIndexes, setOpenIndexes] = useState<number[]>(defaultIndices);

  const handleToggle = (index: number, disabled?: boolean) => {
    if (disabled) return;

    setOpenIndexes((prev) => {
      const isOpen = prev.includes(index);

      if (allowsMultipleExpanded) {
        return isOpen ? prev.filter((i) => i !== index) : [...prev, index];
      }

      return isOpen ? [] : [index];
    });
  };

  return (
    <div className="hs-accordion-group px-5 py-5">
      {data.map((item, index) => (
        <AccordionItem
          // biome-ignore lint/suspicious/noArrayIndexKey: accordion state is tracked by index — index is the stable identity
          key={index}
          item={item}
          isOpen={openIndexes.includes(index)}
          onToggle={() => handleToggle(index, item.disabled)}
          className={index > 0 ? itemSpacingClass : ''}
        />
      ))}
    </div>
  );
}

export type { AccordionItemData } from './Accordion.types';
