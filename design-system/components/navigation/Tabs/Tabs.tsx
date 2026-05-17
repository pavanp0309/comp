import type {
  TabListProps,
  TabPanelProps,
  TabPanelsProps,
  TabProps,
  TabsProps,
} from 'react-aria-components';
import {
  Tab as RACTab,
  TabList as RACTabList,
  TabPanel as RACTabPanel,
  TabPanels as RACTabPanels,
  Tabs as RACTabs,
} from 'react-aria-components';

export function TabsRoot(props: TabsProps) {
  return (
    <RACTabs
      {...props}
      className="
          flex py-5 px-5 w-full
          data-[orientation=horizontal]:flex-col
          data-[orientation=vertical]:flex-row
          gap-4
        "
    />
  );
}

export function TabList<T extends object>(props: TabListProps<T>) {
  return (
    <RACTabList
      {...props}
      className="
          flex
          data-[orientation=horizontal]:flex-row
          data-[orientation=horizontal]:border-b
          data-[orientation=horizontal]:border-b-border
          data-[orientation=vertical]:flex-col
        "
    />
  );
}

export function Tab(props: TabProps & { orientation?: 'horizontal' | 'vertical' }) {
  const { orientation, className, ...rest } = props;

  const baseClasses = `
          inline-flex items-center px-4 py-2 text-center font-medium
          focus:outline-hidden
          cursor-pointer
          data-[disabled]:pointer-events-none
          data-[disabled]:opacity-50
          data-[disabled]:cursor-not-allowed
          hover:text-primary
          text-default
          rounded
    `;

  const horizontalSelected = `
        data-[selected]:bg-card
        data-[selected]:border
        data-[selected]:border-border
        data-[selected]:border-b-card
        data-[selected]:text-primary
        data-[selected]:-mb-px
    `;

  const verticalSelected = `
      data-[selected]:bg-primary
      data-[selected]:text-primary-foreground
      active:bg-primary
      data-[selected]:-mr-px
      data-[selected]:rounded-l
    `;

  const selectedClasses = orientation === 'vertical' ? verticalSelected : horizontalSelected;
  return <RACTab {...rest} className={`${baseClasses} ${selectedClasses} ${className ?? ''}`} />;
}

export function TabPanels<T extends object>(props: TabPanelsProps<T>) {
  return <RACTabPanels {...props} className="flex-1" />;
}

export function TabPanel(props: TabPanelProps) {
  return <RACTabPanel {...props} className="text-default text-justify" />;
}
