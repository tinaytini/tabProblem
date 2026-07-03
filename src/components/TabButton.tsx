import type { Tabs, Panels } from "../types/types";

interface TabButtonProps {
  tabs: Tabs[];
  handleTabBtn: (name: string) => void;
  activePanel: Panels[];
}


export const TabButton = ({tabs, handleTabBtn, activePanel }: TabButtonProps) => {

  return (
    <div className="w-10 flex justify-between gap-2 items-center">
      {tabs.map(btn => (
      <button 
        key={btn.name} 
        className={`${activePanel[0].name === btn.name? "bg-blue-600" : "bg-white"} px-4 w-fit`}
        onClick={() => handleTabBtn(btn.name)}>{btn.name}</button>
    ))}
    </div>
  );
};
