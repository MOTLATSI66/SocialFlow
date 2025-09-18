import React, { useState } from 'react';
import StatCard from './StatCard';
import { MessageSquare, Clock, TrendingUp, Users, ArrowUp, ArrowDown, Calendar, Bot, ShoppingCart, BarChart3, Zap } from 'lucide-react';
import { UserProfile } from '../lib/supabase';
import { usePersonalizedRecommendations } from '../hooks/usePersonalizedRecommendations';

interface DashboardProps {
  onCreatePost: () => void;
  userProfile: UserProfile | null;
}

const Dashboard: React.FC<DashboardProps> = ({ onCreatePost, userProfile }) => {
  const [loading, setLoading] = useState(true);
  const recommendations = usePersonalizedRecommendations(userProfile);

  // Simulate loading for smooth UX
  React.useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="space-y-6 animate-pulse">
        {/* Welcome Section Skeleton */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-6 text-white">
          <div className="h-8 bg-blue-400 rounded w-3/4 mb-2"></div>
          <div className="h-4 bg-blue-400 rounded w-1/2 mb-4"></div>
          <div className="h-10 bg-white rounded w-40"></div>
        </div>

        {/* Stats Grid Skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="bg-white rounded-lg p-6 border border-gray-200">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-gray-200 rounded-lg"></div>
                <div className="w-16 h-4 bg-gray-200 rounded"></div>
              </div>
              <div className="h-8 bg-gray-200 rounded w-20 mb-1"></div>
              <div className="h-4 bg-gray-200 rounded w-24"></div>
            </div>
          ))}
        </div>

        {/* Content Skeleton */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white rounded-lg border border-gray-200 p-6">
            <div className="h-6 bg-gray-200 rounded w-32 mb-4"></div>
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="border border-gray-100 rounded-lg p-4">
                  <div className="h-4 bg-gray-200 rounded w-full mb-2"></div>
                  <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="h-6 bg-gray-200 rounded w-32 mb-4"></div>
            <div className="space-y-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
                  <div className="w-12 h-4 bg-gray-200 rounded"></div>
                  <div className="flex-1">
                    <div className="h-4 bg-gray-200 rounded w-full mb-1"></div>
                    <div className="h-3 bg-gray-200 rounded w-16"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
  </div>
    );
  }

  const stats: Array<{
    title: string;
    value: string;
    change: string;
    trend: 'up' | 'down';
    icon: React.ComponentType<{ className?: string }>;
    color: string;
  }> = [
    {
      title: 'Total Posts',
      value: '247',
      change: '+12%',
      trend: 'up',
      icon: MessageSquare,
      color: 'blue'
    },
    {
      title: 'Scheduled',
      value: '18',
      change: '+3',
      trend: 'up',
      icon: Clock,
      color: 'green'
    },
    {
      title: 'Engagement Rate',
      value: '4.2%',
      change: '+0.8%',
      trend: 'up',
      icon: TrendingUp,
      color: 'purple'
    },
    {
      title: 'Total Reach',
      value: '12.4K',
      change: '-2.1%',
      trend: 'down',
      icon: Users,
      color: 'orange'
    }
  ];

  const recentPosts = [
    {
      id: 1,
      content: 'Just launched our new product line! 🚀',
      platforms: ['facebook', 'linkedin', 'instagram'],
      scheduledFor: '2025-01-20 14:30',
      status: 'scheduled'
    },
    {
      id: 2,
      content: 'Behind the scenes of our team meeting today',
      platforms: ['linkedin'],
      scheduledFor: '2025-01-19 09:00',
      status: 'published'
    },
    {
      id: 3,
      content: 'Weekend vibes! What are your plans?',
      platforms: ['facebook', 'instagram'],
      scheduledFor: '2025-01-21 18:00',
      status: 'draft'
    }
  ];

  const getPersonalizedWelcome = () => {
    if (!userProfile) return "Welcome back!";
    
    const timeOfDay = new Date().getHours();
    const greeting = timeOfDay < 12 ? "Good morning" : timeOfDay < 18 ? "Good afternoon" : "Good evening";
    
    return `${greeting}! Ready to grow your ${userProfile.industry?.toLowerCase()} business?`;
  };


  const upcomingPosts = [
    {
      time: '14:30',
      title: 'Product Launch Announcement',
      platforms: ['facebook', 'linkedin', 'instagram']
    },
    {
      time: '16:00',
      title: 'Customer Testimonial Story',
      platforms: ['instagram']
    },
    {
      time: '19:30',
      title: 'Weekly Team Highlights',
      platforms: ['linkedin']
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

  return (
  <main className="space-y-6" aria-label="Dashboard main content">
      {/* Welcome Section */}
  <section className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-6 text-white" aria-labelledby="welcome-heading">
  <h2 id="welcome-heading" className="text-2xl font-bold mb-2">{getPersonalizedWelcome()}</h2>
        <p className="text-blue-100 mb-4">
          {userProfile 
            ? `Let's create content that resonates with ${userProfile.target_audience}`
            : "Ready to create amazing content today?"
          }
        </p>
        <button
          onClick={onCreatePost}
          className="bg-white text-blue-600 px-6 py-2 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
          aria-label="Create post"
        >
          {userProfile?.goals?.includes('Generate more leads') ? 'Create Lead-Generating Post' : 'Create Your First Post'}
        </button>
  </section>

      {/* Personalized Recommendations */}
      {userProfile && recommendations.length > 0 && (
        <section className="bg-white rounded-lg border border-gray-200 p-6" aria-labelledby="recommendations-heading">
          <h3 id="recommendations-heading" className="text-lg font-semibold text-gray-900 mb-4">Personalized Recommendations</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {recommendations.map((rec, index) => (
              <div key={index} className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg p-4 border border-blue-100">
                <h4 className="font-semibold text-gray-900 mb-2">{rec.title}</h4>
                <p className="text-sm text-gray-600 mb-3">{rec.description}</p>
                <button className="text-blue-600 hover:text-blue-700 font-medium text-sm" aria-label={rec.action}>
                  {rec.action} →
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Stats Grid */}
  <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" aria-label="Statistics">
        {stats.map((stat, index) => (
          <StatCard
            key={index}
            title={stat.title}
            value={stat.value}
            change={stat.change}
            trend={stat.trend}
            Icon={stat.icon}
            TrendIcon={stat.trend === 'up' ? ArrowUp : ArrowDown}
            color={stat.color}
          />
        ))}
  </section>

  <section className="grid grid-cols-1 lg:grid-cols-3 gap-6" aria-label="Posts and Schedule">
        {/* Recent Posts */}
  <section className="lg:col-span-2 bg-white rounded-lg border border-gray-200 p-6" aria-labelledby="recent-posts-heading">
          <h3 id="recent-posts-heading" className="text-lg font-semibold text-gray-900 mb-4">Recent Posts</h3>
          <div className="space-y-4">
            {recentPosts.map((post) => (
              <div key={post.id} className="border border-gray-100 rounded-lg p-4 hover:bg-gray-50 transition-colors">
                <div className="flex items-start justify-between mb-2">
                  <p className="text-gray-900 flex-1">{post.content}</p>
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    post.status === 'published' ? 'bg-green-100 text-green-800' :
                    post.status === 'scheduled' ? 'bg-blue-100 text-blue-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {post.status}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex space-x-2">
                    {post.platforms.map((platform) => (
                      <div
                        key={platform}
                        className={`w-6 h-6 rounded ${getPlatformColor(platform)}`}
                        title={platform}
                      />
                    ))}
                  </div>
                  <span className="text-sm text-gray-500">{post.scheduledFor}</span>
                </div>
              </div>
            ))}
          </div>
  </section>

        {/* Today's Schedule */}
  <section className="bg-white rounded-lg border border-gray-200 p-6" aria-labelledby="todays-schedule-heading">
          <h3 id="todays-schedule-heading" className="text-lg font-semibold text-gray-900 mb-4">Today's Schedule</h3>
          <div className="space-y-3">
            {upcomingPosts.map((post, index) => (
              <div key={index} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
                <div className="text-sm font-semibold text-blue-600 w-12">{post.time}</div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900 mb-1">{post.title}</p>
                  <div className="flex space-x-1">
                    {post.platforms.map((platform) => (
                      <div
                        key={platform}
                        className={`w-4 h-4 rounded ${getPlatformColor(platform)}`}
                        title={platform}
                      />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
  </section>
  </section>

      {/* Quick Actions */}
  <section className="bg-white rounded-lg border border-gray-200 p-6" aria-labelledby="automation-tools-heading">
  <h3 id="automation-tools-heading" className="text-lg font-semibold text-gray-900 mb-4">Automation Tools</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <button className="flex items-center space-x-3 p-4 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors">
            <Calendar className="w-6 h-6 text-blue-600" />
            <span className="font-medium text-gray-900">Schedule Posts</span>
          </button>
          <button className="flex items-center space-x-3 p-4 bg-purple-50 rounded-lg hover:bg-purple-100 transition-colors">
            <Bot className="w-6 h-6 text-purple-600" />
            <span className="font-medium text-gray-900">Build Chatbot</span>
          </button>
          <button className="flex items-center space-x-3 p-4 bg-orange-50 rounded-lg hover:bg-orange-100 transition-colors">
            <ShoppingCart className="w-6 h-6 text-orange-600" />
            <span className="font-medium text-gray-900">Connect Store</span>
          </button>
          <button className="flex items-center space-x-3 p-4 bg-green-50 rounded-lg hover:bg-green-100 transition-colors">
            <BarChart3 className="w-6 h-6 text-green-600" />
            <span className="font-medium text-gray-900">View Analytics</span>
          </button>
        </div>
  </section>

      {/* Automation Features Highlight */}
  <section className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-6 text-white" aria-labelledby="automation-features-heading">
  <div className="flex items-center justify-between">
          <div>
            <h3 id="automation-features-heading" className="text-xl font-bold mb-2">🚀 Ultimate Automation Features</h3>
            <p className="text-blue-100 mb-4">
              Effortlessly schedule posts, automate replies, build chatbots, and integrate e-commerce to boost your online presence and engagement.
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="bg-white bg-opacity-20 px-3 py-1 rounded-full text-sm">Smart Scheduling</span>
              <span className="bg-white bg-opacity-20 px-3 py-1 rounded-full text-sm">AI Chatbots</span>
              <span className="bg-white bg-opacity-20 px-3 py-1 rounded-full text-sm">Auto Replies</span>
              <span className="bg-white bg-opacity-20 px-3 py-1 rounded-full text-sm">E-commerce Integration</span>
            </div>
          </div>
          <div className="hidden md:block">
            <Zap className="w-16 h-16 text-white opacity-50" />
          </div>
        </div>
  </section>
  </main>
  );
};

export default Dashboard;