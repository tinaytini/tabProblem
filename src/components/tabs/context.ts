import { createContext, useContext } from "react";

type TabsContextValue = {
  activeValue: string;
  setActiveValue: (value: string) => void;
};

const TabsContext = createContext<TabsContextValue | null>(null);

const useTabsContext = (): TabsContextValue => {
  const context = useContext(TabsContext);
  if (context === null) {
    throw new Error("Tabs subcomponents must be rendered within <Tabs>");
  }
  return context;
};

export { TabsContext, useTabsContext };
export type { TabsContextValue };
