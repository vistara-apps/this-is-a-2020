import React from 'react'
import { 
  LayoutDashboard, 
  Video, 
  ShoppingBag, 
  Users, 
  Palette,
  Settings
} from 'lucide-react'

const Sidebar = ({ activeTab, onTabChange }) => {
  const menuItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { id: 'create', icon: Video, label: 'Create Video' },
    { id: 'marketplace', icon: ShoppingBag, label: 'Marketplace' },
    { id: 'collaborations', icon: Users, label: 'Collaborations' },
    { id: 'brand-kit', icon: Palette, label: 'Brand Kit' },
    { id: 'settings', icon: Settings, label: 'Settings' },
  ]

  return (
    <aside className="fixed left-0 top-16 h-full w-64 bg-surface border-r border-gray-200 p-4">
      <nav className="space-y-2">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onTabChange(item.id)}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors ${
              activeTab === item.id
                ? 'bg-primary text-white'
                : 'text-text-secondary hover:bg-background hover:text-text-primary'
            }`}
          >
            <item.icon className="w-5 h-5" />
            <span className="font-medium">{item.label}</span>
          </button>
        ))}
      </nav>
    </aside>
  )
}

export default Sidebar