
import './App.css'
import {tabs} from "./data/tabs-data";
import Tabs from "./components/Tabs.tsx";




function App() {

  return (
    <>
      <Tabs tabs={tabs}/>
    </>
  )
}

export default App
