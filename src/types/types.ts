import * as React from "react";


export type Tabs = {
  activeTab: number,
  data: {
    name: string,
    panel: React.ReactNode
  }[]
}

