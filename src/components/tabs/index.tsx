import { type FC } from "react";
import { TabsRoot } from "./TabsRoot";
import { TabsList } from "./TabsList";
import { TabsTab } from "./TabsTab";
import { TabsPanels } from "./TabsPanels";
import { TabsPanel } from "./TabsPanel";
import type { TabsProps } from "./TabsRoot";

type TabsCompoundComponent = FC<TabsProps> & {
  List: typeof TabsList;
  Tab: typeof TabsTab;
  Panels: typeof TabsPanels;
  Panel: typeof TabsPanel;
};

const Tabs = Object.assign(TabsRoot, {
  List: TabsList,
  Tab: TabsTab,
  Panels: TabsPanels,
  Panel: TabsPanel,
}) as TabsCompoundComponent;

export { Tabs };
export type { TabsProps };
