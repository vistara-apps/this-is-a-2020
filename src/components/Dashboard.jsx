import React from 'react'
import { Video, ShoppingBag, Users, TrendingUp, Clock, Star } from 'lucide-react'
import Card from './ui/Card'
import Button from './ui/Button'

const Dashboard = ({ user, onNavigate }) => {
  const stats = [
    { icon: Video, label: 'Videos Created', value: '24', trend: '+12%' },
    { icon: ShoppingBag, label: 'Sales This Month', value: '$1,240', trend: '+18%' },
    { icon: Users, label: 'Active Collaborations', value: '3', trend: '+1' },
    { icon: Star, label: 'Rating', value: '4.8', trend: '+0.2' }
  ]

  const recentProjects = [
    { id: 1, title: 'Product Launch Video', status: 'Completed', aspectRatio: '16:9', thumbnail: '/api/placeholder/160/90' },
    { id: 2, title: 'Social Media Campaign', status: 'In Progress', aspectRatio: '9:16', thumbnail: '/api/placeholder/90/160' },
    { id: 3, title: 'Brand Story', status: 'Draft', aspectRatio: '1:1', thumbnail: '/api/placeholder/160/160' }
  ]

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-semibold text-text-primary">Welcome back, {user.name}!</h1>
          <p className="text-text-secondary mt-2">Let's create something amazing today</p>
        </div>
        <Button variant="primary" onClick={() => onNavigate('create')}>
          <Video className="w-4 h-4 mr-2" />
          Create New Video
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <Card key={index} className="text-center">
            <div className="flex justify-center mb-4">
              <div className="p-3 bg-primary bg-opacity-10 rounded-full">
                <stat.icon className="w-6 h-6 text-primary" />
              </div>
            </div>
            <h3 className="text-2xl font-bold text-text-primary">{stat.value}</h3>
            <p className="text-text-secondary text-sm mt-1">{stat.label}</p>
            <p className="text-green-600 text-xs mt-2 font-medium">{stat.trend}</p>
          </Card>
        ))}
      </div>

      {/* Recent Projects */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold">Recent Projects</h2>
            <Button variant="outline" size="sm">View All</Button>
          </div>
          <div className="space-y-4">
            {recentProjects.map((project) => (
              <div key={project.id} className="flex items-center space-x-4 p-4 border border-gray-200 rounded-lg hover:bg-background transition-colors">
                <div className="w-16 h-12 bg-gray-200 rounded-md flex items-center justify-center">
                  <Video className="w-6 h-6 text-gray-400" />
                </div>
                <div className="flex-1">
                  <h3 className="font-medium text-text-primary">{project.title}</h3>
                  <p className="text-sm text-text-secondary">{project.aspectRatio} • {project.status}</p>
                </div>
                <div className="flex items-center space-x-2">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    project.status === 'Completed' ? 'bg-green-100 text-green-800' :
                    project.status === 'In Progress' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {project.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold">Quick Actions</h2>
          </div>
          <div className="space-y-4">
            <Button 
              variant="outline" 
              className="w-full justify-start h-16"
              onClick={() => onNavigate('create')}
            >
              <Video className="w-6 h-6 mr-4" />
              <div className="text-left">
                <div className="font-medium">Create AI Video</div>
                <div className="text-sm text-text-secondary">Generate from script</div>
              </div>
            </Button>
            <Button 
              variant="outline" 
              className="w-full justify-start h-16"
              onClick={() => onNavigate('marketplace')}
            >
              <ShoppingBag className="w-6 h-6 mr-4" />
              <div className="text-left">
                <div className="font-medium">Browse Marketplace</div>
                <div className="text-sm text-text-secondary">Find templates & assets</div>
              </div>
            </Button>
            <Button 
              variant="outline" 
              className="w-full justify-start h-16"
              onClick={() => onNavigate('collaborations')}
            >
              <Users className="w-6 h-6 mr-4" />
              <div className="text-left">
                <div className="font-medium">Find Collaborations</div>
                <div className="text-sm text-text-secondary">Connect with brands</div>
              </div>
            </Button>
          </div>
        </Card>
      </div>
    </div>
  )
}

export default Dashboard