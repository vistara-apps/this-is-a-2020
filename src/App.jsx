import React, { useState } from 'react'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import Dashboard from './components/Dashboard'
import VideoCreator from './components/VideoCreator'
import Marketplace from './components/Marketplace'
import Collaborations from './components/Collaborations'
import BrandKit from './components/BrandKit'

function App() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [user, setUser] = useState({
    id: 1,
    email: 'creator@example.com',
    subscriptionTier: 'Pro',
    name: 'Creative User'
  })

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard user={user} onNavigate={setActiveTab} />
      case 'create':
        return <VideoCreator user={user} />
      case 'marketplace':
        return <Marketplace user={user} />
      case 'collaborations':
        return <Collaborations user={user} />
      case 'brand-kit':
        return <BrandKit user={user} />
      default:
        return <Dashboard user={user} onNavigate={setActiveTab} />
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Header user={user} />
      <div className="flex">
        <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />
        <main className="flex-1 p-6 ml-64">
          <div className="max-w-7xl mx-auto">
            {renderContent()}
          </div>
        </main>
      </div>
    </div>
  )
}

export default App