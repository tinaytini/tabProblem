import { useState } from "react"
import { TabButton } from "./TabButton"
import {TabsBody} from "./TabsBody"
import type {Tabs, Panels} from "../types/types"

interface TabsProps {
  tabs: Tabs[];
  panels: Panels[]
}


export default function Tabs({tabs, panels}: TabsProps) {

  const activeTabContent = panels.filter(panel => panel.active)


  const [activePanel, setActivePanel] = useState(activeTabContent)

  const handleTabBtn = (name: string) => {
    const selectedPanel = panels.filter((pan) => pan.name === name)
    setActivePanel(selectedPanel)
    
  }


  return(
    <div className="w-md bg-grey-900 border-2 border-amber-50">
      <TabButton handleTabBtn={handleTabBtn} tabs={tabs} activePanel={activePanel}/>
      <TabsBody activePanel={activePanel}/>
    </div>
  )
}