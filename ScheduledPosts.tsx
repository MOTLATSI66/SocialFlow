import React, { useState } from 'react';
import { Calendar, Clock, Edit3, Trash2, Copy, Eye, MoreVertical } from 'lucide-react';

const ScheduledPosts: React.FC = () => {
  const [selectedTab, setSelectedTab] = useState<'scheduled' | 'drafts' | 'published'>('scheduled');
  const [selectedPost, setSelectedPost] = useState<number | null>(null);

  const scheduledPosts = [
    {
      id: 1,
      content: 'Excited to announce our new product launch! 🚀 After months of development...',
      platforms: ['facebook', 'linkedin', 'instagram'],
      scheduledFor: '2025-01-20T14:30',
      status: 'scheduled',
      engagement: { likes: 0, shares: 0, comments: 0 }
    },
    {
      id: 2,
      content: 'Behind the scenes of our team meeting today. Great discussions about...',
      platforms: ['linkedin'],
      scheduledFor: '2025-01-19T09:00',
      status: 'scheduled',
      engagement: { likes: 0, shares: 0, comments: 0 }
    },
    {
      id: 3,
      content: 'Weekend vibes! What are your weekend plans? Share them below 👇',
      platforms: ['facebook', 'instagram'],
      scheduledFor: '2025-01-21T18:00',
      status: 'scheduled',
      engagement: { likes: 0, shares: 0, comments: 0 }
    }
  ];

  const publishedPosts = [
    {
      id: 4,
      content: 'Thank you to all our customers for the amazing feedback on our latest update!',
      platforms: ['facebook', 'linkedin'],
      scheduledFor: '2025-01-18T12:00',
      status: 'published',
      engagement: { likes: 24, shares: 8, comments: 12 }
    },
    {
      id: 5,
      content: 'Monday motivation: Start your week with a positive mindset! 💪',
      platforms: ['instagram'],
      scheduledFor: '2025-01-15T08:00',
      status: 'published',
      engagement: { likes: 156, shares: 23, comments: 31 }
    }
  ];

  const draftPosts = [
    {
      id: 6,
      content: 'Working on something exciting... stay tuned! 👀',
      platforms: ['facebook', 'linkedin', 'instagram'],
      scheduledFor: null,
      status: 'draft',
      engagement: { likes: 0, shares: 0, comments: 0 }
    }
  ];

  const getPlatformColor = (platform: string) => {
    switch (platform) {
      case 'facebook': return 'bg-blue-500';
      case 'linkedin': return 'bg-blue-600';
      case 'instagram': return 'bg-gradient-to-r from-purple-500 to-pink-500';
      default: return 'bg-gray-500';
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit'
    });
  };

  const getCurrentPosts = () => {
    switch (selectedTab) {
      case 'scheduled': return scheduledPosts;
      case 'published': return publishedPosts;
      case 'drafts': return draftPosts;
      default: return scheduledPosts;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'scheduled': return 'bg-blue-100 text-blue-800';
      case 'published': return 'bg-green-100 text-green-800';
      case 'draft': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">Content Management</h2>
        <div className="flex items-center space-x-2">
          <select className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500">
            <option>All Platforms</option>
            <option>Facebook</option>
            <option>LinkedIn</option>
            <option>Instagram</option>
          </select>
          <select className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500">
            <option>This Week</option>
            <option>This Month</option>
            <option>All Time</option>
          </select>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="flex space-x-8">
          {[
            { id: 'scheduled', label: 'Scheduled', count: scheduledPosts.length },
            { id: 'published', label: 'Published', count: publishedPosts.length },
            { id: 'drafts', label: 'Drafts', count: draftPosts.length }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSelectedTab(tab.id as any)}
              className={`pb-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                selectedTab === tab.id
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              {tab.label}
              <span className="ml-2 bg-gray-100 text-gray-600 rounded-full px-2 py-1 text-xs">
                {tab.count}
              </span>
            </button>
          ))}
        </nav>
      </div>

      {/* Stats */}
      {selectedTab === 'published' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div className="bg-white rounded-lg p-6 border border-gray-200">
            <div className="text-2xl font-bold text-gray-900">1,247</div>
            <div className="text-gray-600">Total Likes</div>
            <div className="text-green-600 text-sm">+12% from last week</div>
          </div>
          <div className="bg-white rounded-lg p-6 border border-gray-200">
            <div className="text-2xl font-bold text-gray-900">89</div>
            <div className="text-gray-600">Total Shares</div>
            <div className="text-green-600 text-sm">+8% from last week</div>
          </div>
          <div className="bg-white rounded-lg p-6 border border-gray-200">
            <div className="text-2xl font-bold text-gray-900">156</div>
            <div className="text-gray-600">Total Comments</div>
            <div className="text-green-600 text-sm">+15% from last week</div>
          </div>
        </div>
      )}

      {/* Posts List */}
      <div className="bg-white rounded-lg border border-gray-200">
        <div className="p-6 space-y-4">
          {getCurrentPosts().map((post) => (
            <div
              key={post.id}
              className="border border-gray-100 rounded-lg p-4 hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  {/* Post Content */}
                  <p className="text-gray-900 mb-3 line-clamp-2">
                    {post.content}
                  </p>

                  {/* Post Meta */}
                  <div className="flex items-center space-x-4 text-sm text-gray-500 mb-3">
                    <div className="flex items-center space-x-2">
                      <div className="flex space-x-1">
                        {post.platforms.map((platform) => (
                          <div
                            key={platform}
                            className={`w-4 h-4 rounded ${getPlatformColor(platform)}`}
                            title={platform}
                          />
                        ))}
                      </div>
                      <span>{post.platforms.length} platform{post.platforms.length > 1 ? 's' : ''}</span>
                    </div>
                    
                    {post.scheduledFor && (
                      <div className="flex items-center space-x-1">
                        <Clock className="w-4 h-4" />
                        <span>{formatDate(post.scheduledFor)}</span>
                      </div>
                    )}

                    <span className={`px-2 py-1 rounded-full text-xs ${getStatusColor(post.status)}`}>
                      {post.status}
                    </span>
                  </div>

                  {/* Engagement Stats */}
                  {post.status === 'published' && (
                    <div className="flex items-center space-x-4 text-sm text-gray-500">
                      <span>{post.engagement.likes} likes</span>
                      <span>{post.engagement.shares} shares</span>
                      <span>{post.engagement.comments} comments</span>
                    </div>
                  )}
                </div>

                {/* Actions */}
                <div className="flex items-center space-x-2 relative">
                  <button
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                    title="Preview"
                  >
                    <Eye className="w-4 h-4 text-gray-500" />
                  </button>
                  <button
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                    title="Edit"
                  >
                    <Edit3 className="w-4 h-4 text-gray-500" />
                  </button>
                  <button
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                    title="Duplicate"
                  >
                    <Copy className="w-4 h-4 text-gray-500" />
                  </button>
                  <button
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                    title="Delete"
                  >
                    <Trash2 className="w-4 h-4 text-red-500" />
                  </button>
                  <button
                    onClick={() => setSelectedPost(selectedPost === post.id ? null : post.id)}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <MoreVertical className="w-4 h-4 text-gray-500" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {getCurrentPosts().length === 0 && (
          <div className="text-center py-12">
            <Calendar className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              No {selectedTab} posts
            </h3>
            <p className="text-gray-500">
              {selectedTab === 'scheduled' && "You don't have any scheduled posts yet."}
              {selectedTab === 'published' && "No posts have been published yet."}
              {selectedTab === 'drafts' && "You don't have any draft posts."}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ScheduledPosts;