import { type FC, type ReactNode } from "react";

type TabsListProps = {
  children: ReactNode;
};

const TabsList: FC<TabsListProps> = ({ children }) => {
  return <div className="w-10 flex justify-between gap-2 items-center">{children}</div>;
};

export { TabsList };
export type { TabsListProps };
