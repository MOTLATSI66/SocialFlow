import React, { useState } from 'react';
import { Users, Heart, MessageSquare, ArrowUp, ArrowDown } from 'lucide-react';

const Analytics: React.FC = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('7d');
  const [selectedPlatform, setSelectedPlatform] = useState('all');

  const periods = [
    { id: '7d', name: 'Last 7 Days' },
    { id: '30d', name: 'Last 30 Days' },
    { id: '90d', name: 'Last 90 Days' },
    { id: '1y', name: 'Last Year' }
  ];

  const platforms = [
    { id: 'all', name: 'All Platforms' },
    { id: 'facebook', name: 'Facebook' },
    { id: 'linkedin', name: 'LinkedIn' },
    { id: 'instagram', name: 'Instagram' }
  ];

  const overallStats = [
    {
      title: 'Total Reach',
      value: '24.5K',
      change: '+12.3%',
      trend: 'up',
      icon: Users,
      color: 'blue'
    },
    {
      title: 'Engagement Rate',
      value: '4.2%',
      change: '+0.8%',
      trend: 'up',
      icon: Heart,
      color: 'green'
    },
    {
      title: 'Total Likes',
      value: '1,247',
      change: '+15.2%',
      trend: 'up',
      icon: Heart,
      color: 'purple'
    },
    {
      title: 'Comments',
      value: '189',
      change: '-5.1%',
      trend: 'down',
      icon: MessageSquare,
      color: 'orange'
    }
  ];

  const platformStats = [
    {
      platform: 'Facebook',
      color: 'bg-blue-500',
      reach: '12.3K',
      engagement: '3.8%',
      posts: 15,
      topPost: 'Product launch announcement',
      growth: '+8.2%'
    },
    {
      platform: 'LinkedIn',
      color: 'bg-blue-600',
      reach: '8.1K',
      engagement: '5.1%',
      posts: 12,
      topPost: 'Industry insights article',
      growth: '+12.5%'
    },
    {
      platform: 'Instagram',
      color: 'bg-gradient-to-r from-purple-500 to-pink-500',
      reach: '4.1K',
      engagement: '6.3%',
      posts: 8,
      topPost: 'Behind the scenes video',
      growth: '+18.7%'
    }
  ];

  const topPosts = [
    {
      id: 1,
      content: 'Excited to announce our new product launch! 🚀',
      platform: 'facebook',
      reach: 3420,
      likes: 156,
      comments: 23,
      shares: 12,
      engagement: '5.6%',
      date: '2025-01-15'
    },
    {
      id: 2,
      content: 'Industry insights: The future of remote work',
      platform: 'linkedin',
      reach: 2890,
      likes: 89,
      comments: 34,
      shares: 18,
      engagement: '4.9%',
      date: '2025-01-12'
    },
    {
      id: 3,
      content: 'Behind the scenes at our team meeting 👥',
      platform: 'instagram',
      reach: 1560,
      likes: 234,
      comments: 45,
      shares: 8,
      engagement: '18.4%',
      date: '2025-01-10'
    }
  ];

  const engagementData = [
    { day: 'Mon', likes: 45, comments: 12, shares: 8 },
    { day: 'Tue', likes: 52, comments: 18, shares: 6 },
    { day: 'Wed', likes: 38, comments: 15, shares: 12 },
    { day: 'Thu', likes: 73, comments: 22, shares: 15 },
    { day: 'Fri', likes: 61, comments: 19, shares: 9 },
    { day: 'Sat', likes: 29, comments: 8, shares: 4 },
    { day: 'Sun', likes: 34, comments: 11, shares: 7 }
  ];

  const getPlatformColor = (platform: string) => {
    switch (platform) {
      case 'facebook': return 'bg-blue-500';
      case 'linkedin': return 'bg-blue-600';
      case 'instagram': return 'bg-gradient-to-r from-purple-500 to-pink-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
        <h2 className="text-2xl font-bold text-gray-900">Analytics Dashboard</h2>
        <div className="flex space-x-4">
          <select
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
            title="Select period"
          >
            {periods.map((period) => (
              <option key={period.id} value={period.id}>
                {period.name}
              </option>
            ))}
          </select>
          <select
            value={selectedPlatform}
            onChange={(e) => setSelectedPlatform(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
            title="Select platform"
          >
            {platforms.map((platform) => (
              <option key={platform.id} value={platform.id}>
                {platform.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Overall Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {overallStats.map((stat, index) => {
          const Icon = stat.icon;
          const TrendIcon = stat.trend === 'up' ? ArrowUp : ArrowDown;
          return (
            <div key={index} className="bg-white rounded-lg p-6 border border-gray-200">
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center bg-${stat.color}-100`}>
                  <Icon className={`w-6 h-6 text-${stat.color}-600`} />
                </div>
                <div className={`flex items-center text-sm ${stat.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                  <TrendIcon className="w-4 h-4 mr-1" />
                  {stat.change}
                </div>
              </div>
              <div className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</div>
              <div className="text-gray-600 text-sm">{stat.title}</div>
            </div>
          );
        })}
      </div>

      {/* Engagement Chart */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Weekly Engagement</h3>
        <div className="h-64 flex items-end justify-between space-x-2">
          {engagementData.map((data, index) => {
            const maxHeight = Math.max(...engagementData.map(d => d.likes + d.comments + d.shares));
            
            return (
              <div key={index} className="flex-1 flex flex-col items-center">
                <div className="w-full max-w-16 space-y-1 mb-2">
                  <div
                    className="bg-blue-500 rounded-t chart-bar-likes"
                    data-height={(data.likes / maxHeight) * 200}
                    title={`${data.likes} likes`}
                  />
                  <div
                    className="bg-green-500 chart-bar-comments"
                    data-height={(data.comments / maxHeight) * 200}
                    title={`${data.comments} comments`}
                  />
                  <div
                    className="bg-purple-500 rounded-b chart-bar-shares"
                    data-height={(data.shares / maxHeight) * 200}
                    title={`${data.shares} shares`}
                  />
                </div>
                <span className="text-xs text-gray-500">{data.day}</span>
              </div>
            );
          })}
        </div>
        <div className="flex items-center justify-center space-x-6 mt-4 text-sm">
          <div className="flex items-center">
            <div className="w-3 h-3 bg-blue-500 rounded mr-2" />
            <span>Likes</span>
          </div>
          <div className="flex items-center">
            <div className="w-3 h-3 bg-green-500 rounded mr-2" />
            <span>Comments</span>
          </div>
          <div className="flex items-center">
            <div className="w-3 h-3 bg-purple-500 rounded mr-2" />
            <span>Shares</span>
          </div>
        </div>
      </div>

      {/* Platform Performance */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Platform Performance</h3>
        <div className="space-y-4">
          {platformStats.map((platform, index) => (
            <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-4">
                <div className={`w-3 h-3 rounded-full ${platform.color}`} />
                <div>
                  <div className="font-medium text-gray-900">{platform.platform}</div>
                  <div className="text-sm text-gray-500">{platform.posts} posts this period</div>
                </div>
              </div>
              <div className="flex items-center space-x-8 text-sm">
                <div className="text-center">
                  <div className="font-semibold text-gray-900">{platform.reach}</div>
                  <div className="text-gray-500">Reach</div>
                </div>
                <div className="text-center">
                  <div className="font-semibold text-gray-900">{platform.engagement}</div>
                  <div className="text-gray-500">Engagement</div>
                </div>
                <div className="text-center">
                  <div className="font-semibold text-green-600">{platform.growth}</div>
                  <div className="text-gray-500">Growth</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Top Performing Posts */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Top Performing Posts</h3>
        <div className="space-y-4">
          {topPosts.map((post) => (
            <div key={post.id} className="border border-gray-100 rounded-lg p-4">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <p className="text-gray-900 mb-2">{post.content}</p>
                  <div className="flex items-center space-x-2 text-sm text-gray-500">
                    <div className={`w-4 h-4 rounded ${getPlatformColor(post.platform)}`} />
                    <span>{post.platform}</span>
                    <span>•</span>
                    <span>{post.date}</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-lg font-semibold text-gray-900">{post.engagement}</div>
                  <div className="text-sm text-gray-500">Engagement Rate</div>
                </div>
              </div>
              <div className="grid grid-cols-4 gap-4 text-sm">
                <div className="text-center">
                  <div className="font-semibold text-gray-900">{post.reach.toLocaleString()}</div>
                  <div className="text-gray-500">Reach</div>
                </div>
                <div className="text-center">
                  <div className="font-semibold text-gray-900">{post.likes}</div>
                  <div className="text-gray-500">Likes</div>
                </div>
                <div className="text-center">
                  <div className="font-semibold text-gray-900">{post.comments}</div>
                  <div className="text-gray-500">Comments</div>
                </div>
                <div className="text-center">
                  <div className="font-semibold text-gray-900">{post.shares}</div>
                  <div className="text-gray-500">Shares</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Insights & Recommendations */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">AI Insights & Recommendations</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-medium text-gray-900 mb-2">🎯 Optimal Posting Times</h4>
            <p className="text-gray-600 text-sm mb-3">
              Your audience is most active on weekdays between 2-4 PM. Consider scheduling more posts during these peak hours.
            </p>
          </div>
          <div>
            <h4 className="font-medium text-gray-900 mb-2">📈 Content Performance</h4>
            <p className="text-gray-600 text-sm mb-3">
              Behind-the-scenes content performs 40% better than promotional posts. Try sharing more authentic, human moments.
            </p>
          </div>
          <div>
            <h4 className="font-medium text-gray-900 mb-2">🚀 Growth Opportunity</h4>
            <p className="text-gray-600 text-sm mb-3">
              Instagram engagement is up 18.7%. Consider increasing your posting frequency on this platform.
            </p>
          </div>
          <div>
            <h4 className="font-medium text-gray-900 mb-2">💡 Content Suggestion</h4>
            <p className="text-gray-600 text-sm mb-3">
              Educational posts receive 25% more comments. Create more how-to content and industry insights.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;