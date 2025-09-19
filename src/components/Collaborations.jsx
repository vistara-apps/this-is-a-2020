import React, { useState } from 'react'
import { Search, Star, MapPin, Users, DollarSign, Calendar, MessageSquare } from 'lucide-react'
import Card from './ui/Card'
import Button from './ui/Button'
import Input from './ui/Input'
import Select from './ui/Select'

const Collaborations = ({ user }) => {
  const [activeTab, setActiveTab] = useState('opportunities')
  const [searchTerm, setSearchTerm] = useState('')
  const [industryFilter, setIndustryFilter] = useState('all')

  const industries = [
    { value: 'all', label: 'All Industries' },
    { value: 'tech', label: 'Technology' },
    { value: 'fashion', label: 'Fashion' },
    { value: 'food', label: 'Food & Beverage' },
    { value: 'fitness', label: 'Fitness' },
    { value: 'travel', label: 'Travel' }
  ]

  const opportunities = [
    {
      id: 1,
      brand: 'TechCorp',
      title: 'Product Launch Campaign',
      description: 'Looking for creators to showcase our new smartphone with creative short-form videos',
      budget: '$2,000 - $5,000',
      deadline: '2024-02-15',
      requirements: ['Tech enthusiast', '10K+ followers', 'Video editing skills'],
      location: 'Remote',
      rating: 4.8,
      logo: '/api/placeholder/60/60'
    },
    {
      id: 2,
      brand: 'StyleBrand',
      title: 'Summer Collection Showcase',
      description: 'Seeking fashion creators for summer collection promotion across social platforms',
      budget: '$1,500 - $3,000',
      deadline: '2024-02-20',
      requirements: ['Fashion content', '5K+ followers', 'Instagram/TikTok'],
      location: 'Los Angeles, CA',
      rating: 4.6,
      logo: '/api/placeholder/60/60'
    },
    {
      id: 3,
      brand: 'FoodieWorld',
      title: 'Recipe Video Series',
      description: 'Collaborate on a series of cooking videos featuring our premium ingredients',
      budget: '$800 - $1,500',
      deadline: '2024-02-25',
      requirements: ['Cooking content', 'Video production', 'Food photography'],
      location: 'New York, NY',
      rating: 4.9,
      logo: '/api/placeholder/60/60'
    }
  ]

  const activeCollaborations = [
    {
      id: 1,
      brand: 'FitLife',
      title: 'Workout Equipment Review',
      status: 'In Progress',
      deadline: '2024-02-10',
      payment: '$1,200',
      progress: 75
    },
    {
      id: 2,
      brand: 'TravelCo',
      title: 'Destination Highlight',
      status: 'Review',
      deadline: '2024-02-08',
      payment: '$800',
      progress: 100
    }
  ]

  const OpportunityCard = ({ opportunity }) => (
    <Card className="hover:shadow-hover transition-all duration-200">
      <div className="flex items-start space-x-4">
        <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center text-white font-bold">
          {opportunity.brand[0]}
        </div>
        <div className="flex-1">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-lg font-semibold text-text-primary">{opportunity.title}</h3>
            <div className="flex items-center text-sm text-text-secondary">
              <Star className="w-4 h-4 text-yellow-400 mr-1" />
              {opportunity.rating}
            </div>
          </div>
          
          <p className="text-sm text-text-secondary mb-3 font-medium">{opportunity.brand}</p>
          <p className="text-text-secondary mb-4">{opportunity.description}</p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4 text-sm">
            <div className="flex items-center text-text-secondary">
              <DollarSign className="w-4 h-4 mr-2" />
              {opportunity.budget}
            </div>
            <div className="flex items-center text-text-secondary">
              <Calendar className="w-4 h-4 mr-2" />
              Due {opportunity.deadline}
            </div>
            <div className="flex items-center text-text-secondary">
              <MapPin className="w-4 h-4 mr-2" />
              {opportunity.location}
            </div>
          </div>
          
          <div className="mb-4">
            <p className="text-sm font-medium text-text-primary mb-2">Requirements:</p>
            <div className="flex flex-wrap gap-2">
              {opportunity.requirements.map((req, index) => (
                <span key={index} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">
                  {req}
                </span>
              ))}
            </div>
          </div>
          
          <div className="flex space-x-3">
            <Button variant="primary" size="sm">
              Apply Now
            </Button>
            <Button variant="outline" size="sm">
              <MessageSquare className="w-4 h-4 mr-2" />
              Contact
            </Button>
          </div>
        </div>
      </div>
    </Card>
  )

  const CollaborationCard = ({ collaboration }) => (
    <Card>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-text-primary">{collaboration.title}</h3>
          <p className="text-text-secondary">{collaboration.brand}</p>
        </div>
        <span className={`px-3 py-1 rounded-full text-sm font-medium ${
          collaboration.status === 'In Progress' ? 'bg-yellow-100 text-yellow-800' :
          collaboration.status === 'Review' ? 'bg-blue-100 text-blue-800' :
          'bg-green-100 text-green-800'
        }`}>
          {collaboration.status}
        </span>
      </div>
      
      <div className="space-y-3">
        <div className="flex items-center justify-between text-sm">
          <span className="text-text-secondary">Progress</span>
          <span className="font-medium">{collaboration.progress}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className="bg-primary h-2 rounded-full transition-all duration-300"
            style={{ width: `${collaboration.progress}%` }}
          ></div>
        </div>
        
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center text-text-secondary">
            <Calendar className="w-4 h-4 mr-2" />
            Due {collaboration.deadline}
          </div>
          <div className="flex items-center text-text-secondary">
            <DollarSign className="w-4 h-4 mr-2" />
            {collaboration.payment}
          </div>
        </div>
        
        <div className="flex space-x-3 pt-2">
          <Button variant="outline" size="sm" className="flex-1">
            View Details
          </Button>
          <Button variant="primary" size="sm" className="flex-1">
            Submit Work
          </Button>
        </div>
      </div>
    </Card>
  )

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="text-3xl font-semibold text-text-primary">Collaborations</h1>
        <p className="text-text-secondary mt-2">Connect with brands and manage your partnerships</p>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="flex space-x-8">
          <button
            onClick={() => setActiveTab('opportunities')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'opportunities'
                ? 'border-primary text-primary'
                : 'border-transparent text-text-secondary hover:text-text-primary'
            }`}
          >
            <Users className="w-4 h-4 inline mr-2" />
            Brand Opportunities
          </button>
          <button
            onClick={() => setActiveTab('active')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'active'
                ? 'border-primary text-primary'
                : 'border-transparent text-text-secondary hover:text-text-primary'
            }`}
          >
            <Calendar className="w-4 h-4 inline mr-2" />
            Active Projects
          </button>
        </nav>
      </div>

      {activeTab === 'opportunities' && (
        <>
          {/* Search and Filters */}
          <Card>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="md:col-span-2">
                <div className="relative">
                  <Search className="absolute left-3 top-3 w-5 h-5 text-text-secondary" />
                  <Input
                    placeholder="Search brand opportunities..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <Select
                options={industries}
                value={industryFilter}
                onChange={(e) => setIndustryFilter(e.target.value)}
                placeholder="Industry"
              />
            </div>
          </Card>

          {/* Opportunities */}
          <div className="space-y-6">
            {opportunities.map((opportunity) => (
              <OpportunityCard key={opportunity.id} opportunity={opportunity} />
            ))}
          </div>
        </>
      )}

      {activeTab === 'active' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {activeCollaborations.map((collaboration) => (
            <CollaborationCard key={collaboration.id} collaboration={collaboration} />
          ))}
        </div>
      )}
    </div>
  )
}

export default Collaborations