import React, { useState } from 'react';
import { Lightbulb, TrendingUp, Calendar, Heart, MessageSquare, Zap, Copy, ExternalLink } from 'lucide-react';

import type { UserProfile } from '../lib/supabase';

interface ContentIdeasProps {
  onUseIdea: () => void;
  userProfile: UserProfile | null;
}

const ContentIdeas: React.FC<ContentIdeasProps> = ({ onUseIdea, userProfile }) => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedIndustry, setSelectedIndustry] = useState(
    userProfile?.industry.toLowerCase().replace(/\s+/g, '-') || 'general'
  );

  const categories = [
    { id: 'all', name: 'All Ideas', icon: Lightbulb },
    { id: 'engagement', name: 'Engagement', icon: Heart },
    { id: 'trending', name: 'Trending', icon: TrendingUp },
    { id: 'promotional', name: 'Promotional', icon: Zap },
    { id: 'educational', name: 'Educational', icon: MessageSquare },
    { id: 'seasonal', name: 'Seasonal', icon: Calendar }
  ];

  const industries = [
    { id: 'general', name: 'General' },
    { id: 'tech', name: 'Technology' },
    { id: 'health', name: 'Health & Wellness' },
    { id: 'finance', name: 'Finance' },
    { id: 'education', name: 'Education' },
    { id: 'retail', name: 'Retail' },
    { id: 'food', name: 'Food & Beverage' }
  ];

  const getIndustrySpecificIdeas = () => {
    if (!userProfile) return [];
    
    const industryIdeas = [];
    
  let nextId = 100;
  if (userProfile.industry === 'Technology & Software') {
      industryIdeas.push({
        id: nextId++,
        title: 'Tech Tip Tuesday',
        content: 'Share a quick tech tip or software hack that saves time. Perfect for establishing thought leadership in the tech space.',
        category: 'educational',
        industry: 'tech',
        platforms: ['linkedin', 'facebook'],
        engagement: 'High',
        difficulty: 'Easy',
        trending: true,
        template: `💻 Tech Tip Tuesday!\n\nHere's a quick [software/tool] hack that can save you hours:\n\n[Specific tip with step-by-step instructions]\n\nTry it out and let me know how much time it saves you! 🚀\n\n#TechTips #Productivity #${userProfile.industry.replace(/\s+/g, '')}`
      });
    }
    
  if (userProfile.industry === 'Healthcare & Medical') {
      industryIdeas.push({
        id: nextId++,
        title: 'Wellness Wednesday',
        content: 'Share health tips and wellness advice. Build trust by providing valuable health information.',
        category: 'educational',
        industry: 'health',
        platforms: ['facebook', 'linkedin', 'instagram'],
        engagement: 'High',
        difficulty: 'Easy',
        trending: false,
        template: `🌱 Wellness Wednesday Tip:\n\n[Specific health/wellness advice]\n\nWhy it matters: [Brief explanation of benefits]\n\nRemember: Always consult with healthcare professionals for personalized advice.\n\n#WellnessWednesday #HealthTips #${userProfile.industry.replace(/\s+/g, '')}`
      });
    }
    
    return industryIdeas;
  };

  const contentIdeas = [
    {
      id: 1,
      title: 'Behind-the-Scenes Monday',
      content: 'Show your team in action! Share what happens behind the scenes at your company. People love authentic, human content that gives them a peek into your workplace culture.',
      category: 'engagement',
      industry: 'general',
      platforms: ['facebook', 'linkedin', 'instagram'],
      engagement: 'High',
      difficulty: 'Easy',
      trending: true,
      template: "🎬 Behind the scenes at [Company Name]!\n\nToday our team is [specific activity]. It's amazing to see the passion and dedication that goes into every project.\n\nWhat does your Monday look like? Share below! 👇\n\n#BehindTheScenes #TeamWork #MondayMotivation"
    },
    {
      id: 2,
      title: 'Customer Success Story',
      content: 'Share a customer testimonial or success story. This builds trust and shows real-world value of your product or service.',
      category: 'promotional',
      industry: 'general',
      platforms: ['facebook', 'linkedin'],
      engagement: 'High',
      difficulty: 'Medium',
      trending: false,
      template: "🌟 Customer Spotlight: [Customer Name]\n\n\"[Customer quote about their experience]\"\n\nWe're thrilled to have helped [Customer Name] achieve [specific result]. Stories like this remind us why we love what we do.\n\n#CustomerSuccess #Testimonial #ProudMoment"
    },
    {
      id: 3,
      title: 'Quick Industry Tips',
      content: 'Share 3-5 quick, actionable tips related to your industry. Educational content performs well and positions you as an expert.',
      category: 'educational',
      industry: 'general',
      platforms: ['linkedin', 'facebook'],
      engagement: 'Medium',
      difficulty: 'Easy',
      trending: true,
      template: "💡 Quick [Industry] Tips for [Target Audience]:\n\n1. [Tip 1 with brief explanation]\n2. [Tip 2 with brief explanation]\n3. [Tip 3 with brief explanation]\n4. [Tip 4 with brief explanation]\n\nWhich tip will you try first? Let us know in the comments!\n\n#Tips #[Industry] #MondayMotivation"
    },
    {
      id: 4,
      title: 'This Week in Tech',
      content: 'Share the latest technology trends and how they might impact your audience. Great for tech companies or any business leveraging new technology.',
      category: 'trending',
      industry: 'tech',
      platforms: ['linkedin'],
      engagement: 'Medium',
      difficulty: 'Medium',
      trending: true,
      template: "🚀 This Week in Tech:\n\n[Major tech development] is making waves in our industry. Here's what it means for [your audience]:\n\n• [Impact 1]\n• [Impact 2]\n• [Impact 3]\n\nHow are you preparing for these changes? Share your thoughts below.\n\n#TechTrends #Innovation #FutureOfWork"
    },
    {
      id: 5,
      title: 'Wellness Wednesday',
      content: 'Share health and wellness tips for the workplace. Perfect for building community and showing you care about your audience\'s well-being.',
      category: 'engagement',
      industry: 'health',
      platforms: ['facebook', 'instagram', 'linkedin'],
      engagement: 'High',
      difficulty: 'Easy',
      trending: false,
      template: "🌱 Wellness Wednesday Tip:\n\n[Specific wellness advice, e.g., 'Take a 5-minute break every hour to stretch and reset your mind.']\n\nWhy it matters: [Brief explanation of benefits]\n\nTry it today and let us know how you feel! Your well-being is our priority.\n\n#WellnessWednesday #HealthTips #SelfCare #WorkLifeBalance"
    },
    {
      id: 6,
      title: 'Financial Planning Friday',
      content: 'Share practical financial advice or market insights. Great for financial services or any business wanting to provide value through financial education.',
      category: 'educational',
      industry: 'finance',
      platforms: ['linkedin', 'facebook'],
      engagement: 'Medium',
      difficulty: 'Medium',
      trending: false,
      template: "💰 Financial Friday: [Topic]\n\n[Key financial insight or tip with explanation]\n\nPro tip: [Additional actionable advice]\n\nRemember: [Important disclaimer or reminder]\n\nWhat's your best money-saving tip? Share below!\n\n#FinancialFriday #MoneyTips #FinancialWellness #SmartMoney"
    }
  ].concat(getIndustrySpecificIdeas());

  const getFilteredIdeas = () => {
    let filteredIdeas = contentIdeas.filter(idea => {
      const categoryMatch = selectedCategory === 'all' || idea.category === selectedCategory;
      const industryMatch = selectedIndustry === 'general' || idea.industry === selectedIndustry;
      return categoryMatch && industryMatch;
    });
    
    // Prioritize ideas that match user's content types
    if (userProfile) {
      filteredIdeas = filteredIdeas.sort((a, b) => {
        const aMatches = userProfile.content_types.some(type => 
          type.toLowerCase().includes(a.category) || a.title.toLowerCase().includes(type.toLowerCase())
        );
        const bMatches = userProfile.content_types.some(type => 
          type.toLowerCase().includes(b.category) || b.title.toLowerCase().includes(type.toLowerCase())
        );
        if (aMatches && !bMatches) return -1;
        if (!aMatches && bMatches) return 1;
        return 0;
      });
    }
    
    return filteredIdeas;
  };

  const getPlatformColor = (platform: string) => {
    switch (platform) {
      case 'facebook': return 'bg-blue-500';
      case 'linkedin': return 'bg-blue-600';
      case 'instagram': return 'bg-gradient-to-r from-purple-500 to-pink-500';
      default: return 'bg-gray-500';
    }
  };

  const getEngagementColor = (engagement: string) => {
    switch (engagement) {
      case 'High': return 'text-green-600 bg-green-100';
      case 'Medium': return 'text-yellow-600 bg-yellow-100';
      case 'Low': return 'text-gray-600 bg-gray-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const copyTemplate = (template: string) => {
    navigator.clipboard.writeText(template);
    // You could add a toast notification here
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">Content Ideas & Templates</h2>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors">
          <Zap className="w-4 h-4" />
          <span>Generate AI Ideas</span>
        </button>
      </div>

      {/* AI Suggestion Banner */}
      <div className="bg-gradient-to-r from-purple-50 to-blue-50 border border-purple-200 rounded-lg p-6">
        <div className="flex items-start space-x-4">
          <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
            <Zap className="w-5 h-5 text-purple-600" />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-gray-900 mb-1">
              {userProfile ? `Personalized for ${userProfile.industry}` : 'AI-Powered Content Suggestions'}
            </h3>
            <p className="text-gray-600 mb-3">
              {userProfile 
                ? `Content ideas tailored for ${userProfile.target_audience} in the ${userProfile.industry.toLowerCase()} industry`
                : 'Get personalized content ideas based on your industry, audience engagement, and trending topics.'
              }
            </p>
            <button className="text-purple-600 hover:text-purple-700 font-medium">
              {userProfile ? 'Generate More Ideas →' : 'Get Personalized Ideas →'}
            </button>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
            title="Select category"
          >
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Industry</label>
          <select
            value={selectedIndustry}
            onChange={(e) => setSelectedIndustry(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
            title="Select industry"
          >
            {industries.map((industry) => (
              <option key={industry.id} value={industry.id}>
                {industry.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <div className="text-2xl font-bold text-gray-900">{getFilteredIdeas().length}</div>
          <div className="text-sm text-gray-600">Total Ideas</div>
        </div>
        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <div className="text-2xl font-bold text-green-600">
            {getFilteredIdeas().filter(idea => idea.engagement === 'High').length}
          </div>
          <div className="text-sm text-gray-600">High Engagement</div>
        </div>
        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <div className="text-2xl font-bold text-purple-600">
            {getFilteredIdeas().filter(idea => idea.trending).length}
          </div>
          <div className="text-sm text-gray-600">Trending Now</div>
        </div>
        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <div className="text-2xl font-bold text-blue-600">
            {userProfile ? Math.floor(getFilteredIdeas().length * 0.3) : 15}
          </div>
          <div className="text-sm text-gray-600">Used This Week</div>
        </div>
      </div>

      {/* Content Ideas Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {getFilteredIdeas().map((idea) => (
          <div key={idea.id} className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-lg transition-shadow">
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-2">
                  <h3 className="font-semibold text-gray-900">{idea.title}</h3>
                  {idea.trending && (
                    <span className="bg-red-100 text-red-600 text-xs px-2 py-1 rounded-full flex items-center">
                      <TrendingUp className="w-3 h-3 mr-1" />
                      Trending
                    </span>
                  )}
                </div>
                <p className="text-gray-600 text-sm line-clamp-3">{idea.content}</p>
              </div>
            </div>

            {/* Meta Information */}
            <div className="flex items-center justify-between mb-4 text-sm">
              <div className="flex items-center space-x-4">
                <div className="flex space-x-1">
                  {idea.platforms.map((platform) => (
                    <div
                      key={platform}
                      className={`w-4 h-4 rounded ${getPlatformColor(platform)}`}
                      title={platform}
                    />
                  ))}
                </div>
                <span className={`px-2 py-1 rounded-full text-xs ${getEngagementColor(idea.engagement)}`}>
                  {idea.engagement} Engagement
                </span>
                <span className="text-gray-500">{idea.difficulty}</span>
              </div>
            </div>

            {/* Template Preview */}
            <div className="bg-gray-50 rounded-lg p-4 mb-4">
              <div className="flex items-center space-x-2 mb-2">
                <MessageSquare className="w-4 h-4 text-gray-500" />
                <span className="text-sm font-medium text-gray-700">Template Preview</span>
              </div>
              <p className="text-sm text-gray-600 line-clamp-4 whitespace-pre-line">
                {idea.template}
              </p>
            </div>

            {/* Actions */}
            <div className="flex space-x-3">
              <button
                onClick={onUseIdea}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg text-sm font-medium transition-colors"
              >
                Use This Idea
              </button>
              <button
                onClick={() => copyTemplate(idea.template)}
                className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                title="Copy template"
              >
                <Copy className="w-4 h-4 text-gray-500" />
              </button>
              <button
                onClick={() => {
                  // Create a modal or expand the template view
                  const fullTemplate = `${idea.template}\n\n---\n\nContent Strategy Tips:\n• Post during peak hours for your audience\n• Engage with comments within the first hour\n• Use relevant hashtags for discoverability\n• Include a clear call-to-action`;
                  
                  // For now, show in alert - in production this would be a modal
                  alert(`Full Template:\n\n${fullTemplate}`);
                }}
                className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                title="View full template"
              >
                <ExternalLink className="w-4 h-4 text-gray-500" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {getFilteredIdeas().length === 0 && (
        <div className="text-center py-12">
          <Lightbulb className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No ideas found</h3>
          <p className="text-gray-500 mb-4">Try adjusting your filters or generate new AI-powered ideas.</p>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg">
            Generate New Ideas
          </button>
        </div>
      )}
    </div>
  );
};

export default ContentIdeas;