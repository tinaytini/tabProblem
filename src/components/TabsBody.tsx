import type { Panels } from "../types/types";


interface TabsBodyProps {
  activePanel: Panels[];
}

export const TabsBody = ({ activePanel }: TabsBodyProps) => {

  return (
    <div>
      {activePanel.map((item) => (
        <div key={item.name}>
          <h1>{item.name}</h1>
          <input type="text" />
          <button>{item.button}</button>
        </div>
      ))}
    </div>
  );
};
