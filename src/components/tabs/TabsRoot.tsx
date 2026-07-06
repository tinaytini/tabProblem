import { useState, type FC, type ReactNode } from "react";
import { TabsContext } from "./context";

type TabsProps = {
  defaultValue: string;
  children: ReactNode;
};

const TabsRoot: FC<TabsProps> = ({ defaultValue, children }) => {
  const [activeValue, setActiveValue] = useState(defaultValue);

  return (
    <TabsContext.Provider value={{ activeValue, setActiveValue }}>
      <div className="w-md bg-grey-900 border-2 border-amber-50">{children}</div>
    </TabsContext.Provider>
  );
};

export { TabsRoot };
export type { TabsProps };
