import { useState } from "react"
import { TabButton } from "./TabButton"
import {TabsBody} from "./TabsBody"
import type { Tabs} from "../types/types"

interface TabsProps {
  tabs: Tabs;
}


export default function Tabs({tabs}: TabsProps) {

  const {activeTab, data} = tabs

  const [currentIndex, setCurrentIndex] = useState(activeTab)

  const handleTabBtn = (name: string) => {
    setCurrentIndex(data.findIndex((item) => item.name === name))
  }

  return(
    <div className="w-md bg-grey-900 border-2 border-amber-50">
      <TabButton handleTabBtn={handleTabBtn} data={data} activeIndex={currentIndex}/>
      <TabsBody data={data} currentIndex={currentIndex}/>
    </div>
  )
}