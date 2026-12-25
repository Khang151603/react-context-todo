import type { ReactNode } from 'react'
import { Tabs } from 'antd'

type TodoTabsProps = {
  activeTab: string
  onChange: (tab: string) => void
  allContent: ReactNode
  completedContent: ReactNode
}

export default function TodoTabs({
  activeTab,
  onChange,
  allContent,
  completedContent,
}: TodoTabsProps) {
  return (
    <Tabs
      activeKey={activeTab}
      onChange={onChange}
      items={[
        { key: 'all', label: 'All', children: allContent },
        { key: 'completed', label: 'Completed', children: completedContent },
      ]}
    />
  )
}
