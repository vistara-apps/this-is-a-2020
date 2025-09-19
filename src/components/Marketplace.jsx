import React, { useState } from 'react'
import { Search, Filter, Star, Download, Heart, ShoppingCart } from 'lucide-react'
import Card from './ui/Card'
import Button from './ui/Button'
import Input from './ui/Input'
import Select from './ui/Select'

const Marketplace = ({ user }) => {
  const [searchTerm, setSearchTerm] = useState('')
  const [category, setCategory] = useState('all')
  const [sortBy, setSortBy] = useState('popular')

  const categories = [
    { value: 'all', label: 'All Categories' },
    { value: 'templates', label: 'Video Templates' },
    { value: 'graphics', label: 'Graphics' },
    { value: 'audio', label: 'Audio' },
    { value: 'transitions', label: 'Transitions' }
  ]

  const sortOptions = [
    { value: 'popular', label: 'Most Popular' },
    { value: 'newest', label: 'Newest' },
    { value: 'price-low', label: 'Price: Low to High' },
    { value: 'price-high', label: 'Price: High to Low' },
    { value: 'rating', label: 'Highest Rated' }
  ]

  const marketplaceItems = [
    {
      id: 1,
      title: 'Modern Product Showcase',
      type: 'template',
      price: 29,
      rating: 4.8,
      downloads: 1245,
      creator: 'DesignStudio',
      thumbnail: '/api/placeholder/300/200',
      tags: ['product', 'modern', 'corporate']
    },
    {
      id: 2,
      title: 'Social Media Pack',
      type: 'template',
      price: 19,
      rating: 4.6,
      downloads: 856,
      creator: 'CreativePixels',
      thumbnail: '/api/placeholder/300/200',
      tags: ['social', 'stories', 'pack']
    },
    {
      id: 3,
      title: 'Animated Logo Reveal',
      type: 'template',
      price: 15,
      rating: 4.9,
      downloads: 2103,
      creator: 'MotionMaster',
      thumbnail: '/api/placeholder/300/200',
      tags: ['logo', 'animation', 'reveal']
    },
    {
      id: 4,
      title: 'Premium Sound Effects Pack',
      type: 'audio',
      price: 35,
      rating: 4.7,
      downloads: 643,
      creator: 'AudioPro',
      thumbnail: '/api/placeholder/300/200',
      tags: ['sound', 'effects', 'premium']
    },
    {
      id: 5,
      title: 'Corporate Presentation',
      type: 'template',
      price: 25,
      rating: 4.5,
      downloads: 789,
      creator: 'BizTemplates',
      thumbnail: '/api/placeholder/300/200',
      tags: ['corporate', 'presentation', 'business']
    },
    {
      id: 6,
      title: 'Smooth Transitions Bundle',
      type: 'transitions',
      price: 22,
      rating: 4.8,
      downloads: 1456,
      creator: 'TransitionLab',
      thumbnail: '/api/placeholder/300/200',
      tags: ['transitions', 'smooth', 'bundle']
    }
  ]

  const MarketplaceCard = ({ item }) => (
    <Card className="group hover:shadow-hover transition-all duration-200">
      <div className="relative overflow-hidden rounded-lg mb-4">
        <div className="w-full h-48 bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center">
          <div className="text-white text-center">
            <div className="text-2xl font-bold mb-2">{item.type.toUpperCase()}</div>
            <div className="text-sm opacity-80">{item.title}</div>
          </div>
        </div>
        <div className="absolute top-3 right-3 flex space-x-2">
          <Button variant="ghost" size="sm" className="bg-white bg-opacity-90 hover:bg-opacity-100">
            <Heart className="w-4 h-4" />
          </Button>
        </div>
        <div className="absolute bottom-3 left-3 bg-black bg-opacity-80 text-white text-xs px-2 py-1 rounded">
          {item.type}
        </div>
      </div>
      
      <div className="space-y-3">
        <div>
          <h3 className="font-semibold text-text-primary group-hover:text-primary transition-colors">
            {item.title}
          </h3>
          <p className="text-sm text-text-secondary">by {item.creator}</p>
        </div>
        
        <div className="flex items-center space-x-4 text-sm text-text-secondary">
          <div className="flex items-center">
            <Star className="w-4 h-4 text-yellow-400 mr-1" />
            {item.rating}
          </div>
          <div className="flex items-center">
            <Download className="w-4 h-4 mr-1" />
            {item.downloads}
          </div>
        </div>
        
        <div className="flex items-center justify-between">
          <span className="text-xl font-bold text-text-primary">${item.price}</span>
          <Button variant="primary" size="sm">
            <ShoppingCart className="w-4 h-4 mr-2" />
            Buy
          </Button>
        </div>
      </div>
    </Card>
  )

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="text-3xl font-semibold text-text-primary">Marketplace</h1>
        <p className="text-text-secondary mt-2">Discover templates, assets, and resources from talented creators</p>
      </div>

      {/* Search and Filters */}
      <Card>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="md:col-span-2">
            <div className="relative">
              <Search className="absolute left-3 top-3 w-5 h-5 text-text-secondary" />
              <Input
                placeholder="Search templates, assets..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
          <Select
            options={categories}
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            placeholder="Category"
          />
          <Select
            options={sortOptions}
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            placeholder="Sort by"
          />
        </div>
      </Card>

      {/* Results */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <p className="text-text-secondary">
            Showing {marketplaceItems.length} results
          </p>
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm">
              <Filter className="w-4 h-4 mr-2" />
              More Filters
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {marketplaceItems.map((item) => (
            <MarketplaceCard key={item.id} item={item} />
          ))}
        </div>
      </div>

      {/* Load More */}
      <div className="text-center">
        <Button variant="outline">Load More Results</Button>
      </div>
    </div>
  )
}

export default Marketplace