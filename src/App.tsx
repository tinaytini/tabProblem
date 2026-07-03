
import './App.css'
import Tabs from './components/Tabs'
import {tabs, panels} from './data/data'


function App() {

  return (
    <>
      <Tabs tabs={tabs} panels={panels}/>
    </>
  )
}

export default App
