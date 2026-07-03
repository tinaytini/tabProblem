import type { Tabs, Panels } from '../types/types'

export const tabs: Tabs[] = [
    {name: 'Login', id: 32432},
    {name: 'Password', id: 32832, active: true},
    {name: 'Sign up', id: 32888,}
  ]
export const panels: Panels[] = [
    {name: 'Login', content: 'Login content', button: 'Save Login'},
    {name: 'Password', content: 'Password content', button: 'Save Password', active: true},
    {name: 'Sign up', content: 'Sign up content', button: 'Sign up'}
  ]