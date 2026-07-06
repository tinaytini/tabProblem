import './App.css'
import { Tabs } from "./components/tabs";
import { LoginPanel, PasswordPanel, SignUpPanel } from "./data/data";

function App() {
  return (
    <>
      <Tabs defaultValue="password">
        <Tabs.List>
          <Tabs.Tab value="login">Login</Tabs.Tab>
          <Tabs.Tab value="password">Password</Tabs.Tab>
          <Tabs.Tab value="signup">Sign up</Tabs.Tab>
        </Tabs.List>
        <Tabs.Panels>
          <Tabs.Panel value="login"><LoginPanel /></Tabs.Panel>
          <Tabs.Panel value="password"><PasswordPanel /></Tabs.Panel>
          <Tabs.Panel value="signup"><SignUpPanel /></Tabs.Panel>
        </Tabs.Panels>
      </Tabs>
    </>
  )
}

export default App
