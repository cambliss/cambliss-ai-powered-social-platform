import React, { useState } from 'react';
import { 
  TrendingUp, 
  DollarSign, 
  Users, 
  Calendar, 
  BookOpen, 
  MessageSquare,
  Eye,
  Award,
  Plus,
  Video,
  FileText,
  Clock
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export default function JournalistDashboard() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');

  const stats = [
    { label: 'Total Earnings', value: '$2,847', icon: DollarSign, change: '+12%', color: 'text-green-600' },
    { label: 'Article Views', value: '45.2K', icon: Eye, change: '+23%', color: 'text-blue-600' },
    { label: 'Subscribers', value: '1,234', icon: Users, change: '+8%', color: 'text-purple-600' },
    { label: 'Content Pieces', value: '87', icon: FileText, change: '+15%', color: 'text-orange-600' }
  ];

  const recentSales = [
    { title: 'Investigative Report: Local Politics', price: '$49.99', buyer: 'Sarah Johnson', date: '2 hours ago', type: 'report' },
    { title: '1-on-1 Consultation Session', price: '$75.00', buyer: 'Mike Chen', date: '5 hours ago', type: 'consultation' },
    { title: 'E-book: Modern Journalism', price: '$29.99', buyer: 'Emma Davis', date: '1 day ago', type: 'ebook' },
    { title: 'Video Interview Training', price: '$99.99', buyer: 'Alex Rivera', date: '2 days ago', type: 'video' }
  ];

  const upcomingAppointments = [
    { title: 'News Exchange with Regional Team', time: '2:00 PM Today', participants: 4, type: 'group' },
    { title: 'Consultation: Sarah Johnson', time: '4:30 PM Today', participants: 1, type: 'individual' },
    { title: 'Weekly Editorial Meeting', time: '10:00 AM Tomorrow', participants: 8, type: 'group' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl p-6 text-white mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">Journalist Dashboard</h1>
            <p className="text-blue-100 text-lg">
              Welcome back, {user?.name}! Here's your professional overview.
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="text-right">
              <div className="text-2xl font-bold">{user?.points}</div>
              <div className="text-blue-200 text-sm">Cambliss Points</div>
            </div>
            <Award className="w-12 h-12 text-yellow-300" />
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200 mb-8">
        <nav className="flex space-x-8">
          {[
            { id: 'overview', label: 'Overview', icon: TrendingUp },
            { id: 'content', label: 'My Content', icon: BookOpen },
            { id: 'appointments', label: 'Appointments', icon: Calendar },
            { id: 'marketplace', label: 'Marketplace', icon: DollarSign }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === tab.id
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          ))}
        </nav>
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <div className="space-y-8">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                    <div className="flex items-center space-x-2">
                      <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                      <span className={`text-sm font-medium ${stat.color}`}>{stat.change}</span>
                    </div>
                  </div>
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${stat.color.replace('text-', 'bg-').replace('-600', '-100')}`}>
                    <stat.icon className={`w-6 h-6 ${stat.color}`} />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Recent Activity */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Recent Sales */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-gray-900">Recent Sales</h3>
                <button className="text-blue-600 hover:text-blue-500 text-sm font-medium">View all</button>
              </div>
              <div className="space-y-4">
                {recentSales.map((sale, index) => (
                  <div key={index} className="flex items-center space-x-4 p-3 hover:bg-gray-50 rounded-lg">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                      sale.type === 'report' ? 'bg-blue-100' :
                      sale.type === 'consultation' ? 'bg-green-100' :
                      sale.type === 'ebook' ? 'bg-purple-100' : 'bg-orange-100'
                    }`}>
                      {sale.type === 'report' ? <FileText className="w-5 h-5 text-blue-600" /> :
                       sale.type === 'consultation' ? <MessageSquare className="w-5 h-5 text-green-600" /> :
                       sale.type === 'ebook' ? <BookOpen className="w-5 h-5 text-purple-600" /> :
                       <Video className="w-5 h-5 text-orange-600" />}
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">{sale.title}</p>
                      <p className="text-sm text-gray-500">Sold to {sale.buyer} • {sale.date}</p>
                    </div>
                    <div className="font-semibold text-green-600">{sale.price}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Upcoming Appointments */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-gray-900">Upcoming Appointments</h3>
                <button className="bg-blue-600 text-white px-3 py-1 rounded-lg text-sm hover:bg-blue-700 flex items-center space-x-1">
                  <Plus className="w-4 h-4" />
                  <span>Schedule</span>
                </button>
              </div>
              <div className="space-y-4">
                {upcomingAppointments.map((appointment, index) => (
                  <div key={index} className="flex items-center space-x-4 p-3 hover:bg-gray-50 rounded-lg">
                    <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center">
                      {appointment.type === 'group' ? 
                        <Users className="w-5 h-5 text-indigo-600" /> :
                        <MessageSquare className="w-5 h-5 text-indigo-600" />
                      }
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">{appointment.title}</p>
                      <p className="text-sm text-gray-500 flex items-center">
                        <Clock className="w-3 h-3 mr-1" />
                        {appointment.time} • {appointment.participants} participant{appointment.participants > 1 ? 's' : ''}
                      </p>
                    </div>
                    <button className="text-blue-600 hover:text-blue-500 text-sm font-medium">Join</button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Content Tab */}
      {activeTab === 'content' && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">My Published Content</h3>
            <div className="flex space-x-3">
              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700 flex items-center space-x-2">
                <Plus className="w-4 h-4" />
                <span>New Article</span>
              </button>
              <button className="bg-green-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-green-700 flex items-center space-x-2">
                <BookOpen className="w-4 h-4" />
                <span>Publish E-book</span>
              </button>
            </div>
          </div>
          <div className="text-center py-12">
            <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h4 className="text-lg font-medium text-gray-900 mb-2">No content published yet</h4>
            <p className="text-gray-500 mb-4">Start creating and publishing your journalistic work.</p>
            <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700">
              Create Your First Article
            </button>
          </div>
        </div>
      )}

      {/* Appointments Tab */}
      {activeTab === 'appointments' && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Schedule & Appointments</h3>
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700 flex items-center space-x-2">
              <Calendar className="w-4 h-4" />
              <span>Schedule Meeting</span>
            </button>
          </div>
          <div className="space-y-4">
            {upcomingAppointments.map((appointment, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium text-gray-900">{appointment.title}</h4>
                    <p className="text-sm text-gray-500 mt-1">{appointment.time}</p>
                  </div>
                  <div className="flex space-x-2">
                    <button className="text-blue-600 hover:text-blue-500 text-sm font-medium">Edit</button>
                    <button className="text-red-600 hover:text-red-500 text-sm font-medium">Cancel</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Marketplace Tab */}
      {activeTab === 'marketplace' && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Marketplace Sales</h3>
            <div className="flex space-x-3">
              <button className="bg-green-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-green-700">
                List New Item
              </button>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-300">
              <BookOpen className="w-8 h-8 text-gray-400 mx-auto mb-4" />
              <h4 className="font-medium text-gray-900 mb-2">Sell E-books</h4>
              <p className="text-sm text-gray-500 mb-4">Share your expertise through digital publications</p>
              <button className="text-blue-600 hover:text-blue-500 font-medium">Get Started</button>
            </div>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-300">
              <FileText className="w-8 h-8 text-gray-400 mx-auto mb-4" />
              <h4 className="font-medium text-gray-900 mb-2">Research Reports</h4>
              <p className="text-sm text-gray-500 mb-4">Monetize your investigative research</p>
              <button className="text-blue-600 hover:text-blue-500 font-medium">Upload Report</button>
            </div>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-300">
              <MessageSquare className="w-8 h-8 text-gray-400 mx-auto mb-4" />
              <h4 className="font-medium text-gray-900 mb-2">Consultations</h4>
              <p className="text-sm text-gray-500 mb-4">Offer 1-on-1 sessions with other journalists</p>
              <button className="text-blue-600 hover:text-blue-500 font-medium">Set Availability</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}