import type { Tabs} from "../types/types";

interface TabButtonProps {
  data: Tabs['data'];
  activeIndex: number;
  handleTabBtn: (name: string) => void;
}


export const TabButton = ({data, activeIndex,handleTabBtn}: TabButtonProps) => {

  return (
    <div className="w-10 flex justify-between gap-2 items-center">
      {data.map((btn, index:number) => (
      <button 
        key={btn.name} 
        className={`${index === activeIndex? "bg-blue-600" : "bg-white"} px-4 w-fit`}
        onClick={() => handleTabBtn(btn.name)}>{btn.name}</button>
    ))}
    </div>
  );
};
