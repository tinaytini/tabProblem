import type { Tabs} from "../types/types";



interface TabsBodyProps {
  data: Tabs['data'];
  currentIndex: number;
}

export const TabsBody = ({ data, currentIndex }: TabsBodyProps) => {

  const currentPanel = data[currentIndex]

  return (
    <div>
      {currentPanel.panel}
    </div>
  );
};
