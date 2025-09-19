import React, { useState } from 'react'
import { Upload, Palette, Type, Image, Music, Folder, Plus, Edit, Trash2 } from 'lucide-react'
import Card from './ui/Card'
import Button from './ui/Button'
import Input from './ui/Input'

const BrandKit = ({ user }) => {
  const [activeTab, setActiveTab] = useState('assets')
  const [showAddBrand, setShowAddBrand] = useState(false)

  const brandKits = [
    {
      id: 1,
      name: 'Personal Brand',
      logo: '/api/placeholder/60/60',
      primaryColor: '#3B82F6',
      secondaryColor: '#F59E0B',
      font: 'Inter',
      isActive: true
    },
    {
      id: 2,
      name: 'Client Project A',
      logo: '/api/placeholder/60/60',
      primaryColor: '#10B981',
      secondaryColor: '#8B5CF6',
      font: 'Roboto',
      isActive: false
    }
  ]

  const mediaAssets = [
    { id: 1, name: 'Logo_Main.png', type: 'image', size: '245 KB', folder: 'Logos', url: '/api/placeholder/100/100' },
    { id: 2, name: 'Background_Video.mp4', type: 'video', size: '12.5 MB', folder: 'Videos', url: '/api/placeholder/100/100' },
    { id: 3, name: 'Intro_Music.mp3', type: 'audio', size: '3.2 MB', folder: 'Audio', url: '/api/placeholder/100/100' },
    { id: 4, name: 'Product_Photo.jpg', type: 'image', size: '890 KB', folder: 'Products', url: '/api/placeholder/100/100' },
    { id: 5, name: 'Outro_Animation.mp4', type: 'video', size: '8.7 MB', folder: 'Videos', url: '/api/placeholder/100/100' },
    { id: 6, name: 'Social_Icons.svg', type: 'image', size: '156 KB', folder: 'Graphics', url: '/api/placeholder/100/100' }
  ]

  const folders = [
    { name: 'Logos', count: 8, icon: Image },
    { name: 'Videos', count: 15, icon: Upload },
    { name: 'Audio', count: 6, icon: Music },
    { name: 'Products', count: 23, icon: Image },
    { name: 'Graphics', count: 12, icon: Palette }
  ]

  const BrandKitCard = ({ brand }) => (
    <Card className={`border-2 ${brand.isActive ? 'border-primary' : 'border-gray-200'} hover:shadow-hover transition-all duration-200`}>
      <div className="flex items-center space-x-4">
        <div className="w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center">
          <Palette className="w-8 h-8 text-gray-400" />
        </div>
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-text-primary">{brand.name}</h3>
          <div className="flex items-center space-x-4 mt-2">
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 rounded-full" style={{ backgroundColor: brand.primaryColor }}></div>
              <div className="w-4 h-4 rounded-full" style={{ backgroundColor: brand.secondaryColor }}></div>
              <span className="text-sm text-text-secondary">{brand.font}</span>
            </div>
          </div>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline" size="sm">
            <Edit className="w-4 h-4" />
          </Button>
          {brand.isActive && (
            <span className="px-3 py-1 bg-primary text-white text-sm rounded-full">Active</span>
          )}
        </div>
      </div>
    </Card>
  )

  const AssetCard = ({ asset }) => (
    <div className="border border-gray-200 rounded-lg p-4 hover:shadow-card transition-all duration-200">
      <div className="flex items-center space-x-3">
        <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
          {asset.type === 'image' && <Image className="w-6 h-6 text-gray-400" />}
          {asset.type === 'video' && <Upload className="w-6 h-6 text-gray-400" />}
          {asset.type === 'audio' && <Music className="w-6 h-6 text-gray-400" />}
        </div>
        <div className="flex-1">
          <h4 className="font-medium text-text-primary text-sm">{asset.name}</h4>
          <p className="text-xs text-text-secondary">{asset.folder} • {asset.size}</p>
        </div>
        <Button variant="ghost" size="sm">
          <Trash2 className="w-4 h-4" />
        </Button>
      </div>
    </div>
  )

  const FolderCard = ({ folder }) => (
    <Card className="text-center hover:shadow-hover transition-all duration-200 cursor-pointer">
      <div className="flex flex-col items-center space-y-3">
        <div className="w-12 h-12 bg-primary bg-opacity-10 rounded-lg flex items-center justify-center">
          <folder.icon className="w-6 h-6 text-primary" />
        </div>
        <div>
          <h3 className="font-semibold text-text-primary">{folder.name}</h3>
          <p className="text-sm text-text-secondary">{folder.count} items</p>
        </div>
      </div>
    </Card>
  )

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-text-primary">Brand Kit</h1>
          <p className="text-text-secondary mt-2">Manage your brand assets and maintain consistency</p>
        </div>
        <Button variant="primary" onClick={() => setShowAddBrand(!showAddBrand)}>
          <Plus className="w-4 h-4 mr-2" />
          Add Brand Kit
        </Button>
      </div>

      {/* Brand Kits */}
      <div>
        <h2 className="text-xl font-semibold mb-4">Your Brand Kits</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {brandKits.map((brand) => (
            <BrandKitCard key={brand.id} brand={brand} />
          ))}
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="flex space-x-8">
          <button
            onClick={() => setActiveTab('assets')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'assets'
                ? 'border-primary text-primary'
                : 'border-transparent text-text-secondary hover:text-text-primary'
            }`}
          >
            <Image className="w-4 h-4 inline mr-2" />
            Media Assets
          </button>
          <button
            onClick={() => setActiveTab('folders')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'folders'
                ? 'border-primary text-primary'
                : 'border-transparent text-text-secondary hover:text-text-primary'
            }`}
          >
            <Folder className="w-4 h-4 inline mr-2" />
            Folders
          </button>
        </nav>
      </div>

      {activeTab === 'assets' && (
        <>
          {/* Upload Area */}
          <Card>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-primary transition-colors">
              <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-text-primary mb-2">Upload Media Assets</h3>
              <p className="text-text-secondary mb-4">Drag and drop files here or click to browse</p>
              <Button variant="primary">
                Choose Files
              </Button>
            </div>
          </Card>

          {/* Assets Grid */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold">Recent Assets</h3>
              <div className="flex space-x-2">
                <Input placeholder="Search assets..." className="w-64" />
                <Button variant="outline">Filter</Button>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {mediaAssets.map((asset) => (
                <AssetCard key={asset.id} asset={asset} />
              ))}
            </div>
          </div>
        </>
      )}

      {activeTab === 'folders' && (
        <div>
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold">Organize by Folders</h3>
            <Button variant="outline">
              <Plus className="w-4 h-4 mr-2" />
              New Folder
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {folders.map((folder, index) => (
              <FolderCard key={index} folder={folder} />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default BrandKit