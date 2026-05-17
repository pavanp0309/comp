import type * as Icons from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export type IconName = {
  [K in keyof typeof Icons]: (typeof Icons)[K] extends LucideIcon ? K : never;
}[keyof typeof Icons];

export type TitleIcon = IconName | '';

export interface AccordionItemData {
  title: string;
  titleIcon?: TitleIcon;
  defaultExpanded?: boolean;
  disabled?: boolean;
  description: string;
}
