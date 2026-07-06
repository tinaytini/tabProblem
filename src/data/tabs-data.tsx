import type { Tabs } from '../types/types'
import { LoginPanel, PasswordPanel, SignUpPanel } from './data'

export const tabs: Tabs = {
    activeTab: 1,
    data: [
        { name: 'login', panel: <LoginPanel /> },
        { name: 'Password', panel: <PasswordPanel /> },
        { name: 'Sign up', panel: <SignUpPanel /> },
    ],
}
