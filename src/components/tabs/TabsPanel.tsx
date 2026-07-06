import { type FC, type ReactNode } from "react";
import { useTabsContext } from "./context";

type TabsPanelProps = {
  value: string;
  children: ReactNode;
};

const TabsPanel: FC<TabsPanelProps> = ({ value, children }) => {
  const { activeValue } = useTabsContext();

  if (value !== activeValue) {
    return null;
  }

  return children;
};

export { TabsPanel };
export type { TabsPanelProps };
