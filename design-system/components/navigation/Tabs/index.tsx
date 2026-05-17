import * as Icons from 'lucide-react';
import { useEffect, useState } from 'react';
import { Tab, TabList, TabPanel, TabPanels, TabsRoot } from './Tabs';
import type { TabsItemData } from './Tabs.types';

interface Props {
  data: TabsItemData[];
  orientation?: 'horizontal' | 'vertical';
  isDisabled?: boolean;
}

const getTabKey = (item?: TabsItemData, index = 0) =>
  item?.title || item?.titleIcon || String(index);

export function Tabs({ data = [], orientation = 'horizontal', isDisabled = false }: Props) {
  const [selectedKey, setSelectedKey] = useState(getTabKey(data[0], 0));

  useEffect(() => {
    setSelectedKey(getTabKey(data[0], 0));
  }, [data]);

  return (
    <TabsRoot
      selectedKey={selectedKey}
      onSelectionChange={(key) => setSelectedKey(key as string)}
      orientation={orientation}
      isDisabled={isDisabled}
    >
      <TabList aria-label="Tabs Component">
        {data.map((item, index) => {
          // biome-ignore lint/performance/noDynamicNamespaceImportAccess: icon key is configured by consumers.
          const Icon = item.titleIcon ? Icons[item.titleIcon] : null;
          const tabKey = item.title || item.titleIcon || String(index);
          return (
            <Tab key={tabKey} id={tabKey} isDisabled={item.disabled} orientation={orientation}>
              <div className="flex items-center gap-2">
                {Icon && <Icon className="h-4 w-4" />}
                <span>{item.title}</span>
              </div>
            </Tab>
          );
        })}
      </TabList>

      <TabPanels>
        {data.map((item, index) => {
          const tabKey = item.title || item.titleIcon || String(index);
          return (
            <TabPanel key={tabKey} id={tabKey}>
              {item.content}
            </TabPanel>
          );
        })}
      </TabPanels>
    </TabsRoot>
  );
}

export * from './Tabs';
export type { TabsItemData } from './Tabs.types';
