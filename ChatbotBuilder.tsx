// Moved to ../features/chatbot/ChatbotBuilder.tsx

import React, { useState } from 'react';
import { Bot, Plus, Edit3, Trash2, Play, Pause, Eye } from 'lucide-react';

const ChatbotBuilder: React.FC = () => {
  // Removed unused selectedBot state
  const [showBuilder, setShowBuilder] = useState(false);

  const chatbots = [
    {
      id: 1,
      name: 'Customer Support Bot',
      platform: 'facebook',
      status: 'active',
      responses: 156,
      conversations: 89,
      description: 'Handles common customer inquiries and support requests',
      triggers: ['help', 'support', 'problem', 'issue'],
      lastUpdated: '2025-01-15'
    },
    {
      id: 2,
      name: 'Lead Generation Bot',
      platform: 'instagram',
      status: 'active',
      responses: 234,
      conversations: 145,
      description: 'Captures leads and qualifies potential customers',
      triggers: ['pricing', 'demo', 'info', 'learn more'],
      lastUpdated: '2025-01-14'
    },
    {
      id: 3,
      name: 'FAQ Bot',
      platform: 'linkedin',
      status: 'paused',
      responses: 78,
      conversations: 34,
      description: 'Answers frequently asked questions about services',
      triggers: ['hours', 'location', 'services', 'faq'],
      lastUpdated: '2025-01-12'
    }
  ];

  const templates = [
    {
      id: 1,
      name: 'E-commerce Support',
      description: 'Handle order inquiries, shipping, and returns',
      category: 'Customer Service',
      responses: 12
    },
    {
      id: 2,
      name: 'Appointment Booking',
      description: 'Schedule appointments and manage calendars',
      category: 'Scheduling',
      responses: 8
    },
    {
      id: 3,
      name: 'Product Recommendations',
      description: 'Suggest products based on customer preferences',
      category: 'Sales',
      responses: 15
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

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'paused': return 'bg-yellow-100 text-yellow-800';
      case 'draft': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Chatbot Builder</h2>
          <p className="text-gray-600">Create intelligent chatbots to automate customer interactions</p>
        </div>
        <button
          onClick={() => setShowBuilder(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Create Chatbot</span>
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg p-6 border border-gray-200">
          <div className="text-2xl font-bold text-gray-900">3</div>
          <div className="text-gray-600">Active Bots</div>
          <div className="text-green-600 text-sm">+1 this month</div>
        </div>
        <div className="bg-white rounded-lg p-6 border border-gray-200">
          <div className="text-2xl font-bold text-gray-900">468</div>
          <div className="text-gray-600">Total Responses</div>
          <div className="text-green-600 text-sm">+23% this week</div>
        </div>
        <div className="bg-white rounded-lg p-6 border border-gray-200">
          <div className="text-2xl font-bold text-gray-900">268</div>
          <div className="text-gray-600">Conversations</div>
          <div className="text-green-600 text-sm">+18% this week</div>
        </div>
        <div className="bg-white rounded-lg p-6 border border-gray-200">
          <div className="text-2xl font-bold text-gray-900">89%</div>
          <div className="text-gray-600">Resolution Rate</div>
          <div className="text-green-600 text-sm">+5% improvement</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chatbots List */}
        <div className="lg:col-span-2 bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Your Chatbots</h3>
          <div className="space-y-4">
            {chatbots.map((bot) => (
              <div key={bot.id} className="border border-gray-100 rounded-lg p-4 hover:bg-gray-50 transition-colors">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-start space-x-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Bot className="w-5 h-5 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-900">{bot.name}</h4>
                      <p className="text-sm text-gray-500 mb-2">{bot.description}</p>
                      <div className="flex items-center space-x-4 text-sm text-gray-500">
                        <div className="flex items-center space-x-1">
                          <div className={`w-3 h-3 rounded ${getPlatformColor(bot.platform)}`} />
                          <span>{bot.platform}</span>
                        </div>
                        <span>{bot.responses} responses</span>
                        <span>{bot.conversations} conversations</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className={`px-2 py-1 rounded-full text-xs ${getStatusColor(bot.status)}`}>
                      {bot.status}
                    </span>
                    <div className="flex space-x-1">
                      <button className="p-1 hover:bg-gray-100 rounded" aria-label="View bot details">
                        <Eye className="w-4 h-4 text-gray-500" />
                      </button>
                      <button className="p-1 hover:bg-gray-100 rounded" aria-label="Edit bot">
                        <Edit3 className="w-4 h-4 text-gray-500" />
                      </button>
                      <button className="p-1 hover:bg-gray-100 rounded" aria-label={bot.status === 'active' ? 'Pause bot' : 'Activate bot'}>
                        {bot.status === 'active' ? (
                          <Pause className="w-4 h-4 text-gray-500" />
                        ) : (
                          <Play className="w-4 h-4 text-green-500" />
                        )}
                      </button>
                      <button className="p-1 hover:bg-gray-100 rounded" aria-label="Delete bot">
                        <Trash2 className="w-4 h-4 text-red-500" />
                      </button>
                    </div>
                  </div>
                </div>
                <div className="flex flex-wrap gap-1">
                  {bot.triggers.slice(0, 3).map((trigger, index) => (
                    <span key={index} className="bg-blue-50 text-blue-700 text-xs px-2 py-1 rounded">
                      {trigger}
                    </span>
                  ))}
                  {bot.triggers.length > 3 && (
                    <span className="text-xs text-gray-500">+{bot.triggers.length - 3} more</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Templates & Quick Actions */}
        <div className="space-y-6">
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Bot Templates</h3>
            <div className="space-y-3">
              {templates.map((template) => (
                <div key={template.id} className="border border-gray-100 rounded-lg p-3">
                  <h4 className="font-medium text-gray-900 text-sm">{template.name}</h4>
                  <p className="text-xs text-gray-500 mb-2">{template.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-blue-600">{template.responses} responses</span>
                    <button className="text-xs text-blue-600 hover:text-blue-700">
                      Use Template
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-r from-purple-50 to-blue-50 border border-purple-200 rounded-lg p-6">
            <h3 className="font-semibold text-gray-900 mb-2">🤖 AI-Powered Responses</h3>
            <p className="text-sm text-gray-600 mb-4">
              Our chatbots use advanced AI to understand context and provide natural, helpful responses to your customers.
            </p>
            <button className="w-full bg-purple-600 hover:bg-purple-700 text-white py-2 px-4 rounded-lg text-sm transition-colors">
              Learn More
            </button>
          </div>
        </div>
      </div>

      {/* Quick Builder Modal Placeholder */}
      {showBuilder && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold">Create New Chatbot</h3>
              <button
                onClick={() => setShowBuilder(false)}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                ×
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Bot Name</label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                  placeholder="e.g., Customer Support Bot"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Platform</label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500" title="Select platform">
                  <option>Facebook</option>
                  <option>Instagram</option>
                  <option>LinkedIn</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Template</label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500" title="Select template">
                  <option>Start from scratch</option>
                  <option>Customer Support</option>
                  <option>Lead Generation</option>
                  <option>FAQ Bot</option>
                </select>
              </div>
            </div>
            <div className="flex space-x-3 mt-6">
              <button
                onClick={() => setShowBuilder(false)}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
              >
                Cancel
              </button>
              <button className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                Create Bot
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChatbotBuilder;