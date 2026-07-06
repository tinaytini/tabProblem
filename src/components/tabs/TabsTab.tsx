import { type FC, type ReactNode } from "react";
import { useTabsContext } from "./context";

type TabsTabProps = {
  value: string;
  children: ReactNode;
};

const TabsTab: FC<TabsTabProps> = ({ value, children }) => {
  const { activeValue, setActiveValue } = useTabsContext();

  return (
    <button
      className={`${value === activeValue ? "bg-blue-600" : "bg-white"} px-4 w-fit`}
      onClick={() => setActiveValue(value)}
    >
      {children}
    </button>
  );
};

export { TabsTab };
export type { TabsTabProps };
