import React, { useState } from 'react';
import { 
  User, 
  Settings, 
  Shield, 
  Award, 
  Edit, 
  Check, 
  X,
  Camera,
  Globe,
  MapPin,
  Calendar,
  Mail,
  Link as LinkIcon
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export default function ProfilePage() {
  const { user, updateUser } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    name: user?.name || '',
    bio: 'Passionate journalist covering climate change and environmental policy. Based in San Francisco.',
    location: 'San Francisco, CA',
    website: 'https://example.com',
    twitter: '@johndoe'
  });

  const handleSave = () => {
    if (user) {
      updateUser({ name: editData.name });
    }
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditData({
      name: user?.name || '',
      bio: 'Passionate journalist covering climate change and environmental policy. Based in San Francisco.',
      location: 'San Francisco, CA',
      website: 'https://example.com',
      twitter: '@johndoe'
    });
    setIsEditing(false);
  };

  const achievements = [
    { title: 'First Article Published', description: 'Published your first article on Cambliss', date: 'Jan 10, 2025' },
    { title: '100 Cambliss Points', description: 'Earned your first 100 points through contributions', date: 'Jan 12, 2025' },
    { title: 'Community Contributor', description: 'Made valuable contributions to the journalism community', date: 'Jan 14, 2025' },
    { title: 'Verified Journalist', description: 'Completed professional verification process', date: 'Jan 15, 2025' }
  ];

  const subscriptionFeatures = {
    free: ['Basic news feed', 'Community access', 'Basic messaging'],
    premium: ['Unlimited AI curation', 'Voice articles', 'Encrypted messaging', 'Mobile app'],
    pro: ['Everything in Premium', 'API access', 'Advanced analytics', 'White-label options']
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Profile Header */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden mb-8">
        <div className="h-32 bg-gradient-to-r from-blue-500 to-indigo-600"></div>
        <div className="relative px-6 pb-6">
          <div className="flex items-end space-x-6 -mt-16">
            <div className="relative">
              <img
                src={user?.avatar}
                alt={user?.name}
                className="w-32 h-32 rounded-full border-4 border-white object-cover"
              />
              {!isEditing && (
                <button className="absolute bottom-2 right-2 bg-blue-600 text-white p-2 rounded-full hover:bg-blue-700">
                  <Camera className="w-4 h-4" />
                </button>
              )}
            </div>
            <div className="flex-1 pb-4">
              {isEditing ? (
                <div className="space-y-4">
                  <input
                    type="text"
                    value={editData.name}
                    onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                    className="text-2xl font-bold text-gray-900 bg-transparent border-b-2 border-blue-500 focus:outline-none"
                  />
                  <div className="flex space-x-3">
                    <button
                      onClick={handleSave}
                      className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center space-x-2"
                    >
                      <Check className="w-4 h-4" />
                      <span>Save</span>
                    </button>
                    <button
                      onClick={handleCancel}
                      className="bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600 flex items-center space-x-2"
                    >
                      <X className="w-4 h-4" />
                      <span>Cancel</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex items-center justify-between">
                  <div>
                    <h1 className="text-2xl font-bold text-gray-900">{user?.name}</h1>
                    <div className="flex items-center space-x-4 mt-2 text-gray-600">
                      <span className="capitalize bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-sm">
                        {user?.role?.replace('_', ' ')}
                      </span>
                      {user?.isVerified && (
                        <div className="flex items-center space-x-1 text-green-600">
                          <Shield className="w-4 h-4" />
                          <span className="text-sm">Verified</span>
                        </div>
                      )}
                      <div className="flex items-center space-x-1 text-yellow-600">
                        <Award className="w-4 h-4" />
                        <span className="text-sm">{user?.points} Points</span>
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => setIsEditing(true)}
                    className="bg-gray-100 text-gray-600 px-4 py-2 rounded-lg hover:bg-gray-200 flex items-center space-x-2"
                  >
                    <Edit className="w-4 h-4" />
                    <span>Edit Profile</span>
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Profile Details */}
          <div className="mt-6 space-y-4">
            <p className="text-gray-700">{editData.bio}</p>
            <div className="flex flex-wrap items-center gap-6 text-sm text-gray-600">
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4" />
                <span>{editData.location}</span>
              </div>
              <div className="flex items-center space-x-2">
                <LinkIcon className="w-4 h-4" />
                <a href={editData.website} className="text-blue-600 hover:underline">{editData.website}</a>
              </div>
              <div className="flex items-center space-x-2">
                <Globe className="w-4 h-4" />
                <span>{editData.twitter}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Calendar className="w-4 h-4" />
                <span>Joined January 2025</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
          {/* Subscription Status */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Subscription</h3>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h4 className="font-medium text-gray-900 capitalize">{user?.subscription} Plan</h4>
                <p className="text-sm text-gray-500">
                  {user?.subscription === 'free' ? 'Free forever' : 
                   user?.subscription === 'premium' ? '$9.99/month' : '$19.99/month'}
                </p>
              </div>
              <div className={`px-3 py-1 rounded-full text-sm font-medium ${
                user?.subscription === 'free' ? 'bg-gray-100 text-gray-800' :
                user?.subscription === 'premium' ? 'bg-blue-100 text-blue-800' :
                'bg-purple-100 text-purple-800'
              }`}>
                {user?.subscription}
              </div>
            </div>
            <div className="space-y-2">
              {subscriptionFeatures[user?.subscription as keyof typeof subscriptionFeatures]?.map((feature, index) => (
                <div key={index} className="flex items-center space-x-2 text-sm text-gray-600">
                  <Check className="w-4 h-4 text-green-500" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
            {user?.subscription !== 'pro' && (
              <div className="mt-4 pt-4 border-t border-gray-200">
                <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 text-sm">
                  Upgrade Plan
                </button>
              </div>
            )}
          </div>

          {/* Interests */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Interests</h3>
            <div className="flex flex-wrap gap-2">
              {user?.interests?.map((interest, index) => (
                <span
                  key={index}
                  className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm font-medium"
                >
                  {interest}
                </span>
              ))}
              <button className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-sm hover:bg-gray-200 flex items-center space-x-1">
                <Edit className="w-3 h-3" />
                <span>Edit</span>
              </button>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-8">
          {/* Achievements */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Achievements</h3>
            <div className="space-y-4">
              {achievements.map((achievement, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center">
                    <Award className="w-4 h-4 text-yellow-600" />
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900 text-sm">{achievement.title}</h4>
                    <p className="text-xs text-gray-500">{achievement.description}</p>
                    <p className="text-xs text-gray-400 mt-1">{achievement.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Stats */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Stats</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Articles Read</span>
                <span className="font-medium">247</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Posts Shared</span>
                <span className="font-medium">32</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Comments Made</span>
                <span className="font-medium">156</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Articles Liked</span>
                <span className="font-medium">423</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}