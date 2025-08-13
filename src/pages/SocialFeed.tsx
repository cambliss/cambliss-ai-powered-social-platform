import React, { useState } from 'react';
import { 
  Plus, 
  Image, 
  Video, 
  FileText, 
  Send, 
  Heart, 
  MessageCircle, 
  Repeat2, 
  Shield,
  Camera,
  Mic,
  CheckCircle
} from 'lucide-react';
import { useNews } from '../contexts/NewsContext';
import { useAuth } from '../contexts/AuthContext';

export default function SocialFeed() {
  const { socialPosts, addSocialPost, likeSocialPost } = useNews();
  const { user, updateUser } = useAuth();
  const [isPosting, setIsPosting] = useState(false);
  const [postContent, setPostContent] = useState('');
  const [postType, setPostType] = useState<'text' | 'image' | 'video' | 'document'>('text');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  const popularTags = [
    'breaking', 'investigation', 'local', 'global', 'politics', 'environment',
    'health', 'technology', 'business', 'social', 'urgent', 'verified'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!postContent.trim()) return;

    addSocialPost({
      author: {
        name: user?.name || 'Anonymous',
        avatar: user?.avatar || 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
        role: user?.role === 'journalist' ? 'journalist' : 'citizen_reporter',
        isVerified: user?.isVerified || false
      },
      content: postContent,
      type: postType,
      tags: selectedTags,
      isEncrypted: postContent.includes('#encrypted') || postContent.includes('#sensitive')
    });

    // Award points for posting
    if (user) {
      updateUser({ points: user.points + 10 });
    }

    setPostContent('');
    setSelectedTags([]);
    setIsPosting(false);
  };

  const toggleTag = (tag: string) => {
    setSelectedTags(prev =>
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    );
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl p-6 text-white mb-8">
        <h1 className="text-3xl font-bold mb-2">Raise Your Voice</h1>
        <p className="text-indigo-100 text-lg">
          Connect with journalists worldwide. Share breaking news, collaborate on investigations, and make your voice heard.
        </p>
        <div className="flex items-center space-x-6 mt-4 text-sm">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-green-400 rounded-full"></div>
            <span>2,347 journalists online</span>
          </div>
          <div className="flex items-center space-x-2">
            <Shield className="w-4 h-4" />
            <span>End-to-end encrypted</span>
          </div>
        </div>
      </div>

      {/* Post Creator */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
        <div className="flex items-start space-x-4">
          <img
            src={user?.avatar}
            alt={user?.name}
            className="w-12 h-12 rounded-full object-cover flex-shrink-0"
          />
          <div className="flex-1">
            {!isPosting ? (
              <button
                onClick={() => setIsPosting(true)}
                className="w-full text-left p-4 text-gray-500 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                What's happening in your area? Share news, insights, or ask for collaboration...
              </button>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <textarea
                  value={postContent}
                  onChange={(e) => setPostContent(e.target.value)}
                  placeholder="What's happening in your area? Share news, insights, or ask for collaboration..."
                  className="w-full p-4 border border-gray-300 rounded-lg resize-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  rows={4}
                  autoFocus
                />

                {/* Post Type Selection */}
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-600">Attach:</span>
                  {[
                    { type: 'text', icon: FileText, label: 'Text' },
                    { type: 'image', icon: Camera, label: 'Image' },
                    { type: 'video', icon: Video, label: 'Video' },
                    { type: 'document', icon: FileText, label: 'Document' }
                  ].map(({ type, icon: Icon, label }) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setPostType(type as any)}
                      className={`flex items-center space-x-1 px-3 py-1 rounded-full text-sm transition-colors ${
                        postType === type
                          ? 'bg-indigo-600 text-white'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span>{label}</span>
                    </button>
                  ))}
                </div>

                {/* Tags */}
                <div>
                  <div className="text-sm text-gray-600 mb-2">Add tags to increase visibility:</div>
                  <div className="flex flex-wrap gap-2">
                    {popularTags.map(tag => (
                      <button
                        key={tag}
                        type="button"
                        onClick={() => toggleTag(tag)}
                        className={`px-3 py-1 rounded-full text-sm transition-colors ${
                          selectedTags.includes(tag)
                            ? 'bg-indigo-600 text-white'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        #{tag}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="text-sm text-gray-500">
                      {postContent.length}/500 characters
                    </div>
                    {(postContent.includes('#encrypted') || postContent.includes('#sensitive')) && (
                      <div className="flex items-center space-x-1 text-green-600 text-sm">
                        <Shield className="w-4 h-4" />
                        <span>Encrypted post</span>
                      </div>
                    )}
                  </div>
                  <div className="flex items-center space-x-3">
                    <button
                      type="button"
                      onClick={() => {
                        setIsPosting(false);
                        setPostContent('');
                        setSelectedTags([]);
                      }}
                      className="px-4 py-2 text-gray-600 hover:text-gray-800"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={!postContent.trim()}
                      className="bg-indigo-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-indigo-700 transition-colors disabled:opacity-50 flex items-center space-x-2"
                    >
                      <Send className="w-4 h-4" />
                      <span>Post</span>
                    </button>
                  </div>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Social Posts */}
      <div className="space-y-6">
        {socialPosts.map((post) => (
          <div key={post.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
            {/* Post Header */}
            <div className="flex items-start space-x-4 mb-4">
              <img
                src={post.author.avatar}
                alt={post.author.name}
                className="w-12 h-12 rounded-full object-cover flex-shrink-0"
              />
              <div className="flex-1">
                <div className="flex items-center space-x-2">
                  <h3 className="font-semibold text-gray-900">{post.author.name}</h3>
                  {post.author.isVerified && (
                    <CheckCircle className="w-4 h-4 text-blue-500" />
                  )}
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    post.author.role === 'journalist'
                      ? 'bg-blue-100 text-blue-800'
                      : 'bg-green-100 text-green-800'
                  }`}>
                    {post.author.role === 'journalist' ? 'Journalist' : 'Citizen Reporter'}
                  </span>
                  {post.isEncrypted && (
                    <div className="flex items-center space-x-1 bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs">
                      <Shield className="w-3 h-3" />
                      <span>Encrypted</span>
                    </div>
                  )}
                </div>
                <p className="text-sm text-gray-500">{formatDate(post.timestamp)}</p>
              </div>
            </div>

            {/* Post Content */}
            <div className="mb-4">
              <p className="text-gray-800 leading-relaxed mb-3">{post.content}</p>
              
              {post.mediaUrl && (
                <div className="rounded-lg overflow-hidden">
                  {post.type === 'image' ? (
                    <img src={post.mediaUrl} alt="Post media" className="w-full h-64 object-cover" />
                  ) : post.type === 'video' ? (
                    <div className="bg-gray-100 h-64 flex items-center justify-center">
                      <Video className="w-8 h-8 text-gray-400" />
                      <span className="ml-2 text-gray-600">Video content</span>
                    </div>
                  ) : null}
                </div>
              )}

              {/* Tags */}
              {post.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-3">
                  {post.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="text-xs text-indigo-600 bg-indigo-50 px-2 py-1 rounded-full"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Post Actions */}
            <div className="flex items-center justify-between border-t border-gray-100 pt-4">
              <div className="flex items-center space-x-6">
                <button 
                  onClick={() => likeSocialPost(post.id)}
                  className="flex items-center space-x-2 text-gray-500 hover:text-red-500 transition-colors"
                >
                  <Heart className="w-5 h-5" />
                  <span className="text-sm font-medium">{post.likes}</span>
                </button>
                <button className="flex items-center space-x-2 text-gray-500 hover:text-blue-500 transition-colors">
                  <MessageCircle className="w-5 h-5" />
                  <span className="text-sm font-medium">{post.comments}</span>
                </button>
                <button className="flex items-center space-x-2 text-gray-500 hover:text-green-500 transition-colors">
                  <Repeat2 className="w-5 h-5" />
                  <span className="text-sm font-medium">{post.reposts}</span>
                </button>
              </div>
              
              <div className="flex items-center space-x-3">
                <button className="text-sm text-gray-500 hover:text-gray-700">
                  Share
                </button>
                <button className="text-sm text-gray-500 hover:text-gray-700">
                  Report
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {socialPosts.length === 0 && (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Plus className="w-8 h-8 text-indigo-600" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No posts yet</h3>
          <p className="text-gray-500">Be the first to share something with the community!</p>
        </div>
      )}
    </div>
  );
}