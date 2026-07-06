import { type FC, type ReactNode } from "react";

type TabsPanelsProps = {
  children: ReactNode;
};

const TabsPanels: FC<TabsPanelsProps> = ({ children }) => {
  return <div>{children}</div>;
};

export { TabsPanels };
export type { TabsPanelsProps };
