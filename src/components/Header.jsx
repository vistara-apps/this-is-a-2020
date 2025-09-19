import React from 'react'
import { Search, Bell, User } from 'lucide-react'
import Button from './ui/Button'

const Header = ({ user }) => {
  return (
    <header className="bg-surface border-b border-gray-200 px-6 py-4 fixed w-full top-0 z-50">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <h1 className="text-2xl font-bold text-primary">ClipBoost</h1>
          <div className="hidden md:flex items-center bg-background rounded-lg px-4 py-2 w-96">
            <Search className="w-5 h-5 text-text-secondary mr-3" />
            <input
              type="text"
              placeholder="Search templates, assets, creators..."
              className="bg-transparent outline-none w-full text-sm"
            />
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          <Button variant="ghost" size="sm">
            <Bell className="w-5 h-5" />
          </Button>
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <User className="w-5 h-5 text-white" />
            </div>
            <div className="hidden md:block">
              <p className="text-sm font-medium">{user.name}</p>
              <p className="text-xs text-text-secondary">{user.subscriptionTier}</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header