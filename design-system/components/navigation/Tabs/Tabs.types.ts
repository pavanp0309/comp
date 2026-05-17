import type * as Icons from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';

export type IconName = {
  [K in keyof typeof Icons]: (typeof Icons)[K] extends LucideIcon ? K : never;
}[keyof typeof Icons];

export type TitleIcon = IconName | '';

export interface TabsItemData {
  title: string;
  titleIcon?: TitleIcon;
  content: ReactNode;
  disabled?: boolean;
}

export interface Tabs {
  data: TabsItemData[];
  orientation?: boolean;
}
